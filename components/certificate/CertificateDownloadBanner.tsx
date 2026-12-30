import Link from 'next/link';
import { Award, ArrowRight } from 'lucide-react';

interface CertificateDownloadBannerProps {
  programSlug: string;
  programTitle: string;
}

export function CertificateDownloadBanner({
  programSlug,
  programTitle,
}: CertificateDownloadBannerProps) {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#fdf7ea] via-white to-[#f6ebd4] border-2 border-[#dcc08a] shadow-[0_14px_40px_rgba(163,116,49,0.12)] p-7 sm:p-10">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#d4a24c]/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#a37431]/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 md:gap-10">
            {/* Mini Certificate Thumbnail */}
            <div className="shrink-0 w-48 sm:w-56 rounded-lg overflow-hidden border-2 border-[#c89643]/60 shadow-[0_12px_28px_rgba(163,116,49,0.20)] -rotate-1 hover:rotate-0 transition-transform duration-300 bg-white">
              <img
                src="/images/certificate-template.jpg"
                alt="Smart Brains India Certificate of Participation preview"
                className="w-full h-auto block"
              />
            </div>

            {/* Copy + CTA */}
            <div className="flex-1 text-center md:text-center max-w-xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#a37431]/10 border border-[#a37431]/25 text-[#8c6228] text-[11px] font-bold uppercase tracking-widest mb-3">
                <Award className="w-3.5 h-3.5" />
                Official Certification
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Download Your Certificate
              </h3>
              <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                Completed {programTitle}? Enter your student name and completion date to preview and download your personalized high-resolution certificate instantly.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href={`/certificate?program=${encodeURIComponent(programSlug)}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#a37431] hover:bg-[#8c6228] text-white text-sm font-bold shadow-md shadow-[#a37431]/20 transition-all hover:scale-[1.02] whitespace-nowrap"
                >
                  <Award className="w-4 h-4" />
                  Download Certificate
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs font-medium text-slate-500">
                  Free · High-res PNG · No login needed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
