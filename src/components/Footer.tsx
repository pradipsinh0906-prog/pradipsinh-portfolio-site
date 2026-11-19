import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101114] text-[#F2F0E9] border-t border-[#F2F0E9]/12 pt-10 pb-24 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="w-9 h-9 rounded-full bg-[#151821] border border-[#526BFF]/75 flex items-center justify-center font-display font-bold text-xs text-[#F2F0E9]">
            PJ
          </span>
          <div className="text-sm font-mono text-[#A6A49B]">
            © 2026 <span className="text-[#F2F0E9] font-semibold">{PERSONAL_INFO.name}</span> ·{' '}
            {PERSONAL_INFO.location}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-full border border-[#F2F0E9]/16 text-[#D4D2CA] hover:text-[#C5FF45] hover:border-[#C5FF45] transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={PERSONAL_INFO.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-full border border-[#F2F0E9]/16 text-[#D4D2CA] hover:text-[#8496FF] hover:border-[#526BFF] transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="w-11 h-11 flex items-center justify-center rounded-full border border-[#F2F0E9]/16 text-[#D4D2CA] hover:text-[#C5FF45] hover:border-[#C5FF45] transition-colors"
            aria-label="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-full border border-[#F2F0E9]/16 text-xs font-mono font-semibold text-[#F2F0E9] hover:border-[#C5FF45] hover:text-[#C5FF45] transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
