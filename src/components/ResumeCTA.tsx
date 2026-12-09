import React from 'react';
import { Download, Eye, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeCTAProps {
  onOpenResume: () => void;
}

export const ResumeCTA: React.FC<ResumeCTAProps> = ({ onOpenResume }) => {
  return (
    <section
      id="resume-cta"
      className="py-12 sm:py-16 scroll-mt-20 border-t border-[#D9DEE5]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0B1F3A] text-white rounded-2xl border-2 border-[#0B1F3A] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FFD34E] font-semibold">
              <FileText className="w-4 h-4" />
              <span>Curriculum Vitae · PDF Pass</span>
            </div>

            <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-white">
              Want to review my full background?
            </h2>

            <p className="text-sm sm:text-base text-[#C4D0E0] leading-relaxed">
              Download the PDF resume or open the interactive CV view directly in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Pradipsinh_Jadeja_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-lg bg-[#FFD34E] text-[#0B1F3A] hover:bg-white font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 touch-manipulation"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-lg border border-white/30 text-white hover:border-[#FFD34E] hover:text-[#FFD34E] font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
            >
              <Eye className="w-4 h-4 shrink-0" />
              <span>Preview Online</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
