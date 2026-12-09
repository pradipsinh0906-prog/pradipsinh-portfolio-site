import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Download,
  Printer,
  ExternalLink,
  Mail,
  Phone,
  Linkedin,
  Github,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  EXPERIENCES,
  EDUCATION_LIST,
  CERTIFICATIONS,
  PROJECTS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function clearBodyScrollLock() {
  if (typeof document === 'undefined') return;
  document.body.style.overflow = '';
  document.body.style.position = '';
  document.documentElement.style.overflow = '';
  document.documentElement.style.position = '';
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      clearBodyScrollLock();
      return;
    }

    document.body.style.overflow = 'hidden';

    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleRouteChange = () => {
      clearBodyScrollLock();
      onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);

    return () => {
      clearBodyScrollLock();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.resumeUrl;
    link.download = 'Pradipsinh_Jadeja_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return createPortal(
    <div
      className="fixed inset-0 h-[100dvh] z-[90] flex items-center justify-center p-3 sm:p-6 bg-[#05070D]/90"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae Preview"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#0B101D] border border-white/15 text-[#F8FAFC] overflow-hidden box-border shadow-[0_24px_80px_rgba(5,7,13,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#05070D] border-b border-white/10 text-[#F8FAFC] z-20">
          <div className="font-mono text-xs text-[#22D3EE] font-semibold uppercase tracking-wider truncate">
            Curriculum Vitae
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#11182B] border border-white/15 hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Open PDF</span>
            </a>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-display font-bold text-white bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl text-xs font-semibold text-[#F8FAFC] border border-white/15 bg-[#11182B] hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#11182B] border border-white/15 hover:border-[#22D3EE] hover:text-[#22D3EE] text-[#F8FAFC] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div
          ref={scrollBodyRef}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y p-4 sm:p-6 md:p-10 space-y-8 bg-[#0B101D] text-[#F8FAFC] print:bg-white print:text-black"
        >
          <div className="space-y-3 pb-6 border-b border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#F8FAFC] tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <span className="text-xs font-mono text-[#22D3EE] font-semibold">
                {PERSONAL_INFO.location}
              </span>
            </div>

            <p className="text-base font-semibold text-[#F8FAFC]">{PERSONAL_INFO.title}</p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#94A3B8] font-mono">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#22D3EE]" />
                {PERSONAL_INFO.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#22D3EE]" />
                {PERSONAL_INFO.phone}
              </span>
              <a
                href={PERSONAL_INFO.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-[#22D3EE] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-[#22D3EE] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] font-bold">
              Summary
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {PERSONAL_INFO.aboutParagraphs.join(' ')}
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] font-bold">
              Experience
            </h2>

            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <span className="font-bold text-[#F8FAFC]">{exp.role}</span>
                    <span className="font-mono text-xs text-[#22D3EE] tabular-nums">{exp.period}</span>
                  </div>
                  <div className="text-xs text-[#94A3B8] font-semibold">
                    {exp.company} — {exp.location}
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#8B5CF6]">—</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-1 font-mono text-[11px] text-[#94A3B8]">
                    {exp.technologies.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] font-bold">
              Projects
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="p-3.5 rounded-xl bg-[#11182B] border border-white/10 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-bold text-[#F8FAFC]">{proj.title}</span>
                    <span className="text-[10px] font-mono text-[#22D3EE] shrink-0">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="text-[10px] font-mono text-[#94A3B8]">
                    {proj.technologies.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] font-bold">
                Education
              </h2>
              {EDUCATION_LIST.map((edu, i) => (
                <div key={i} className="space-y-0.5 text-xs">
                  <div className="font-bold text-[#F8FAFC]">{edu.degree}</div>
                  <div className="text-[#94A3B8]">{edu.institution}</div>
                  <div className="font-mono text-[11px] text-[#94A3B8]">
                    {edu.period} · {edu.location}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] font-bold">
                Certifications
              </h2>
              {CERTIFICATIONS.map((cert, i) => (
                <div key={i} className="space-y-0.5 text-xs">
                  <div className="font-bold text-[#F8FAFC]">
                    {cert.title} ({cert.year})
                  </div>
                  <div className="text-[#94A3B8]">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
