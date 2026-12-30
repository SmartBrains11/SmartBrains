import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProgramDetailsView, ProgramData } from './_components/ProgramDetailsView';
import MidbrainActivationPage from './_components/MidbrainActivationPage';
import { programFAQs } from '@/data/faqs';
import PhotographicMemoryPage from './_components/PhotographicMemoryPage';
import EnhancementPage from './_components/EnhancementPage';
import QuantumSpeedReadingPage from './_components/QuantumSpeedReadingPage';
import SpeedReadingPage from './_components/SpeedReadingPage';
import DmitPage from './_components/DmitPage';
import AdultMidbrainPage from './_components/AdultMidbrainPage';
import { ProgramInternalLinks } from '@/components/programs/ProgramInternalLinks';
import { LeadMagnet } from '@/components/shared/LeadMagnet';



// Valid program slugs - now 11 programs
const validSlugs = [
  'midbrain-activation',
  'photographic-memory',
  'enhancement',
  'quantum-speed-reading',
  'dmit',
  'midbrain-adults',
  'abacus-math',
  'vedic-math',
  'speed-reading',
  'drawing-skills',
  'handwriting'
];

// Program data with new structure - ordered as requested
const programsData: Record<string, ProgramData> = {
  'midbrain-activation': {
    title: 'Midbrain Activation',
    subtitle: 'Enhance Intuitive Abilities',
    description: 'Stimulate the midbrain to enhance intuition, creativity, and mental abilities',
    longDescription: 'Midbrain Activation is a proven method to stimulate the midbrain, which acts as a bridge between the left and right brain. When activated, it enhances intuitive abilities, improves concentration, boosts creativity, and develops a better connection between conscious and subconscious mind.',
    targetAge: '5-15 years',
    duration: '1 Month (1 Full-Day Session, 4 Follow-Ups + Unlimited After 1 Month, 30 min/day Practice)',
    classFormat: 'Group Workshop (Max 15 students)',
    price: 'Contact for pricing',
    image: '/images/midbrain-activation.webp',
    imageAlt: 'Midbrain Activation training session for kids ages 5-15 in Hyderabad and Vizianagaram',
    benefits: [
      'Enhanced intuitive abilities',
      'Improved concentration and focus',
      'Increased creativity and imagination',
      'Better emotional balance',
      'Heightened sensory perception',
      'Improved academic performance'
    ],
    structure: [
      'Pre-workshop assessment',
      'Midbrain stimulation techniques',
      'Blindfold activities and games',
      'Concentration building exercises',
      'Creative thinking activities',
      'Post-workshop practice guidelines'
    ],
    results: [
      '85% of children show improved concentration',
      'Enhanced creativity in 90% participants',
      'Better academic scores reported',
      'Increased confidence and self-esteem'
    ],
    testimonials: [
      {
        name: 'Anitha Reddy',
        role: 'Parent of twins',
        content: 'Both my children completed midbrain activation and the results are amazing. Their intuition, creativity, and problem-solving skills have improved significantly.',
        rating: 5
      }
    ]
  },
  'photographic-memory': {
    title: 'Photographic Memory',
    subtitle: 'Develop Eidetic Memory',
    description: 'Master techniques for enhanced memory retention and recall abilities',
    longDescription: 'The Photographic Memory program teaches students advanced memory techniques to develop near-perfect recall abilities. Students learn visualization methods, association techniques, and memory palace concepts to dramatically improve their ability to remember and recall information.',
    targetAge: '6+ years',
    duration: '20 Sessions (2 months)',
    classFormat: 'Small Groups (Max 8 students)',
    price: 'Contact for pricing',
    image: '/images/photograhic-memory.webp',
    imageAlt: 'Photographic Memory training and eidetic memory development course for students in Hyderabad and Vizianagaram',
    benefits: [
      'Near-perfect memory recall',
      'Enhanced learning speed',
      'Better academic performance',
      'Increased confidence in exams',
      'Improved concentration',
      'Long-term retention skills'
    ],
    structure: [
      'Memory assessment and baseline',
      'Visualization techniques training',
      'Association method learning',
      'Memory palace construction',
      'Practice with academic content',
      'Speed memory challenges'
    ],
    results: [
      '300% improvement in recall ability',
      '95% student satisfaction rate',
      'Significant academic improvement',
      'Enhanced exam performance'
    ],
    testimonials: [
      {
        name: 'Priya Sharma',
        role: 'Parent of 8-year-old',
        content: 'My daughter\'s memory and concentration have improved dramatically. She now remembers her lessons effortlessly and her confidence has soared.',
        rating: 5
      }
    ]
  },
  'enhancement': {
    title: 'Enhancement',
    subtitle: 'Overall Cognitive Development',
    description: 'Comprehensive program for overall cognitive enhancement and brain development',
    longDescription: 'The Enhancement program is a comprehensive cognitive development course that focuses on improving multiple aspects of brain function simultaneously. This program combines various techniques from memory training, concentration building, creative thinking, and problem-solving to provide holistic brain development.',
    targetAge: '5-16 years',
    duration: '1 Month (1 Full-Day Session, 4 Follow-Ups + Unlimited After 1 Month, 30 min/day Practice)',
    classFormat: 'Small Groups (Max 12 students)',
    price: 'Contact for pricing',
    image: '/images/enhancment.webp',
    imageAlt: 'Enhancement Program for Better Brain Power in children in Hyderabad and Vizianagaram',
    benefits: [
      'Improved focus and concentration',
      'Enhanced problem-solving abilities',
      'Better academic performance',
      'Increased creativity and imagination',
      'Stronger memory retention',
      'Improved learning speed'
    ],
    structure: [
      'Initial cognitive assessment',
      'Concentration building exercises',
      'Memory enhancement techniques',
      'Creative thinking activities',
      'Problem-solving challenges',
      'Progress tracking and evaluation'
    ],
    results: [
      '80% improvement in concentration levels',
      'Enhanced academic performance',
      'Better problem-solving skills',
      'Increased confidence and self-esteem'
    ],
    testimonials: [
      {
        name: 'Meera Patel',
        role: 'Parent of 12-year-old',
        content: 'The Enhancement program has been a game-changer for my daughter. Her focus, creativity, and overall academic performance have improved significantly.',
        rating: 5
      }
    ]
  },
  'quantum-speed-reading': {
    title: 'Quantum Speed Reading',
    subtitle: 'Revolutionary Reading Technique',
    description: 'Advanced speed reading technique using quantum methods for rapid comprehension',
    longDescription: 'Quantum Speed Reading is an advanced technique that goes beyond traditional speed reading. It involves training the brain to process information at quantum speeds while maintaining complete comprehension. This method activates the right brain\'s ability to process visual information rapidly.',
    targetAge: '8+ years',
    duration: '1 Month (1 Full-Day Session, 4 Follow-Ups + Unlimited After 1 Month, 30 min/day Practice)',
    classFormat: 'Small Groups (Max 8 students)',
    price: 'Contact for pricing',
    image: '/images/quantumspeed-reading.webp',
    imageAlt: 'Quantum Speed Reading program for rapid information processing and brain development in Hyderabad and Vizianagaram',
    benefits: [
      'Ultra-fast reading speeds',
      'Complete comprehension retention',
      'Enhanced information processing',
      'Improved academic efficiency',
      'Better exam preparation',
      'Increased learning capacity'
    ],
    structure: [
      'Reading speed assessment',
      'Right brain activation exercises',
      'Quantum reading techniques',
      'Comprehension building activities',
      'Speed practice sessions',
      'Final assessment and certification'
    ],
    results: [
      '1000+ words per minute reading speed',
      '95% comprehension retention',
      'Dramatic improvement in study efficiency',
      'Enhanced academic performance'
    ],
    testimonials: [
      {
        name: 'Arjun Singh',
        role: 'Parent of 14-year-old',
        content: 'My son can now read entire chapters in minutes with perfect understanding. This program has revolutionized his study habits and academic performance.',
        rating: 5
      }
    ]
  },
  'dmit': {
    title: 'DMIT',
    subtitle: 'Dermatoglyphics Multiple Intelligence Test',
    description: 'A scientific method of understanding human potential through fingerprint analysis',
    longDescription: 'DMIT (Dermatoglyphics Multiple Intelligence Test) is a scientific study of fingerprint patterns that helps identify an individual\'s potential, personality traits, and learning styles. This assessment provides valuable insights into the best career paths, learning methods, and areas for development.',
    targetAge: 'All ages (Children, Teens, Adults)',
    duration: '1 Session + Detailed Consultation',
    classFormat: 'Individual Assessment',
    price: 'Contact for pricing',
    image: '/images/DMIT.webp',
    imageAlt: 'DMIT (Dermatoglyphics Multiple Intelligence Test) assessment for identifying child potential in Hyderabad and Vizianagaram',
    benefits: [
      'Identify innate talents and potential',
      'Understand learning styles and preferences',
      'Get career guidance and suggestions',
      'Discover personality traits',
      'Optimize educational approaches',
      'Improve parent-child relationships'
    ],
    structure: [
      'Fingerprint collection and analysis',
      'Brain mapping assessment',
      'Personality profiling',
      'Learning style identification',
      'Career guidance consultation',
      'Detailed report with recommendations'
    ],
    results: [
      '95% accuracy in personality assessment',
      'Clear career path identification',
      'Improved academic performance',
      'Better understanding of child\'s needs'
    ],
    testimonials: [
      {
        name: 'Dr. Venkat Rao',
        role: 'Pediatrician & Parent',
        content: 'DMIT provided incredible insights into my child\'s potential. The career guidance was spot-on and helped us make informed decisions about his education path.',
        rating: 5
      }
    ]
  },
  'midbrain-adults': {
    title: 'Midbrain for Adults',
    subtitle: 'Adult Cognitive Enhancement',
    description: 'Midbrain activation program specially designed for adults and professionals',
    longDescription: 'Our Adult Midbrain Activation program is specifically designed for working professionals and adults who want to enhance their cognitive abilities, improve decision-making skills, and reduce stress. This program helps activate dormant brain potential.',
    targetAge: '18+ years',
    duration: '3 Days Intensive Workshop',
    classFormat: 'Small Groups (Max 12 adults)',
    price: 'Contact for pricing',
    image: '/images/midbrain-adult.webp',
    imageAlt: 'Midbrain Activation workshop for adults to enhance intuition and stress management in Hyderabad and Vizianagaram',
    benefits: [
      'Enhanced intuitive abilities',
      'Better decision-making skills',
      'Improved stress management',
      'Increased creativity at work',
      'Better work-life balance',
      'Enhanced problem-solving abilities'
    ],
    structure: [
      'Adult brain assessment',
      'Stress reduction techniques',
      'Intuition development exercises',
      'Decision-making enhancement',
      'Creative thinking workshops',
      'Integration and practice sessions'
    ],
    results: [
      'Improved workplace performance',
      'Better stress management',
      'Enhanced creative thinking',
      'Improved decision-making confidence'
    ],
    testimonials: [
      {
        name: 'Dr. Ramesh Gupta',
        role: 'Corporate Executive',
        content: 'The Adult Midbrain program has significantly improved my decision-making abilities and reduced my work stress. I feel more confident and creative in my professional life.',
        rating: 5
      }
    ]
  },
  'abacus-math': {
    title: 'Abacus Math',
    subtitle: 'Mental Mathematics Mastery',
    description: 'Master mental mathematics and improve calculation speed with abacus training',
    longDescription: 'The Abacus Math program teaches children to perform complex mathematical calculations mentally using visualization of the abacus. This ancient tool, when properly learned, develops incredible mental math abilities and enhances overall cognitive function.',
    targetAge: '4-14 years',
    duration: '8 Levels Program (2 years)',
    classFormat: 'Small Groups (Max 10 students)',
    price: 'Contact for pricing',
    image: '/images/abacus.webp',
    imageAlt: 'Abacus Math classes and mental arithmetic training for kids to improve calculation speed in Hyderabad and Vizianagaram',
    benefits: [
      'Lightning-fast mental calculations',
      'Enhanced number sense',
      'Improved concentration',
      'Better problem-solving skills',
      'Increased mathematical confidence',
      'Enhanced memory and visualization'
    ],
    structure: [
      'Basic abacus introduction',
      'Fundamental operations',
      'Mental abacus visualization',
      'Speed calculation training',
      'Competition preparation',
      'Advanced calculation techniques'
    ],
    results: [
      '500% improvement in calculation speed',
      '92% students excel in math exams',
      'Enhanced logical thinking',
      'Improved academic performance overall'
    ],
    testimonials: [
      {
        name: 'Rajesh Kumar',
        role: 'Parent of 10-year-old',
        content: 'The Abacus Math program has transformed my son\'s relationship with mathematics. He now solves complex calculations mentally and actually enjoys math class!',
        rating: 5
      }
    ]
  },
  'vedic-math': {
    title: 'Vedic Math',
    subtitle: 'Ancient Mathematical Techniques',
    description: 'Learn ancient Vedic mathematical techniques for faster calculations',
    longDescription: 'Vedic Mathematics is based on ancient Indian mathematical principles that provide simple, fast, and efficient methods for solving mathematical problems. These techniques help students perform complex calculations mentally with speed and accuracy.',
    targetAge: '8+ years',
    duration: '12 Sessions (6 weeks)',
    classFormat: 'Small Groups (Max 10 students)',
    price: 'Contact for pricing',
    image: '/images/vedic-maths.webp',
    imageAlt: 'Vedic Maths Course for fast mental calculations and mathematical mastery for students in Vizianagaram and Hyderabad',
    benefits: [
      'Faster mathematical calculations',
      'Improved numerical ability',
      'Enhanced logical thinking',
      'Better problem-solving skills',
      'Increased mathematical confidence',
      'Reduced calculation errors'
    ],
    structure: [
      'Introduction to Vedic principles',
      'Basic calculation techniques',
      'Advanced multiplication methods',
      'Division and square techniques',
      'Algebraic applications',
      'Practice and mastery sessions'
    ],
    results: [
      '400% improvement in calculation speed',
      'Enhanced mathematical confidence',
      'Better performance in competitive exams',
      'Improved logical reasoning'
    ],
    testimonials: [
      {
        name: 'Lakshmi Devi',
        role: 'Parent of 11-year-old',
        content: 'Vedic Math has transformed my child\'s approach to mathematics. She now solves complex problems with ease and has developed a genuine love for math.',
        rating: 5
      }
    ]
  },
  'speed-reading': {
    title: 'Speed Reading',
    subtitle: 'Rapid Reading Skills',
    description: 'Develop speed reading skills while maintaining comprehension and retention',
    longDescription: 'Our Speed Reading program teaches students to read faster while maintaining excellent comprehension and retention. Students learn to eliminate subvocalization, improve eye movement patterns, and develop better reading strategies.',
    targetAge: '8+ years',
    duration: '10 Sessions (5 weeks)',
    classFormat: 'Small Groups (Max 10 students)',
    price: 'Contact for pricing',
    image: '/images/speed-reading.webp',
    imageAlt: 'Speed Reading skills development for better academic performance and retention in Hyderabad and Vizianagaram',
    benefits: [
      'Increased reading speed',
      'Better comprehension skills',
      'Improved time management',
      'Enhanced study efficiency',
      'Better exam preparation',
      'Increased knowledge absorption'
    ],
    structure: [
      'Reading speed baseline test',
      'Eye movement training',
      'Subvocalization elimination',
      'Comprehension techniques',
      'Practice with various texts',
      'Final speed and comprehension test'
    ],
    results: [
      '300% increase in reading speed',
      'Maintained 90%+ comprehension',
      'Improved academic performance',
      'Better time management skills'
    ],
    testimonials: [
      {
        name: 'Ravi Kumar',
        role: 'Parent of 13-year-old',
        content: 'The Speed Reading program has been incredible. My son now finishes his reading assignments in half the time with better understanding.',
        rating: 5
      }
    ]
  },
  'drawing-skills': {
    title: 'Drawing & Skill Development',
    subtitle: 'Artistic & Motor Skills',
    description: 'Develop artistic abilities and fine motor skills through structured drawing programs',
    longDescription: 'Our Drawing & Skill Development program combines artistic training with fine motor skill development. Students learn various drawing techniques while improving hand-eye coordination, creativity, and self-expression.',
    targetAge: '4+ years',
    duration: '20 Sessions (10 weeks)',
    classFormat: 'Small Groups (Max 8 students)',
    price: 'Contact for pricing',
    image: '/images/drawing.webp',
    imageAlt: 'Drawing and Skill Development program for kids to enhance creativity and fine motor skills in Vizianagaram and Hyderabad',
    benefits: [
      'Enhanced artistic abilities',
      'Improved fine motor skills',
      'Better hand-eye coordination',
      'Increased creativity and imagination',
      'Improved focus and patience',
      'Enhanced self-expression'
    ],
    structure: [
      'Basic drawing techniques',
      'Shape and form understanding',
      'Shading and texture work',
      'Color theory and application',
      'Creative composition',
      'Portfolio development'
    ],
    results: [
      'Significant improvement in artistic skills',
      'Enhanced fine motor development',
      'Increased creative confidence',
      'Better academic performance in art subjects'
    ],
    testimonials: [
      {
        name: 'Kavitha Reddy',
        role: 'Parent of 6-year-old',
        content: 'My son\'s artistic abilities have flourished in this program. His drawings are now detailed and creative, and his fine motor skills have improved significantly.',
        rating: 5
      }
    ]
  },
  'handwriting': {
    title: 'Handwriting',
    subtitle: 'Beautiful & Legible Writing',
    description: 'Improve handwriting skills, speed, and legibility for better academic performance',
    longDescription: 'Our Handwriting program focuses on developing beautiful, legible handwriting while improving writing speed. Students learn proper posture, grip, letter formation, and develop their own distinctive writing style.',
    targetAge: '5+ years',
    duration: '15 Sessions (8 weeks)',
    classFormat: 'Small Groups (Max 8 students)',
    price: 'Contact for pricing',
    image: '/images/handwriting.webp',
    imageAlt: 'Handwriting improvement classes for legible and beautiful writing for students in Hyderabad and Vizianagaram',
    benefits: [
      'Neat and legible handwriting',
      'Improved writing speed',
      'Better academic grades',
      'Enhanced fine motor skills',
      'Increased writing confidence',
      'Proper writing posture'
    ],
    structure: [
      'Handwriting assessment',
      'Proper grip and posture training',
      'Letter formation practice',
      'Word and sentence writing',
      'Speed building exercises',
      'Personal style development'
    ],
    results: [
      'Significant improvement in legibility',
      '50% increase in writing speed',
      'Better grades in written exams',
      'Improved confidence in writing'
    ],
    testimonials: [
      {
        name: 'Sunita Sharma',
        role: 'Parent of 7-year-old',
        content: 'My daughter\'s handwriting has improved dramatically. Her teachers now compliment her neat writing, and her confidence has grown tremendously.',
        rating: 5
      }
    ]
  }
};

