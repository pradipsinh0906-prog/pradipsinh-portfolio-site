import React, { useEffect } from 'react';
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

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden bg-black/90 md:bg-black/82 md:backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae Preview"
    >
      <div
        className="relative w-[95vw] sm:w-full max-w-4xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF8F3] border border-[#101114]/20 shadow-2xl text-[#101114] overflow-hidden box-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Top Control Bar */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[#101114]/15 bg-[#101114] text-[#F2F0E9] z-20">
          <div className="font-mono text-xs text-[#C5FF45] font-semibold uppercase tracking-wider">
            Curriculum Vitae Preview
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#F2F0E9] bg-[#1B1D24] hover:border-[#C5FF45] border border-[#F2F0E9]/16 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Open PDF</span>
            </a>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#101114] bg-[#C5FF45] hover:bg-[#d5ff78] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#F2F0E9] bg-[#526BFF] hover:bg-[#667cff] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full bg-[#1B1D24] hover:bg-[#252832] text-[#F2F0E9]/75 hover:text-[#C5FF45] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume Sheet */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-10 space-y-8 bg-[#FAF8F3] text-[#101114] print:bg-white">
          {/* Resume Header */}
          <div className="space-y-3 pb-6 border-b border-[#101114]/15">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-[#101114] tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <span className="text-xs font-mono text-[#526BFF] font-semibold">
                {PERSONAL_INFO.location}
              </span>
            </div>

            <p className="text-base font-semibold text-[#526BFF]">{PERSONAL_INFO.title}</p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#101114]/75 font-mono">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#526BFF]" />
                {PERSONAL_INFO.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#526BFF]" />
                {PERSONAL_INFO.phone}
              </span>
              <a
                href={PERSONAL_INFO.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-[#526BFF] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#526BFF]" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-[#526BFF] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#526BFF] font-bold">
              Professional Summary
            </h2>
            <p className="text-sm text-[#101114]/82 leading-relaxed">
              {PERSONAL_INFO.aboutDescription} {PERSONAL_INFO.aboutFocusNote}
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#526BFF] font-bold">
              Professional Experience
            </h2>

            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <span className="font-bold text-[#101114]">{exp.role}</span>
                    <span className="font-mono text-xs text-[#101114]/65">{exp.period}</span>
                  </div>
                  <div className="text-xs text-[#526BFF] font-semibold">
                    {exp.company} — {exp.location}
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#101114]/78">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#526BFF]">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-1 flex flex-wrap gap-1.5">
                    {exp.technologies.map((t, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F2F0E9] border border-[#101114]/12 text-[#101114]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Technical Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#526BFF] font-bold">
              Selected Technical Projects
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="p-3.5 rounded-xl bg-[#F2F0E9] border border-[#101114]/12 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-bold text-[#101114]">{proj.title}</span>
                    <span className="text-[10px] font-mono text-[#526BFF] shrink-0">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#101114]/75 leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="text-[10px] font-mono text-[#101114]/68">
                    {proj.technologies.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#101114]/15">
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#526BFF] font-bold">
                Education
              </h2>
              {EDUCATION_LIST.map((edu, i) => (
                <div key={i} className="space-y-0.5 text-xs">
                  <div className="font-bold text-[#101114]">{edu.degree}</div>
                  <div className="text-[#101114]/75">{edu.institution}</div>
                  <div className="font-mono text-[11px] text-[#526BFF]">
                    {edu.period} • {edu.location}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#526BFF] font-bold">
                Certifications &amp; Foundation
              </h2>
              {CERTIFICATIONS.map((cert, i) => (
                <div key={i} className="space-y-0.5 text-xs">
                  <div className="font-bold text-[#101114]">
                    {cert.title} ({cert.year})
                  </div>
                  <div className="text-[#101114]/75">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
