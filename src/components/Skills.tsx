import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Terminal,
  Code,
  FileCode,
  Binary,
  Cpu,
  Server,
  ShoppingBag,
  Network,
  Layout,
  Palette,
  Columns,
  Sparkles,
  Database,
  HardDrive,
  FolderGit2,
  GitBranch,
  Github,
  FolderTree,
  CheckSquare,
  Brain,
  MessageSquareCode,
  Search,
  ShieldCheck,
  Bot,
  Workflow,
} from 'lucide-react';
import { SKILLS } from '../data/portfolioData';
import { SkillCategory } from '../types/portfolio';

type UIFilterCategory =
  | 'All'
  | 'Programming Languages'
  | 'Backend Development'
  | 'Frontend Development'
  | 'Databases'
  | 'Tools & Workflow'
  | 'AI & Automation';

const FILTER_OPTIONS: { label: UIFilterCategory; dataCategory: 'All' | SkillCategory }[] = [
  { label: 'All', dataCategory: 'All' },
  { label: 'Programming Languages', dataCategory: 'Programming Languages' },
  { label: 'Backend Development', dataCategory: 'Backend Development' },
  { label: 'Frontend Development', dataCategory: 'Frontend Development' },
  { label: 'Databases', dataCategory: 'Database' },
  { label: 'Tools & Workflow', dataCategory: 'Tools & Workflow' },
  { label: 'AI & Automation', dataCategory: 'AI & Automation' },
];

const iconLookup: Record<string, React.ReactNode> = {
  Terminal: <Terminal className="w-4 h-4" />,
  Code: <Code className="w-4 h-4" />,
  FileCode: <FileCode className="w-4 h-4" />,
  Binary: <Binary className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  Server: <Server className="w-4 h-4" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4" />,
  Network: <Network className="w-4 h-4" />,
  Layout: <Layout className="w-4 h-4" />,
  Palette: <Palette className="w-4 h-4" />,
  Columns: <Columns className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  HardDrive: <HardDrive className="w-4 h-4" />,
  FolderGit2: <FolderGit2 className="w-4 h-4" />,
  GitBranch: <GitBranch className="w-4 h-4" />,
  Github: <Github className="w-4 h-4" />,
  FolderTree: <FolderTree className="w-4 h-4" />,
  CheckSquare: <CheckSquare className="w-4 h-4" />,
  Brain: <Brain className="w-4 h-4" />,
  MessageSquareCode: <MessageSquareCode className="w-4 h-4" />,
  Search: <Search className="w-4 h-4" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  Bot: <Bot className="w-4 h-4" />,
  Workflow: <Workflow className="w-4 h-4" />,
};

export const Skills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<UIFilterCategory>('All');
  const [allMinHeight, setAllMinHeight] = useState<number | undefined>(undefined);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const lastViewportWidthRef = useRef<number>(
    typeof window !== 'undefined' ? window.innerWidth : 0
  );

  // Preserve "All" content height so filtering never shrinks the section or shifts content below
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const measure = () => {
      if (activeFilter === 'All') {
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
        if (activeFilter !== 'All') {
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
  }, [activeFilter]);

  const handleFilterClick = (label: UIFilterCategory) => {
    if (label === activeFilter) return;
    setActiveFilter(label);
    requestAnimationFrame(() => {
      window.dispatchEvent(new CustomEvent('portfolio-layout-change'));
    });
  };

  const activeGroups = FILTER_OPTIONS.filter(
    (opt) => opt.dataCategory !== 'All' && (activeFilter === 'All' || activeFilter === opt.label)
  );

  return (
    <section
      id="skills"
      className="surface-dark py-20 sm:py-28 scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 md:pb-10 border-b border-[#F2F0E9]/14"
        >
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5FF45] font-semibold">
              02 · Technical Skills
            </div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-[#F2F0E9]">
              Engineering Stack &amp; Core Tools
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#F2F0E9]/68 max-w-md">
            Structured across backend frameworks, relational database engines, version control tooling, and applied LLM orchestration.
          </p>
        </motion.div>

        {/* Horizontally Scrollable Mobile Filter Chips Row (Exact w-max edge-to-edge pattern) */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="-mx-5 sm:mx-0 mt-7 mb-7 overflow-x-auto px-5 sm:px-0 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max gap-2">
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeFilter === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterClick(opt.label)}
                  className={`whitespace-nowrap rounded-full border px-4 min-h-[44px] text-sm transition-colors duration-200 touch-manipulation cursor-pointer select-none ${
                    isSelected
                      ? 'bg-[#C5FF45] text-[#101114] border-[#C5FF45] font-semibold'
                      : 'bg-[#181A20] border-[#F2F0E9]/15 text-[#F2F0E9]/80 hover:border-[#F2F0E9]/40 hover:text-[#F2F0E9]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stabilized Filtered Content Wrapper (Min-height equals "All" state, AnimatePresence mode="wait" prevents overlap) */}
        <div
          style={{ minHeight: allMinHeight ? `${allMinHeight}px` : undefined }}
          className="transition-[min-height] duration-300 ease-out"
        >
          <AnimatePresence
            mode="wait"
            initial={false}
            onExitComplete={() => {
              window.dispatchEvent(new CustomEvent('portfolio-layout-change'));
            }}
          >
            <motion.div
              key={activeFilter}
              ref={activeFilter === 'All' ? contentRef : undefined}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="divide-y divide-[#F2F0E9]/12 border-t border-b border-[#F2F0E9]/12"
            >
              {activeGroups.map((group, idx) => {
                const items = SKILLS.filter((s) => s.category === group.dataCategory);
                return (
                  <div
                    key={group.label}
                    className="py-6 md:py-8 flex flex-col md:grid md:grid-cols-12 gap-4 md:gap-8 items-start"
                  >
                    {/* Domain Name on Top on Mobile (<768px), Left Column on Desktop (>=768px) */}
                    <div className="w-full md:col-span-4 space-y-1">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#526BFF]">
                        0{idx + 1} · Domain
                      </span>
                      <h3 className="font-display font-bold text-xl md:text-2xl text-[#F2F0E9]">
                        {group.label}
                      </h3>
                    </div>

                    {/* Skill Chips Full Width Wrapping Below Domain Name */}
                    <div className="w-full md:col-span-8 flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <div
                          key={`${skill.category}-${skill.name}`}
                          className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#16181D] border border-[#F2F0E9]/12 hover:border-[#C5FF45]/60 hover:bg-[#1B1E25] transition-colors"
                        >
                          <span className="text-[#526BFF] group-hover:text-[#C5FF45] transition-colors shrink-0">
                            {iconLookup[skill.iconName] || <Terminal className="w-4 h-4" />}
                          </span>
                          <span className="text-sm font-medium text-[#F2F0E9] whitespace-nowrap">
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