export async function generateStaticParams() {
  return validSlugs.map((slug) => ({
    program: slug,
  }));
}

export async function generateMetadata({ params }: { params: { program: string } }): Promise<Metadata> {
  const data = programsData[params.program];
  const readable = params.program.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const programTitle = data?.title || readable;
  const title = `${programTitle} Training in Hyderabad & Vizianagaram | Online Classes across India | Smart Brains India`;
  const description = `${data?.longDescription || data?.description || 'Brain training program'} offered by Smart Brains India in Hyderabad and Vizianagaram. Now available as live online interactive classes across India. ${data?.targetAge ? `For ${data.targetAge}.` : ''} ${data?.duration ? `Duration: ${data.duration}.` : ''} Book free demo: +91 7396447470 or +91 7386209090.`;
  const url = `https://www.smartbrainsindia.in/programs/${params.program}`;

  const keywords = [
    programTitle.toLowerCase(),
    `${programTitle} training`,
    `${programTitle} course`,
    `${programTitle} in Hyderabad`,
    `${programTitle} in Vizianagaram`,
    'brain training',
    'cognitive development',
    data?.targetAge ? `${programTitle} for ${data.targetAge}` : '',
    // Additive online search keywords
    `${programTitle} online`,
    `online ${programTitle} classes India`,
    `best online ${programTitle} course`,
    `online classes across India`,
    `online brain development program`
  ].filter(Boolean);

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description,
      type: 'website',
      siteName: 'Smart Brains India',
      images: data?.image ? [{
        url: data.image,
        width: 1200,
        height: 630,
        alt: `${programTitle} - Smart Brains India`
      }] : undefined,
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: data?.image ? [data.image] : undefined
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default function ProgramPage({ params }: { params: { program: string } }) {
  // Normalize slug to handle spaces or underscores in URLs
  const normalizedSlug = params.program.toLowerCase().replace(/[\s_]/g, '-');
  
  if (!validSlugs.includes(normalizedSlug)) {
    notFound();
  }

  const programData = programsData[normalizedSlug];

  if (!programData) {
    notFound();
  }

  // Define related programs
  const relatedProgramsMap: Record<string, Array<{ slug: string; title: string; description: string }>> = {
    'dmit': [
      { slug: 'midbrain-activation', title: 'Midbrain Activation', description: 'Enhance intuitive abilities' },
      { slug: 'photographic-memory', title: 'Photographic Memory', description: 'Develop perfect recall' },
      { slug: 'enhancement', title: 'Enhancement Program', description: 'Overall cognitive development' }
    ],
    'midbrain-activation': [
      { slug: 'dmit', title: 'DMIT Assessment', description: 'Understand learning potential' },
      { slug: 'photographic-memory', title: 'Photographic Memory', description: 'Enhance memory skills' },
      { slug: 'enhancement', title: 'Enhancement Program', description: 'Comprehensive brain development' }
    ],
    'photographic-memory': [
      { slug: 'speed-reading', title: 'Speed Reading', description: 'Read faster with comprehension' },
      { slug: 'dmit', title: 'DMIT Assessment', description: 'Identify learning style' },
      { slug: 'enhancement', title: 'Enhancement Program', description: 'Overall cognitive boost' }
    ],
    'enhancement': [
      { slug: 'midbrain-activation', title: 'Midbrain Activation', description: 'Enhance intuition' },
      { slug: 'photographic-memory', title: 'Photographic Memory', description: 'Perfect memory recall' },
      { slug: 'dmit', title: 'DMIT Assessment', description: 'Discover potential' }
    ],
    'quantum-speed-reading': [
      { slug: 'speed-reading', title: 'Speed Reading', description: 'Traditional speed reading' },
      { slug: 'photographic-memory', title: 'Photographic Memory', description: 'Enhance memory' },
      { slug: 'abacus-math', title: 'Abacus Math', description: 'Mental mathematics' }
    ],
    'abacus-math': [
      { slug: 'vedic-math', title: 'Vedic Math', description: 'Ancient calculation techniques' },
      { slug: 'enhancement', title: 'Enhancement Program', description: 'Overall development' },
      { slug: 'photographic-memory', title: 'Photographic Memory', description: 'Memory improvement' }
    ],
    'vedic-math': [
      { slug: 'abacus-math', title: 'Abacus Math', description: 'Mental math mastery' },
      { slug: 'enhancement', title: 'Enhancement Program', description: 'Cognitive development' },
      { slug: 'speed-reading', title: 'Speed Reading', description: 'Reading skills' }
    ],
    'speed-reading': [
      { slug: 'quantum-speed-reading', title: 'Quantum Speed Reading', description: 'Advanced reading technique' },
      { slug: 'photographic-memory', title: 'Photographic Memory', description: 'Memory enhancement' },
      { slug: 'handwriting', title: 'Handwriting', description: 'Writing skills' }
    ],
    'handwriting': [
      { slug: 'drawing-skills', title: 'Drawing & Skill Development', description: 'Artistic skills' },
      { slug: 'speed-reading', title: 'Speed Reading', description: 'Reading improvement' },
      { slug: 'enhancement', title: 'Enhancement Program', description: 'Overall development' }
    ],
    'midbrain-adults': [
      { slug: 'midbrain-activation', title: 'Midbrain Activation', description: 'For children and teens' },
      { slug: 'dmit', title: 'DMIT Assessment', description: 'Career guidance' },
      { slug: 'enhancement', title: 'Enhancement Program', description: 'Cognitive boost' }
    ],
    'drawing-skills': [
      { slug: 'handwriting', title: 'Handwriting', description: 'Writing skills' },
      { slug: 'enhancement', title: 'Enhancement Program', description: 'Overall development' },
      { slug: 'midbrain-activation', title: 'Midbrain Activation', description: 'Creativity boost' }
    ]
  };

  const relatedPrograms = relatedProgramsMap[params.program] || [];

  // Generate dynamic schemas
  const faqs = programFAQs[normalizedSlug] || [];
  const faqSchema = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a
      }
    }))
  } : null;

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `https://www.smartbrainsindia.in/programs/${normalizedSlug}#course`,
    'name': `${programData.title} Course`,
    'description': programData.description,
    'provider': {
      '@type': 'EducationalOrganization',
      '@id': 'https://www.smartbrainsindia.in/#educational',
      'name': 'Smart Brains India',
      'url': 'https://www.smartbrainsindia.in'
    },
    'courseMode': ['online', 'offline'],
    'educationalLevel': 'Beginner to Advanced',
    'offers': {
      '@type': 'Offer',
      'category': 'Paid Course',
      'priceCurrency': 'INR',
      'price': programData.price !== 'Contact for pricing' ? programData.price.replace(/[^\d]/g, '') : '0',
      'description': 'Online and Offline classes available. Free consultation and demo sessions.'
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://www.smartbrainsindia.in'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Programs',
        'item': 'https://www.smartbrainsindia.in/programs'
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': programData.title,
        'item': `https://www.smartbrainsindia.in/programs/${normalizedSlug}`
      }
    ]
  };

  const schemas = (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );

  let pageContent;
  if (normalizedSlug === 'midbrain-activation') {
    pageContent = <MidbrainActivationPage />;
  } else if (normalizedSlug === 'photographic-memory') {
    pageContent = <PhotographicMemoryPage />;
  } else if (normalizedSlug === 'enhancement') {
    pageContent = <EnhancementPage />;
  } else if (normalizedSlug === 'quantum-speed-reading') {
    pageContent = <QuantumSpeedReadingPage />;
  } else if (normalizedSlug === 'speed-reading') {
    pageContent = <SpeedReadingPage />;
  } else if (normalizedSlug === 'dmit') {
    pageContent = <DmitPage />;
  } else if (normalizedSlug === 'midbrain-adults') {
    pageContent = <AdultMidbrainPage />;
  } else {
    pageContent = <ProgramDetailsView programData={programData} programSlug={normalizedSlug} relatedPrograms={relatedPrograms} />;
  }

  return (
    <>
      {schemas}
      {pageContent}
      <LeadMagnet />
      <ProgramInternalLinks programSlug={normalizedSlug} relatedPrograms={relatedPrograms} />
    </>
  );
}