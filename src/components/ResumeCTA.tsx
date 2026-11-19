import React from 'react';
import { motion } from 'motion/react';
import { Download, Eye, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeCTAProps {
  onOpenResume: () => void;
}

export const ResumeCTA: React.FC<ResumeCTAProps> = ({ onOpenResume }) => {
  return (
    <section
      id="resume-cta"
      className="surface-light py-16 sm:py-24 scroll-mt-24 sm:scroll-mt-28 border-y border-[#101114]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-[#C5FF45] text-[#101114] p-8 sm:p-12 lg:p-16 border border-[#101114] flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] font-bold text-[#101114]/75">
              <FileText className="w-4 h-4" />
              <span>Curriculum Vitae · PDF</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.04] text-[#101114]">
              Ready to review my full engineering background?
            </h2>

            <p className="text-sm sm:text-base text-[#101114]/80 leading-relaxed">
              Download the complete PDF resume or inspect the interactive single-page CV directly in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Pradipsinh_Jadeja_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 min-h-[50px] rounded-full bg-[#101114] text-[#F2F0E9] font-display font-bold text-sm hover:bg-[#526BFF] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 text-[#C5FF45] shrink-0" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-6 py-4 min-h-[50px] rounded-full bg-transparent border-2 border-[#101114] text-[#101114] font-display font-bold text-sm hover:bg-[#101114] hover:text-[#F2F0E9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="w-4 h-4 shrink-0" />
              <span>Preview Online</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
