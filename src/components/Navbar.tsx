import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MagneticWrap } from './motion/MagneticButton';

interface NavbarProps {
  activeSection: string;
  onSelectSection?: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    onSelectSection?.(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto rounded-2xl bg-[#0B101D]/92 border border-white/10 shadow-[0_8px_32px_rgba(5,7,13,0.65)]">
        <div className="h-14 sm:h-16 px-4 sm:px-6 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => scrollTo(e, 'hero')}
            className="inline-flex items-center gap-2.5 min-h-[44px] font-display font-bold text-xs sm:text-sm tracking-[0.06em] text-[#F8FAFC] hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="font-mono font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
              PJ
            </span>
            <span className="text-white/20" aria-hidden="true">/</span>
            <span>PRADIPSINH JADEJA</span>
          </a>

          {/* Desktop Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => scrollTo(e, item.id)}
                  className={`relative min-h-[44px] inline-flex items-center text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-2 h-[2px] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <MagneticWrap className="hidden sm:inline-block">
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="group/nav inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white hover:brightness-110 font-display font-bold text-xs tracking-wide transition-all whitespace-nowrap shrink-0 touch-manipulation"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/nav:translate-x-0.5 group-hover/nav:-translate-y-0.5 motion-reduce:transform-none" />
              </a>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] min-w-[44px] rounded-xl border border-white/15 bg-[#11182B] text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-mono text-xs font-medium transition-colors cursor-pointer touch-manipulation"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span className="hidden xs:inline">{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-white/10 px-4 py-4 space-y-2 bg-[#0B101D] rounded-b-2xl">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => scrollTo(e, item.id)}
                    className={`px-3.5 py-2.5 min-h-[44px] rounded-xl flex items-center justify-between text-sm font-display font-semibold transition-colors touch-manipulation ${
                      isActive
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white'
                        : 'text-[#F8FAFC] hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        isActive ? 'text-white/80' : 'text-[#94A3B8]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-white/10">
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white font-display font-bold text-xs tracking-wide touch-manipulation"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
