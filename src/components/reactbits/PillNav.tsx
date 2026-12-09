import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Download } from 'lucide-react';

export interface PillNavItem {
  id: string;
  label: string;
  gujaratiLabel?: string;
}

interface PillNavProps {
  brandMonogram: string;
  brandTitle: string;
  brandSubtitle: string;
  items: PillNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  actionHref: string;
  actionLabel: string;
  actionDownload?: string;
}

export const PillNav: React.FC<PillNavProps> = ({
  brandMonogram,
  brandTitle,
  brandSubtitle,
  items,
  activeId,
  onSelect,
  actionHref,
  actionLabel,
  actionDownload,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onSelect(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 w-full bg-[#F6F7F9]/96 border-b border-[#D9DEE5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: PJ emblem + bilingual brand */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="flex items-center gap-2.5 min-w-0 min-h-[44px] shrink touch-manipulation group"
        >
          <span className="w-9 h-9 rounded-lg bg-[#0B1F3A] text-[#FFD34E] font-display font-extrabold text-sm tracking-tight flex items-center justify-center shrink-0">
            {brandMonogram}
          </span>
          <span className="font-display font-bold text-sm sm:text-[15px] text-[#0B1F3A] truncate">
            {brandTitle}{' '}
            <span className="font-gujarati font-medium text-[#5B6B7F]">
              / {brandSubtitle}
            </span>
          </span>
        </a>

        {/* Center: Desktop PillNav rail */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-0.5 p-1 rounded-full bg-white border border-[#D9DEE5] shrink-0"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative px-3.5 min-h-[44px] inline-flex items-center rounded-full text-xs font-display font-semibold tracking-tight transition-colors whitespace-nowrap shrink-0 touch-manipulation ${
                  isActive ? 'text-[#FFD34E]' : 'text-[#0B1F3A] hover:text-[#1F5FBF]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="metro-pill-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#0B1F3A]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Primary Download Resume action + Mobile/Tablet Menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={actionHref}
            download={actionDownload}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-full bg-[#0B1F3A] text-[#FFD34E] hover:bg-[#1F5FBF] hover:text-white font-display font-bold text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 touch-manipulation"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>{actionLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="xl:hidden inline-flex items-center gap-1.5 px-3.5 min-h-[44px] min-w-[44px] rounded-full bg-white border border-[#D9DEE5] text-[#0B1F3A] hover:border-[#1F5FBF] font-display font-bold text-xs cursor-pointer touch-manipulation"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer */}
      {menuOpen && (
        <div className="xl:hidden border-t border-[#D9DEE5] bg-white">
          <nav
            aria-label="Mobile navigation"
            className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1"
          >
            {items.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`px-3.5 py-2.5 min-h-[44px] rounded-lg flex items-center justify-between text-sm font-display font-semibold transition-colors touch-manipulation ${
                    isActive
                      ? 'bg-[#0B1F3A] text-[#FFD34E]'
                      : 'text-[#0B1F3A] hover:bg-[#F6F7F9]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] opacity-70">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {item.gujaratiLabel && (
                    <span className="font-gujarati text-xs opacity-75">
                      {item.gujaratiLabel}
                    </span>
                  )}
                </a>
              );
            })}

            <a
              href={actionHref}
              download={actionDownload}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-[#FFD34E] text-[#0B1F3A] font-display font-bold text-sm touch-manipulation"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{actionLabel} PDF</span>
            </a>
          </nav>
        </div>
      )}
      </header>
      <div className="h-16 shrink-0" aria-hidden="true" />
    </>
  );
};
