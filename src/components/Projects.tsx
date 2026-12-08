import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  Download,
  Layers,
  Smartphone,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

const FILTER_TABS: ProjectCategory[] = ['All', 'AI', 'Web', 'Android'];

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [allMinHeight, setAllMinHeight] = useState<number | undefined>(undefined);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const lastViewportWidthRef = useRef<number>(
    typeof window !== 'undefined' ? window.innerWidth : 0
  );

  // Measure the "All" state height so switching filters keeps the section height stable and stops page jumping
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const measure = () => {
      if (activeCategory === 'All') {
        const h = el.getBoundingClientRect().height;
        if (h > 0) setAllMinHeight(Math.ceil(h));
      }
    };

    measure();

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    observer?.observe(el);

    const onResize = () => {
      if (window.innerWidth !== lastViewportWidthRef.current) {
        lastViewportWidthRef.current = window.innerWidth;
        if (activeCategory !== 'All') {
          setAllMinHeight(undefined);
        } else {
          measure();
        }
      }
    };
    window.addEventListener('resize', onResize);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [activeCategory]);

  const handleCategoryClick = (tab: ProjectCategory) => {
    if (tab === activeCategory) return;
    setActiveCategory(tab);
    requestAnimationFrame(() => {
      window.dispatchEvent(new CustomEvent('portfolio-layout-change'));
    });
  };

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeCategory === 'All') return true;
    const cat = project.category.toLowerCase();
    if (activeCategory === 'AI') return cat.includes('ai');
    if (activeCategory === 'Web') return cat.includes('web');
    if (activeCategory === 'Android') return cat.includes('android');
    return true;
  });

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="surface-dark py-20 sm:py-28 scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#F2F0E9]/14"
        >
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5FF45] font-semibold">
              04 · Featured Work
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F2F0E9]">
              Selected Projects
            </h2>
          </div>

          {/* Horizontally Scrollable Filter Tabs (44px min height, touch-manipulation, scroll snap) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory py-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryClick(tab)}
                  className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 snap-start cursor-pointer touch-manipulation select-none ${
                    isActive
                      ? 'bg-[#C5FF45] text-[#101114] font-bold border border-[#C5FF45]'
                      : 'bg-[#181A20] text-[#F2F0E9]/78 border border-[#F2F0E9]/14 hover:border-[#F2F0E9]/40 hover:text-[#F2F0E9] font-medium'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Stabilized Filtered Content Wrapper */}
        <div
          style={{ minHeight: allMinHeight ? `${allMinHeight}px` : undefined }}
          className="mt-12 transition-[min-height] duration-300 ease-out"
        >
          <AnimatePresence
            mode="wait"
            initial={false}
            onExitComplete={() => {
              window.dispatchEvent(new CustomEvent('portfolio-layout-change'));
            }}
          >
            <motion.div
              key={activeCategory}
              ref={activeCategory === 'All' ? contentRef : undefined}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="space-y-10 sm:space-y-12"
            >
              {filteredProjects.map((project, index) => {
                const isPrimary = index === 0 && activeCategory === 'All';
                const isImageFlipped = index % 2 === 1;
                const imgFailed = failedImages[project.id];

                return (
                  <article
                    key={project.id}
                    className={`editorial-card-dark rounded-3xl overflow-hidden ${
                      isPrimary
                        ? 'border-[#C5FF45]/40 bg-[#15171C]'
                        : 'bg-[#14161B]'
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                      {/* Large Project Preview Frame */}
                      <div
                        className={`lg:col-span-6 relative bg-[#0B0C0F] min-h-[240px] sm:min-h-[320px] overflow-hidden ${
                          isImageFlipped ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        {project.image && !imgFailed ? (
                          <img
                            src={project.image}
                            alt={`${project.title} — ${project.category} application preview`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(project.id)}
                            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#181A22] to-[#101114] text-center space-y-3">
                            <span className="w-12 h-12 rounded-2xl bg-[#526BFF]/15 border border-[#526BFF]/40 flex items-center justify-center text-[#C5FF45]">
                              {project.downloadUrl ? (
                                <Smartphone className="w-6 h-6" />
                              ) : (
                                <Layers className="w-6 h-6" />
                              )}
                            </span>
                            <div className="font-display font-bold text-xl text-[#F2F0E9]">
                              {project.title}
                            </div>
                            <div className="font-mono text-xs text-[#F2F0E9]/60">
                              {project.technologies.join(' · ')}
                            </div>
                          </div>
                        )}

                        {/* Minimal Top-Left Number Tag (Lightened mobile backdrop without heavy blur) */}
                        <div className="pointer-events-none absolute top-4 left-4 px-3 py-1 rounded-full bg-[#101114]/94 md:bg-[#101114]/88 md:backdrop-blur-sm border border-[#F2F0E9]/16 font-mono text-[11px] font-semibold text-[#C5FF45]">
                          {String(index + 1).padStart(2, '0')} · {project.category}
                        </div>
                      </div>

                      {/* Asymmetric Content Panel */}
                      <div
                        className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
                          isImageFlipped ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono">
                            <span
                              className={
                                isPrimary ? 'text-[#C5FF45] font-semibold' : 'text-[#526BFF] font-semibold'
                              }
                            >
                              {project.badge || 'Featured Project'}
                            </span>
                            <span className="text-[#F2F0E9]/25">/</span>
                            <span className="text-[#F2F0E9]/60">{project.category}</span>
                          </div>

                          <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#F2F0E9]">
                            {project.title}
                          </h3>

                          <p className="text-sm sm:text-base text-[#F2F0E9]/76 leading-relaxed">
                            {project.description}
                          </p>

                          <ul className="space-y-1.5 pt-2 border-t border-[#F2F0E9]/10">
                            {project.features.slice(0, 3).map((feat, fIdx) => (
                              <li
                                key={fIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F2F0E9]/78"
                              >
                                <span className="font-mono text-[#C5FF45] mt-0.5">—</span>
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-5 pt-4 border-t border-[#F2F0E9]/10">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#F2F0E9]/68">
                            {project.technologies.map((tech, tIdx) => (
                              <React.Fragment key={tech}>
                                <span className="text-[#F2F0E9]">{tech}</span>
                                {tIdx < project.technologies.length - 1 && (
                                  <span className="text-[#F2F0E9]/25">·</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[#C5FF45] text-[#101114] font-display font-bold text-xs sm:text-sm hover:bg-[#d5ff78] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
                            >
                              <span>View Details</span>
                              <ArrowUpRight className="w-4 h-4 shrink-0" />
                            </button>

                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[#1C1E26] border border-[#F2F0E9]/15 text-[#F2F0E9] font-medium text-xs sm:text-sm hover:border-[#C5FF45] hover:text-[#C5FF45] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
                              >
                                <Github className="w-4 h-4 shrink-0" />
                                <span>GitHub</span>
                              </a>
                            )}

                            {project.liveDemo && (
                              <a
                                href={project.liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[#526BFF] text-[#F2F0E9] font-semibold text-xs sm:text-sm hover:bg-[#667cff] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
                              >
                                <ExternalLink className="w-4 h-4 shrink-0" />
                                <span>{project.liveLabel || 'Live Demo'}</span>
                              </a>
                            )}

                            {project.downloadUrl && (
                              <a
                                href={project.downloadUrl}
                                download="MathMagic.apk"
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[#526BFF] text-[#F2F0E9] font-semibold text-xs sm:text-sm hover:bg-[#667cff] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
                              >
                                <Download className="w-4 h-4 shrink-0" />
                                <span>Download APK</span>
                              </a>
                            )}
                          </div>

                          {project.downloadNote && (
                            <p className="text-[11px] font-mono text-[#F2F0E9]/55">
                              {project.downloadNote}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Shared Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
