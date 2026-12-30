'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Award, Calendar, Download, ArrowLeft, Check } from 'lucide-react';

export const CERTIFICATE_COURSES = [
  { slug: 'midbrain-activation', label: 'Midbrain Activation' },
  { slug: 'photographic-memory', label: 'Photographic Memory' },
  { slug: 'enhancement', label: 'Enhancement Program' },
  { slug: 'quantum-speed-reading', label: 'Quantum Speed Reading' },
  { slug: 'dmit', label: 'DMIT Assessment' },
  { slug: 'midbrain-adults', label: 'Midbrain for Adults' },
  { slug: 'abacus-math', label: 'Abacus Math' },
  { slug: 'vedic-math', label: 'Vedic Math' },
  { slug: 'speed-reading', label: 'Speed Reading' },
  { slug: 'drawing-skills', label: 'Drawing & Skill Development' },
  { slug: 'handwriting', label: 'Handwriting Program' },
] as const;

// Template image intrinsic dimensions: 1024 x 723
const BASE_WIDTH = 1024;
const BASE_HEIGHT = 723;
const EXPORT_SCALE = 2; // 2048 x 1446 crisp PNG export

// Measured pixel coordinates on blank /images/certificate-template.jpg
const NAME_CENTER_X = 512;
const NAME_BASELINE_Y = 396; // sits cleanly above gold line at y=410..411
const NAME_MAX_WIDTH = 460;
const NAME_COLOR = '#a37431';

const BODY_CENTER_X = 512;
const BODY_LINE_1_Y = 456;
const BODY_LINE_2_Y = 482;
const BODY_MAX_WIDTH = 820;

const DATE_CENTER_X = 256; // centered above 'Date' label (x=238..273, y=607..619)
const DATE_BASELINE_Y = 592;

interface TextSegment {
  text: string;
  weight: 400 | 500 | 600 | 700;
  color: string;
}

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatCertificateDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return isoDate;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function fitTextSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  fontBuilder: (size: number) => string,
  startSize: number,
  minSize: number,
  maxWidth: number
): number {
  let size = startSize;
  while (size > minSize) {
    ctx.font = fontBuilder(size);
    if (ctx.measureText(text).width <= maxWidth) return size;
    size -= 1;
  }
  return minSize;
}

function drawCenteredSegments(
  ctx: CanvasRenderingContext2D,
  segments: TextSegment[],
  sansFontFamily: string,
  fontSize: number,
  centerX: number,
  baselineY: number
) {
  const widths = segments.map((seg) => {
    ctx.font = `${seg.weight} ${fontSize}px "Canva Sans", ${sansFontFamily}, sans-serif`;
    return ctx.measureText(seg.text).width;
  });
  const totalWidth = widths.reduce((sum, w) => sum + w, 0);
  let cursorX = centerX - totalWidth / 2;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  segments.forEach((seg, idx) => {
    ctx.font = `${seg.weight} ${fontSize}px "Canva Sans", ${sansFontFamily}, sans-serif`;
    ctx.fillStyle = seg.color;
    ctx.fillText(seg.text, cursorX, baselineY);
    cursorX += widths[idx];
  });
}

interface CertificateGeneratorProps {
  scriptFontFamily: string;
  sansFontFamily: string;
  defaultProgramSlug?: string;
}

