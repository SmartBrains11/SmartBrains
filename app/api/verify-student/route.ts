import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const JOTFORM_API_BASE = 'https://api.jotform.com';
const DEFAULT_FORM_ID = '251153252110035';
const TARGET_FIELD_LABEL = 'student full name';
const COURSE_FIELD_LABEL = 'select course(s) you are interested in';
const ESP_PACKAGE_LABEL =
  'ESP Package (Mid brain activation, photographic memory, quantum speed reading, enhancement)';
const PAGE_SIZE = 1000;
const MAX_PAGES = 20;

interface JotformQuestion {
  qid?: string;
  name?: string;
  text?: string;
  type?: string;
}

interface JotformFullNameAnswer {
  first?: string;
  middle?: string;
  last?: string;
  prefix?: string;
  suffix?: string;
}

interface JotformAnswerEntry {
  text?: string;
  name?: string;
  type?: string;
  answer?: string | JotformFullNameAnswer;
  prettyFormat?: string;
}

interface JotformSubmission {
  id?: string;
  status?: string;
  answers?: Record<string, JotformAnswerEntry>;
}

function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

function getReversedNameCandidates(
  fullName: string,
  entry?: JotformAnswerEntry
): string[] {
  const candidates = new Set<string>();
  const normalizedFull = normalizeName(fullName);
  if (normalizedFull) {
    candidates.add(normalizedFull);
  }

  // Reversed order from Jotform structured first/last fields
  if (entry?.answer && typeof entry.answer === 'object') {
    const first = normalizeName(entry.answer.first ?? '');
    const last = normalizeName(entry.answer.last ?? '');
    const middle = normalizeName(entry.answer.middle ?? '');
    if (first && last) {
      candidates.add(middle ? `${first} ${middle} ${last}` : `${first} ${last}`);
      candidates.add(middle ? `${last} ${middle} ${first}` : `${last} ${first}`);
    }
  }

  // Also handle simple two-word reversed names (e.g. "Priya Lakkoju" <-> "Lakkoju Priya")
  const parts = normalizedFull.split(' ').filter(Boolean);
  if (parts.length === 2) {
    candidates.add(`${parts[1]} ${parts[0]}`);
  }

  return Array.from(candidates);
}

function mapJotformCourseLabel(raw: string): string {
  const lower = raw.trim().toLowerCase();
  if (lower.includes('esp package')) return ESP_PACKAGE_LABEL;
  if (lower.includes('midbrain activation for adults')) return 'Midbrain for Adults';
  if (lower.includes('midbrain activation')) return 'Midbrain Activation';
  if (lower.includes('photographic memory')) return 'Photographic Memory';
  if (lower.includes('quantum speed reading')) return 'Quantum Speed Reading';
  if (lower.includes('enhancement')) return 'Enhancement Program';
  if (lower.includes('dmit')) return 'DMIT Assessment';
  if (lower.includes('abacus')) return 'Abacus Math';
  if (lower.includes('vedic math')) return 'Vedic Math';
  if (lower.includes('speed reading')) return 'Speed Reading';
  if (lower.includes('handwriting')) return 'Handwriting Program';
  if (lower.includes('drawing')) return 'Drawing & Skill Development';
  return raw.trim();
}

function extractCheckedCourses(entry?: JotformAnswerEntry): string[] {
  if (!entry) return [];

  const rawText =
    typeof entry.prettyFormat === 'string' && entry.prettyFormat.trim()
      ? entry.prettyFormat
      : typeof entry.answer === 'string'
        ? entry.answer
        : '';

  if (!rawText) return [];

  const lines = rawText.split(/\r?\n/);
  const checked: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^checked\s*:/i.test(trimmed)) {
      const value = trimmed.replace(/^checked\s*:/i, '').trim();
      if (value) checked.push(mapJotformCourseLabel(value));
    }
  }

  // Fallback if widget returns plain comma-separated list without CHECKED:/UNCHECKED:
  if (checked.length === 0 && !/unchecked\s*:/i.test(rawText)) {
    const parts = rawText
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);
    for (const part of parts) {
      checked.push(mapJotformCourseLabel(part));
    }
  }

  // Deduplicate while preserving order
  return Array.from(new Set(checked));
}

function extractFullName(entry?: JotformAnswerEntry): string {
  if (!entry) return '';

  if (typeof entry.prettyFormat === 'string' && entry.prettyFormat.trim()) {
    return entry.prettyFormat;
  }

  if (typeof entry.answer === 'string') {
    return entry.answer;
  }

  if (entry.answer && typeof entry.answer === 'object') {
    return [entry.answer.first, entry.answer.middle, entry.answer.last]
      .filter((part): part is string => typeof part === 'string' && part.trim().length > 0)
      .join(' ');
  }

  return '';
}

