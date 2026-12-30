import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Luxurious_Script, DM_Sans } from 'next/font/google';
import { CertificateGenerator } from '@/components/certificate/CertificateGenerator';

const luxuriousScript = Luxurious_Script({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Download Course Certificate | Smart Brains India',
  description:
    'Generate and download your personalized Smart Brains India Certificate of Participation for Midbrain Activation and other cognitive development programs.',
};

export default function CertificatePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500">
          Loading certificate generator...
        </div>
      }
    >
      <CertificateGenerator
        scriptFontFamily={luxuriousScript.style.fontFamily}
        sansFontFamily={dmSans.style.fontFamily}
        defaultProgramSlug="midbrain-activation"
      />
    </Suspense>
  );
}
