import React, { useState } from 'react';
import { PROJECT_SCREENSHOTS } from 'virtual:public-assets';
import { ArrowUpRight, Github, Download, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { TextScramble } from './motion/TextScramble';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const resolveImage = (project: Project): string | null => {
    const pngName = `${project.id}.png`;
    if (PROJECT_SCREENSHOTS.includes(pngName)) {
      return `/projects/${pngName}`;
    }
    return project.image ?? null;
  };

  const renderProjectImage = (
    project: Project,
    indexLabel: string,
    aspectClass = 'aspect-[16/10]'
  ) => {
    const imgSrc = resolveImage(project);
    const hasFailed = failedImages[project.id];

    return (
      <div
        className={`relative w-full ${aspectClass} rounded-xl overflow-hidden bg-[#05070D] border border-white/10 transition-colors duration-200 group-hover:border-[#22D3EE]/45`}
      >
        {imgSrc && !hasFailed ? (
          <img
            src={imgSrc}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({ ...prev, [project.id]: true }))
            }
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-[#05070D] text-[#F8FAFC]">
            <div className="flex items-center justify-between font-mono text-xs text-[#22D3EE]">
              <span>{indexLabel}</span>
              <span>{project.category}</span>
            </div>
            <div className="space-y-2">
              <div className="font-display font-bold text-2xl text-[#F8FAFC]">
                {project.title}
              </div>
              <div className="font-mono text-xs text-[#94A3B8]">
                {project.technologies.join(' · ')}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderTechLine = (technologies: string[]) => (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#94A3B8]">
      {technologies.map((tech, idx) => (
        <React.Fragment key={tech}>
          <span className="text-[#F8FAFC]/90">{tech}</span>
          {idx < technologies.length - 1 && (
            <span className="text-white/20" aria-hidden="true">/</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );

  const renderActions = (project: Project) => (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      {project.liveDemo && (
        <a
          href={project.liveDemo}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white hover:brightness-110 font-display font-bold text-xs tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 touch-manipulation active:scale-[0.98]"
        >
          <span>View Live Project</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 motion-reduce:transform-none" />
        </a>
      )}

      {project.downloadUrl && (
        <a
          href={project.downloadUrl}
          download="MathMagic.apk"
          className="group/btn inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white hover:brightness-110 font-display font-bold text-xs tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 touch-manipulation active:scale-[0.98]"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>Download APK</span>
        </a>
      )}

      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl border border-white/15 bg-[#05070D]/80 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-semibold text-xs transition-colors duration-200 whitespace-nowrap shrink-0 touch-manipulation active:scale-[0.98]"
        >
          <Github className="w-3.5 h-3.5 shrink-0" />
          <span>GitHub</span>
        </a>
      )}

      <button
        type="button"
        onClick={() => onSelectProject(project)}
        aria-label={`View details for ${project.title}`}
        className="group/btn inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-xl text-[#94A3B8] hover:text-[#22D3EE] font-mono text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
      >
        <span>Details</span>
        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1 motion-reduce:transform-none" />
      </button>
    </div>
  );

  const featuredProjects = PROJECTS.slice(0, 3); // AI Resume Reviewer, PitchSlap, Brewly
  const secondaryProjects = PROJECTS.slice(3); // EnglishUp, Story Time, Math Magic, TypeKaro, Aashapura Traders

  return (
    <section
      id="work"
      className="relative py-20 sm:py-28 bg-[#070A14] text-[#F8FAFC] border-b border-white/10 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_80%_20%,rgba(139,92,246,0.12),transparent_50%),radial-gradient(ellipse_at_15%_75%,rgba(6,182,212,0.10),transparent_50%)]"
      />
      <span id="projects" className="sr-only" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
              <TextScramble text="SELECTED WORK / CASE STUDIES" />
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-[#F8FAFC]">
              Selected work.
              <br />
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                Real digital products.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-md leading-[1.7]">
            Live web platforms, AI tools, bilingual learning experiences, an Android app, and commercial client builds.
          </p>
        </div>

        {/* 1–3. Flagship Featured Case Study Cards (non-sticky for clean scroll restoration) */}
        <div className="space-y-8 md:space-y-10">
          {featuredProjects.map((project, idx) => {
            const number = String(idx + 1).padStart(2, '0');
            const isEven = idx % 2 === 1;
            return (
              <article key={project.id} className="group">
                <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#8B5CF6]/40 via-white/10 to-[#06B6D4]/40 shadow-[0_20px_50px_rgba(5,7,13,0.85)]">
                  <SpotlightCard className="p-5 sm:p-8 lg:p-10 bg-[#0B101D]/98">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                      <div
                        className={`lg:col-span-7 ${
                          isEven ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        {renderProjectImage(project, number, 'aspect-[16/10]')}
                      </div>

                      <div
                        className={`lg:col-span-5 space-y-5 ${
                          isEven ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div className="flex items-center gap-3 font-mono text-xs">
                          <span className="text-[#22D3EE] font-semibold">
                            {number} · FEATURED
                          </span>
                          <span className="text-white/20" aria-hidden="true">/</span>
                          <span className="text-[#94A3B8]">{project.category}</span>
                        </div>

                        <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#F8FAFC]">
                          {project.title}
                        </h3>

                        <p className="text-sm sm:text-base text-[#94A3B8] leading-[1.7]">
                          {project.description}
                        </p>

                        <div className="pt-3 border-t border-white/10 space-y-3">
                          {renderTechLine(project.technologies)}
                          {renderActions(project)}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4–8. Asymmetric Editorial Bento Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-7 items-stretch">
          {secondaryProjects.map((project, idx) => {
            const number = String(idx + 4).padStart(2, '0');
            const spanClass =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                  ? 'md:col-span-5'
                  : idx === 4
                    ? 'md:col-span-12 lg:col-span-4'
                    : 'md:col-span-6 lg:col-span-4';

            return (
              <article key={project.id} className={`${spanClass} group flex`}>
                <SpotlightCard className="w-full p-5 sm:p-6 flex flex-col">
                  <div className="flex flex-col justify-between h-full gap-5">
                    {renderProjectImage(
                      project,
                      number,
                      idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    )}

                    <div className="space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2.5 font-mono text-xs">
                          <span className="text-[#22D3EE] font-semibold">{number}</span>
                          <span className="text-white/20" aria-hidden="true">/</span>
                          <span className="text-[#94A3B8] truncate">{project.category}</span>
                        </div>

                        <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#F8FAFC]">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#94A3B8] leading-[1.65]">
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-white/10">
                        {renderTechLine(project.technologies)}
                        {renderActions(project)}
                        {project.downloadNote && (
                          <p className="font-mono text-[11px] text-[#94A3B8]">
                            {project.downloadNote}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
