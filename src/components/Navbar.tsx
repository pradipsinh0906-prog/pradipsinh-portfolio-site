import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onSelectSection?: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'ai-journey', label: 'AI Journey' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onSelectSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSelectSection?.(targetId);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-full transition-colors duration-200 border ${
          isScrolled
            ? 'bg-[#101114]/96 md:bg-[#101114]/90 md:backdrop-blur-md border-[#F2F0E9]/16 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
            : 'bg-[#101114]/92 md:bg-[#101114]/80 md:backdrop-blur-sm border-[#F2F0E9]/12'
        }`}
      >
        <div className="flex items-center justify-between h-14 sm:h-16 px-3 sm:px-5 gap-3">
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="flex items-center gap-2.5 group shrink-0 touch-manipulation"
          >
            <span className="w-9 h-9 rounded-full bg-[#181A20] border border-[#526BFF]/70 flex items-center justify-center font-display font-bold text-xs tracking-tight text-[#F2F0E9] group-hover:border-[#C5FF45] group-hover:text-[#C5FF45] transition-colors">
              PJ
            </span>
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-[#F2F0E9] whitespace-nowrap">
              {PERSONAL_INFO.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`px-3 py-2 rounded-full text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 touch-manipulation ${
                    isActive
                      ? 'bg-[#F2F0E9]/12 text-[#C5FF45] font-semibold'
                      : 'text-[#F2F0E9]/72 hover:text-[#F2F0E9]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Pradipsinh_Jadeja_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 min-h-[40px] rounded-full text-xs font-bold tracking-tight bg-[#C5FF45] text-[#101114] hover:bg-[#d4ff73] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#F2F0E9]/15 bg-[#181A20] text-[#F2F0E9] hover:border-[#C5FF45] transition-colors cursor-pointer touch-manipulation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Solid dark on mobile to prevent heavy backdrop-blur scroll stutter) */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-[#101114]/98 md:backdrop-blur-md border border-[#F2F0E9]/15 p-3 shadow-2xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`px-4 py-3 min-h-[44px] rounded-xl text-sm font-medium flex items-center justify-between transition-colors touch-manipulation ${
                    isActive
                      ? 'bg-[#C5FF45]/14 text-[#C5FF45] font-semibold'
                      : 'text-[#F2F0E9]/85 hover:bg-[#F2F0E9]/5'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="font-mono text-[11px] uppercase">Active</span>}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
