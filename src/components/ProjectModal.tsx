import React, { useEffect } from 'react';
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

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 md:p-6 overflow-hidden bg-black/90 md:bg-black/82 md:backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-[95vw] sm:w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#121317] border border-[#F2F0E9]/18 shadow-2xl text-[#F2F0E9] overflow-hidden box-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header Bar */}
        <div className="shrink-0 flex items-start justify-between gap-3 p-4 sm:p-6 border-b border-[#F2F0E9]/12 bg-[#121317] z-10 min-w-0 box-border">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="text-[#C5FF45] uppercase tracking-wider font-semibold shrink-0">
                {project.category}
              </span>
              {project.badge && (
                <>
                  <span className="text-[#F2F0E9]/25">·</span>
                  <span className="text-[#526BFF] font-semibold shrink-0">
                    {project.badge}
                  </span>
                </>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="text-lg sm:text-2xl md:text-3xl font-extrabold font-display text-[#F2F0E9] tracking-tight break-words"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-[#1B1D24] hover:bg-[#252832] border border-[#F2F0E9]/14 text-[#F2F0E9]/75 hover:text-[#C5FF45] transition-colors shrink-0 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body (Vertical Only, Zero Horizontal Scroll) */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden min-w-0 p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 box-border">
          {/* Overview & Description */}
          <p className="text-xs sm:text-sm md:text-base text-[#F2F0E9]/78 leading-relaxed break-words min-w-0">
            {project.description}
          </p>

          {/* Problem vs Solution Grid */}
          {(project.problem || project.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0 w-full box-border">
              {project.problem && (
                <div className="min-w-0 w-full p-4 rounded-xl bg-[#181A20] border border-rose-500/30 space-y-2 box-border">
                  <div className="flex items-center gap-2 text-rose-400 text-xs font-mono uppercase tracking-wider font-semibold min-w-0">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span className="truncate">Problem Statement</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F2F0E9]/75 leading-relaxed break-words min-w-0">
                    {project.problem}
                  </p>
                </div>
              )}

              {project.solution && (
                <div className="min-w-0 w-full p-4 rounded-xl bg-[#181A20] border border-[#C5FF45]/35 space-y-2 box-border">
                  <div className="flex items-center gap-2 text-[#C5FF45] text-xs font-mono uppercase tracking-wider font-semibold min-w-0">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="truncate">Engineered Solution</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F2F0E9]/75 leading-relaxed break-words min-w-0">
                    {project.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Key Functional Features */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-3 min-w-0 w-full box-border">
              <div className="text-xs font-mono uppercase tracking-wider text-[#526BFF] font-semibold flex items-center gap-2 min-w-0">
                <Layers className="w-4 h-4 shrink-0" />
                <span>Key Functional Features</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 min-w-0 w-full box-border">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="min-w-0 w-full flex items-start gap-2.5 p-3 rounded-xl bg-[#181A20] border border-[#F2F0E9]/10 text-xs sm:text-sm text-[#F2F0E9] box-border"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C5FF45] shrink-0 mt-0.5" />
                    <span className="break-words min-w-0 flex-1 leading-snug">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Engineering Challenges & What I Learned */}
          {((project.challenges && project.challenges.length > 0) ||
            (project.learned && project.learned.length > 0)) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 min-w-0 w-full box-border">
              {project.challenges && project.challenges.length > 0 && (
                <div className="space-y-2.5 min-w-0 w-full p-4 rounded-xl bg-[#181A20] border border-[#526BFF]/35 box-border">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#526BFF] font-semibold min-w-0">
                    Engineering Challenges
                  </div>
                  <ul className="space-y-2 text-xs text-[#F2F0E9]/75 min-w-0">
                    {project.challenges.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 min-w-0">
                        <span className="text-[#526BFF] shrink-0 font-bold leading-relaxed">
                          •
                        </span>
                        <span className="break-words min-w-0 flex-1 leading-relaxed">
                          {c}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.learned && project.learned.length > 0 && (
                <div className="space-y-2.5 min-w-0 w-full p-4 rounded-xl bg-[#181A20] border border-[#F2F0E9]/14 box-border">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#C5FF45] font-semibold flex items-center gap-1.5 min-w-0">
                    <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                    <span>What I Learned</span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#F2F0E9]/75 min-w-0">
                    {project.learned.map((l, i) => (
                      <li key={i} className="flex items-start gap-2 min-w-0">
                        <span className="text-[#C5FF45] shrink-0 font-bold leading-relaxed">
                          •
                        </span>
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

          {/* Technology Stack */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-[#F2F0E9]/12 min-w-0 w-full box-border">
              <div className="text-[11px] font-mono text-[#F2F0E9]/55 uppercase tracking-wider">
                Technology Stack
              </div>
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-[#181A20] border border-[#F2F0E9]/12 text-xs font-mono text-[#F2F0E9] shrink-0"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Pinned Footer Actions */}
        <div className="shrink-0 p-3.5 sm:p-5 border-t border-[#F2F0E9]/12 bg-[#101114] min-w-0 w-full box-border z-10 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0">
            <div className="text-xs text-[#F2F0E9]/65 font-mono truncate min-w-0">
              {project.github ? (
                <span className="truncate block">
                  Repository: {project.github.replace('https://', '')}
                </span>
              ) : project.downloadUrl ? (
                <span className="text-[#C5FF45] font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5FF45] shrink-0" />
                  <span className="truncate">Android Package (APK)</span>
                </span>
              ) : null}
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#F2F0E9] bg-[#1A1C23] hover:border-[#C5FF45] border border-[#F2F0E9]/16 transition-colors"
                >
                  <Github className="w-3.5 h-3.5 shrink-0" />
                  <span>GitHub</span>
                </a>
              )}

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#F2F0E9] bg-[#526BFF] hover:bg-[#667cff] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>{project.liveLabel || 'Live Demo'}</span>
                </a>
              )}

              {project.downloadUrl && (
                <a
                  href={project.downloadUrl}
                  download="MathMagic.apk"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#101114] bg-[#C5FF45] hover:bg-[#d5ff78] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>Download APK</span>
                </a>
              )}
            </div>
          </div>

          {project.downloadNote && (
            <p className="text-[11px] text-[#F2F0E9]/55 font-mono leading-tight break-words">
              {project.downloadNote}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
