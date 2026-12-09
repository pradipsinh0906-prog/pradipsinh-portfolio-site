import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Project } from '../types/portfolio';
import {
  X,
  Github,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  ExternalLink,
  Download,
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function clearBodyScrollLock() {
  if (typeof document === 'undefined') return;
  document.body.style.overflow = '';
  document.body.style.position = '';
  document.documentElement.style.overflow = '';
  document.documentElement.style.position = '';
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  // Lock body scroll only while modal is open and ALWAYS restore on close, route change, or unmount
  useEffect(() => {
    if (!project) {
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
  }, [project, onClose]);

  if (!project || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 h-[100dvh] z-[90] flex items-center justify-center p-3 sm:p-6 bg-[#05070D]/90"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#0B101D] border border-white/15 text-[#F8FAFC] overflow-hidden box-border shadow-[0_24px_80px_rgba(5,7,13,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="shrink-0 flex items-start justify-between gap-3 p-4 sm:p-6 bg-[#05070D] border-b border-white/10 text-[#F8FAFC] z-10 min-w-0 box-border">
          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="text-[#22D3EE] uppercase tracking-wider font-semibold shrink-0">
                {project.category}
              </span>
              {project.badge && (
                <>
                  <span className="text-white/20" aria-hidden="true">·</span>
                  <span className="text-[#94A3B8] shrink-0">
                    {project.badge}
                  </span>
                </>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="text-xl sm:text-2xl font-bold font-display text-[#F8FAFC] tracking-tight break-words"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#11182B] border border-white/15 hover:border-[#22D3EE] hover:text-[#22D3EE] text-[#F8FAFC] transition-colors shrink-0 cursor-pointer touch-manipulation"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Inner Scrollable Body (overscroll-contain + touch scrolling + 100dvh safe flex child) */}
        <div
          ref={scrollBodyRef}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y min-w-0 p-4 sm:p-6 md:p-8 space-y-6 box-border"
        >
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed break-words min-w-0">
            {project.description}
          </p>

          {(project.problem || project.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0 w-full box-border">
              {project.problem && (
                <div className="min-w-0 w-full p-4 rounded-xl bg-[#11182B] border border-white/10 space-y-2 box-border">
                  <div className="flex items-center gap-2 text-[#F59E0B] text-xs font-mono uppercase tracking-wider font-semibold">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span className="truncate">Problem</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed break-words">
                    {project.problem}
                  </p>
                </div>
              )}

              {project.solution && (
                <div className="min-w-0 w-full p-4 rounded-xl bg-[#11182B] border border-white/10 space-y-2 box-border">
                  <div className="flex items-center gap-2 text-[#22D3EE] text-xs font-mono uppercase tracking-wider font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="truncate">Solution</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed break-words">
                    {project.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {project.features && project.features.length > 0 && (
            <div className="space-y-3 min-w-0 w-full">
              <div className="text-xs font-mono uppercase tracking-wider text-[#F8FAFC] font-semibold flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <span>Key Features</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 min-w-0 w-full">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="min-w-0 w-full flex items-start gap-2.5 p-3 rounded-xl bg-[#11182B] border border-white/10 text-xs sm:text-sm text-[#F8FAFC]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span className="break-words min-w-0 flex-1 leading-snug">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {((project.challenges && project.challenges.length > 0) ||
            (project.learned && project.learned.length > 0)) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0 w-full">
              {project.challenges && project.challenges.length > 0 && (
                <div className="space-y-2.5 min-w-0 w-full p-4 rounded-xl bg-[#11182B] border border-white/10">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#F8FAFC] font-semibold">
                    Engineering Challenges
                  </div>
                  <ul className="space-y-2 text-xs text-[#94A3B8]">
                    {project.challenges.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 min-w-0">
                        <span className="text-[#8B5CF6] shrink-0 font-bold">—</span>
                        <span className="break-words min-w-0 flex-1 leading-relaxed">
                          {c}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.learned && project.learned.length > 0 && (
                <div className="space-y-2.5 min-w-0 w-full p-4 rounded-xl bg-[#11182B] border border-white/10">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#F8FAFC] font-semibold flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                    <span>Key Takeaways</span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#94A3B8]">
                    {project.learned.map((l, i) => (
                      <li key={i} className="flex items-start gap-2 min-w-0">
                        <span className="text-[#22D3EE] shrink-0 font-bold">—</span>
                        <span className="break-words min-w-0 flex-1 leading-relaxed">
                          {l}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {project.technologies && project.technologies.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-white/10 min-w-0 w-full">
              <div className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider">
                Technology Stack
              </div>
              <div className="font-mono text-xs text-[#F8FAFC]">
                {project.technologies.join(' · ')}
              </div>
            </div>
          )}
        </div>

        {/* Pinned Footer Actions */}
        <div className="shrink-0 p-4 sm:p-5 border-t border-white/10 bg-[#05070D] min-w-0 w-full box-border z-10 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0">
            <div className="text-xs text-[#94A3B8] font-mono truncate min-w-0">
              {project.github ? (
                <span className="truncate block">
                  {project.github.replace('https://', '')}
                </span>
              ) : project.downloadUrl ? (
                <span className="text-[#22D3EE] font-semibold">
                  Android Package (APK)
                </span>
              ) : null}
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl text-xs font-display font-bold text-[#F8FAFC] bg-[#11182B] hover:border-[#22D3EE] hover:text-[#22D3EE] border border-white/15 transition-colors whitespace-nowrap touch-manipulation"
                >
                  <Github className="w-3.5 h-3.5 shrink-0" />
                  <span>View GitHub</span>
                </a>
              )}

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl text-xs font-display font-bold text-white bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] hover:brightness-110 transition-all whitespace-nowrap touch-manipulation"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>View Live Project</span>
                </a>
              )}

              {project.downloadUrl && (
                <a
                  href={project.downloadUrl}
                  download="MathMagic.apk"
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl text-xs font-display font-bold text-white bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] hover:brightness-110 transition-all whitespace-nowrap touch-manipulation"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>Download APK</span>
                </a>
              )}
            </div>
          </div>

          {project.downloadNote && (
            <p className="text-[11px] text-[#94A3B8] font-mono leading-tight break-words">
              {project.downloadNote}
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