async function getFormFieldIds(
  formId: string,
  apiKey: string
): Promise<{ nameQuestionId: string | null; courseQuestionId: string | null }> {
  const url = `${JOTFORM_API_BASE}/form/${encodeURIComponent(formId)}/questions?apiKey=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error(`Jotform questions request failed with status ${res.status}`);
  }

  const data = (await res.json()) as {
    responseCode?: number;
    content?: Record<string, JotformQuestion>;
  };

  if (data.responseCode !== 200 || !data.content) {
    return { nameQuestionId: null, courseQuestionId: null };
  }

  let nameQuestionId: string | null = null;
  let courseQuestionId: string | null = null;

  for (const [key, question] of Object.entries(data.content)) {
    const label = (question.text ?? '').trim().toLowerCase();
    if (!nameQuestionId && label === TARGET_FIELD_LABEL) {
      nameQuestionId = question.qid ?? key;
    }
    if (!courseQuestionId && label === COURSE_FIELD_LABEL) {
      courseQuestionId = question.qid ?? key;
    }
  }

  return { nameQuestionId, courseQuestionId };
}

interface MatchResult {
  matched: boolean;
  courses: string[];
  course: string | null;
}

async function findMatchingStudent(
  formId: string,
  apiKey: string,
  nameQuestionId: string,
  courseQuestionId: string | null,
  normalizedInput: string
): Promise<MatchResult> {
  let offset = 0;

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const url = `${JOTFORM_API_BASE}/form/${encodeURIComponent(formId)}/submissions?apiKey=${encodeURIComponent(apiKey)}&limit=${PAGE_SIZE}&offset=${offset}`;
    const res = await fetch(url, { cache: 'no-store' });

    if (!res.ok) {
      throw new Error(`Jotform submissions request failed with status ${res.status}`);
    }

    const data = (await res.json()) as {
      responseCode?: number;
      content?: JotformSubmission[];
      resultSet?: { count?: number; limit?: number; offset?: number };
    };

    if (data.responseCode !== 200 || !Array.isArray(data.content)) {
      break;
    }

    const submissions = data.content;

    for (const submission of submissions) {
      if (submission.status && submission.status !== 'ACTIVE') {
        continue;
      }

      const nameEntry = submission.answers?.[nameQuestionId];
      const rawName = extractFullName(nameEntry);
      if (!rawName) continue;

      const candidates = getReversedNameCandidates(rawName, nameEntry);
      if (candidates.includes(normalizedInput)) {
        const courses = courseQuestionId
          ? extractCheckedCourses(submission.answers?.[courseQuestionId])
          : [];

        // Prefer ESP Package if selected, otherwise join/take first selected course
        const espMatch = courses.find((c) => c === ESP_PACKAGE_LABEL);
        const course = espMatch ?? (courses.length > 0 ? courses.join(', ') : null);

        return { matched: true, courses, course };
      }
    }

    if (submissions.length < PAGE_SIZE) {
      break;
    }

    offset += PAGE_SIZE;
  }

  return { matched: false, courses: [], course: null };
}

export async function POST(request: Request) {
  const apiKey = process.env.JOTFORM_API_KEY;
  const formId = process.env.JOTFORM_FORM_ID || DEFAULT_FORM_ID;

  if (!apiKey) {
    console.error('JOTFORM_API_KEY is not configured in environment variables.');
    return NextResponse.json(
      { verified: false, error: 'Verification service is not configured.' },
      { status: 500 }
    );
  }

  let body: { name?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { verified: false, error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  const rawInput = typeof body.name === 'string' ? body.name : '';
  const normalizedInput = normalizeName(rawInput);

  if (!normalizedInput) {
    return NextResponse.json(
      { verified: false, error: 'Please enter your full name.' },
      { status: 400 }
    );
  }

  try {
    const { nameQuestionId, courseQuestionId } = await getFormFieldIds(formId, apiKey);

    if (!nameQuestionId) {
      console.error('Could not locate "Student Full Name" question ID in Jotform.');
      return NextResponse.json(
        { verified: false, error: 'Unable to locate Student Full Name field.' },
        { status: 500 }
      );
    }

    const result = await findMatchingStudent(
      formId,
      apiKey,
      nameQuestionId,
      courseQuestionId,
      normalizedInput
    );

    if (!result.matched) {
      return NextResponse.json({
        verified: false,
        error: 'Student record not found. Please check your full name.',
      });
    }

    return NextResponse.json({
      verified: true,
      course: result.course,
      courses: result.courses,
    });
  } catch (error) {
    console.error('Student verification error:', error);
    return NextResponse.json(
      { verified: false, error: 'Unable to verify student record right now. Please try again.' },
      { status: 502 }
    );
  }
}