export function CertificateGenerator({
  scriptFontFamily,
  sansFontFamily,
  defaultProgramSlug = 'midbrain-activation',
}: CertificateGeneratorProps) {
  const searchParams = useSearchParams();
  const paramProgram = searchParams.get('program');

  const initialSlug =
    CERTIFICATE_COURSES.find((c) => c.slug === paramProgram)?.slug ||
    CERTIFICATE_COURSES.find((c) => c.slug === defaultProgramSlug)?.slug ||
    CERTIFICATE_COURSES[0].slug;

  const [studentName, setStudentName] = useState('Likhith');
  const [courseSlug, setCourseSlug] = useState<string>(initialSlug);
  const [dateMode, setDateMode] = useState<'today' | 'custom'>('today');
  const [customDate, setCustomDate] = useState<string>(getTodayISO());
  const [imageReady, setImageReady] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const templateRef = useRef<HTMLImageElement | null>(null);

  const selectedCourse =
    CERTIFICATE_COURSES.find((c) => c.slug === courseSlug) || CERTIFICATE_COURSES[0];

  const displayDate = formatCertificateDate(
    dateMode === 'today' ? getTodayISO() : customDate
  );

  // Sync course dropdown if URL query param changes
  useEffect(() => {
    if (!paramProgram) return;
    const match = CERTIFICATE_COURSES.find((c) => c.slug === paramProgram);
    if (match) setCourseSlug(match.slug);
  }, [paramProgram]);

  // Load blank template image once
  useEffect(() => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = '/images/certificate-template.jpg';
    img.onload = () => {
      templateRef.current = img;
      setImageReady(true);
    };
  }, []);

  // Ensure Luxurious Script & DM Sans fonts are loaded before drawing on canvas
  useEffect(() => {
    let active = true;
    async function loadFonts() {
      try {
        if (typeof document !== 'undefined' && 'fonts' in document) {
          await Promise.all([
            document.fonts.load(`400 88px ${scriptFontFamily}`),
            document.fonts.load(`400 17px ${sansFontFamily}`),
            document.fonts.load(`600 17px ${sansFontFamily}`),
          ]);
          await document.fonts.ready;
        }
      } catch {
        // Proceed with available fonts if loading throws
      } finally {
        if (active) setFontsReady(true);
      }
    }
    loadFonts();
    return () => {
      active = false;
    };
  }, [scriptFontFamily, sansFontFamily]);

  const drawCertificate = useCallback(
    (targetCanvas: HTMLCanvasElement, scale: number) => {
      const img = templateRef.current;
      if (!img) return;

      const ctx = targetCanvas.getContext('2d');
      if (!ctx) return;

      targetCanvas.width = BASE_WIDTH * scale;
      targetCanvas.height = BASE_HEIGHT * scale;

      ctx.save();
      ctx.scale(scale, scale);

      // 1. Blank background template
      ctx.drawImage(img, 0, 0, BASE_WIDTH, BASE_HEIGHT);

      // 2. Student Name (Luxurious Script, #a37431)
      const cleanName = studentName.trim() || 'Student Name';
      const nameFont = (size: number) => `400 ${size}px ${scriptFontFamily}, cursive`;
      const nameSize = fitTextSize(ctx, cleanName, nameFont, 90, 44, NAME_MAX_WIDTH);
      ctx.font = nameFont(nameSize);
      ctx.fillStyle = NAME_COLOR;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(cleanName, NAME_CENTER_X, NAME_BASELINE_Y);

      // 3. Full Dynamic Completion Paragraph (Canva Sans / DM Sans fallback)
      const coursePhrase = selectedCourse.label.endsWith('Program')
        ? selectedCourse.label
        : `${selectedCourse.label} Program`;
      const line1Segments: TextSegment[] = [
        { text: 'For successfully completing the ', weight: 400, color: '#1f2937' },
        { text: coursePhrase, weight: 600, color: '#111827' },
        { text: ', we appreciate the dedication towards', weight: 400, color: '#1f2937' },
      ];
      const line2Segments: TextSegment[] = [
        {
          text: 'unlocking inner potential and personal development. All the very best from Smart Brains India.',
          weight: 400,
          color: '#1f2937',
        },
      ];

      // Auto-scale paragraph size so both lines always sit comfortably inside the frame
      let bodySize = 17;
      while (bodySize > 12) {
        const w1 = line1Segments.reduce((sum, seg) => {
          ctx.font = `${seg.weight} ${bodySize}px "Canva Sans", ${sansFontFamily}, sans-serif`;
          return sum + ctx.measureText(seg.text).width;
        }, 0);
        const w2 = line2Segments.reduce((sum, seg) => {
          ctx.font = `${seg.weight} ${bodySize}px "Canva Sans", ${sansFontFamily}, sans-serif`;
          return sum + ctx.measureText(seg.text).width;
        }, 0);
        if (w1 <= BODY_MAX_WIDTH && w2 <= BODY_MAX_WIDTH) break;
        bodySize -= 0.5;
      }

      drawCenteredSegments(ctx, line1Segments, sansFontFamily, bodySize, BODY_CENTER_X, BODY_LINE_1_Y);
      drawCenteredSegments(ctx, line2Segments, sansFontFamily, bodySize, BODY_CENTER_X, BODY_LINE_2_Y);

      // 4. Completion Date above 'Date' label
      if (displayDate) {
        ctx.font = `500 15.5px "Canva Sans", ${sansFontFamily}, sans-serif`;
        ctx.fillStyle = '#1f2937';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(displayDate, DATE_CENTER_X, DATE_BASELINE_Y);
      }

      ctx.restore();
    },
    [studentName, selectedCourse.label, displayDate, scriptFontFamily, sansFontFamily]
  );

  // Redraw preview whenever inputs, image, or fonts change
  useEffect(() => {
    if (!imageReady || !canvasRef.current) return;
    drawCertificate(canvasRef.current, EXPORT_SCALE);
  }, [imageReady, fontsReady, drawCertificate]);

  const handleDownload = () => {
    if (!imageReady || !templateRef.current) return;

    const exportCanvas = document.createElement('canvas');
    drawCertificate(exportCanvas, EXPORT_SCALE);

    const safeName = (studentName.trim() || 'Student').replace(/[^a-zA-Z0-9]+/g, '-');
    const safeCourse = selectedCourse.label.replace(/[^a-zA-Z0-9]+/g, '-');
    const link = document.createElement('a');
    link.download = `SmartBrains-Certificate-${safeName}-${safeCourse}.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#f7f6f3] py-10 sm:py-14">
      {/* Hidden spans to eagerly load fonts for canvas rendering */}
      <span aria-hidden="true" className="sr-only" style={{ fontFamily: `${scriptFontFamily}, cursive` }}>
        Likhith
      </span>
      <span aria-hidden="true" className="sr-only" style={{ fontFamily: `"Canva Sans", ${sansFontFamily}, sans-serif` }}>
        For successfully completing the Midbrain Activation Program
      </span>

      <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
        {/* Minimal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <Link
              href={`/programs/${selectedCourse.slug}`}
              className="inline-flex items-center text-slate-500 hover:text-slate-900 text-sm font-medium mb-2 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1.5" />
              Back to {selectedCourse.label}
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Certificate Generator
            </h1>
          </div>
          <p className="text-sm text-slate-500 sm:text-right max-w-xs">
            Enter your name and completion date to preview and download your PNG certificate.
          </p>
        </div>

        {/* Main Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Framed Live Certificate Preview */}
          <div className="lg:col-span-8 order-1">
            <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
              <div className="relative w-full overflow-hidden rounded-xl bg-slate-50 border border-slate-100">
                {!imageReady && (
                  <div className="aspect-[1024/723] flex items-center justify-center text-slate-400 text-sm">
                    Loading certificate...
                  </div>
                )}
                <canvas
                  ref={canvasRef}
                  className={`w-full h-auto block ${imageReady ? '' : 'hidden'}`}
                />
              </div>
            </div>
          </div>

          {/* Clean Controls Card */}
          <div className="lg:col-span-4 order-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <Award className="w-5 h-5 text-[#a37431]" />
              <h2 className="text-base font-semibold text-slate-900">Your Details</h2>
            </div>

            {/* Student Name */}
            <div>
              <label
                htmlFor="certificate-student-name"
                className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2"
              >
                Student Name
              </label>
              <input
                id="certificate-student-name"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Likhith"
                maxLength={40}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white px-4 py-2.5 text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#a37431]/25 focus:border-[#a37431] transition-all"
              />
            </div>

            {/* Course Selection */}
            <div>
              <label
                htmlFor="certificate-course"
                className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2"
              >
                Program
              </label>
              <select
                id="certificate-course"
                value={courseSlug}
                onChange={(e) => setCourseSlug(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white px-4 py-2.5 text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#a37431]/25 focus:border-[#a37431] transition-all"
              >
                {CERTIFICATE_COURSES.map((course) => (
                  <option key={course.slug} value={course.slug}>
                    {course.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Toggle */}
            <div>
              <span className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                Date
              </span>
              <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 gap-1 mb-3">
                <button
                  type="button"
                  onClick={() => setDateMode('today')}
                  className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                    dateMode === 'today'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => setDateMode('custom')}
                  className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                    dateMode === 'custom'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Completion Date
                </button>
              </div>

              {dateMode === 'custom' ? (
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="certificate-date"
                    type="date"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white pl-10 pr-4 py-2.5 text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#a37431]/25 focus:border-[#a37431] transition-all"
                  />
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-700 font-medium">
                  <Calendar className="w-4 h-4 text-[#a37431]" />
                  <span>{displayDate}</span>
                </div>
              )}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleDownload}
                disabled={!imageReady || !studentName.trim()}
                className="w-full h-12 rounded-xl bg-[#a37431] hover:bg-[#8c6228] active:scale-[0.99] text-white text-sm font-semibold shadow-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {downloaded ? (
                  <>
                    <Check className="w-4 h-4" />
                    Downloaded
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Download Certificate (PNG)
                  </>
                )}
              </button>
              <p className="text-[11px] text-slate-400 text-center mt-2.5">
                High-resolution 2048×1446 PNG · Free, no login needed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
