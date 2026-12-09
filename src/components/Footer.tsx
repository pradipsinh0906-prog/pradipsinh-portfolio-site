import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070D] text-[#F8FAFC] pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2.5 font-display font-bold text-base tracking-[0.06em] uppercase text-[#F8FAFC]">
            <span className="font-mono bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
              {PERSONAL_INFO.shortMark}
            </span>
            <span className="text-white/20" aria-hidden="true">/</span>
            <span>PRADIPSINH JADEJA</span>
          </div>
          <div className="font-mono text-xs text-[#94A3B8]">
            Independent Developer · {PERSONAL_INFO.location}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#94A3B8]"
          >
            <a
              href="#work"
              onClick={(e) => scrollTo(e, 'work')}
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-[#22D3EE] transition-colors whitespace-nowrap"
            >
              Work
            </a>
            <span className="text-white/20" aria-hidden="true">/</span>
            <a
              href="#about"
              onClick={(e) => scrollTo(e, 'about')}
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-[#22D3EE] transition-colors whitespace-nowrap"
            >
              About
            </a>
            <span className="text-white/20" aria-hidden="true">/</span>
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, 'contact')}
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-[#22D3EE] transition-colors whitespace-nowrap"
            >
              Contact
            </a>
            <span className="text-white/20" aria-hidden="true">/</span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-[#22D3EE] transition-colors whitespace-nowrap"
            >
              GitHub
            </a>
            <span className="text-white/20" aria-hidden="true">/</span>
            <a
              href={PERSONAL_INFO.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-[#22D3EE] transition-colors whitespace-nowrap"
            >
              LinkedIn
            </a>
            <span className="text-white/20" aria-hidden="true">/</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-[#22D3EE] transition-colors whitespace-nowrap"
            >
              Email
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl border border-white/15 bg-[#0B101D] text-xs font-mono text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors cursor-pointer touch-manipulation whitespace-nowrap shrink-0"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
