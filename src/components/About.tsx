import React from 'react';
import { motion } from 'motion/react';
import { Server, Layout, Database, Cpu, MapPin, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, QUICK_PROFILE_CARDS } from '../data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  Server: <Server className="w-4 h-4" />,
  Layout: <Layout className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
};

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="surface-light py-20 sm:py-28 scroll-mt-24 sm:scroll-mt-28 border-y border-[#101114]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Masthead Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#101114]/14"
        >
          <div className="lg:col-span-4 space-y-2">
            <span className="font-display font-extrabold text-5xl sm:text-6xl leading-none text-[#526BFF] block">
              01
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#101114]/65 font-semibold block">
              About Me · Monograph
            </span>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-[#101114]">
              Engineering clean backend foundations paired with practical AI workflows.
            </h2>
          </div>
        </motion.div>

        {/* Asymmetrical Editorial Narrative + Ruled Expertise Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-12 sm:pt-16">
          {/* Left Column: Pull-Quote & Location Context */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-8"
          >
            <blockquote className="text-xl sm:text-2xl font-display font-semibold leading-snug text-[#101114]">
              &ldquo;{PERSONAL_INFO.aboutFocusNote}&rdquo;
            </blockquote>

            <div className="pt-6 border-t border-[#101114]/14 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-[#101114]/70">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#526BFF]" />
                  <span>{PERSONAL_INFO.location}</span>
                </span>
                <span className="text-[#101114] font-semibold">MCA · BCA</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#experience"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#101114] hover:text-[#526BFF] transition-colors"
                >
                  <span>Explore Experience</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <span className="text-[#101114]/25">·</span>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#526BFF] hover:text-[#101114] transition-colors"
                >
                  <span>View Selected Work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Bio + Hairline-Ruled Core Pillars (No Generic Card Grid) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-7 space-y-10"
          >
            <div className="space-y-4 text-base sm:text-lg text-[#101114]/82 leading-relaxed">
              <p>{PERSONAL_INFO.aboutDescription}</p>
              <p className="text-[#101114]/72 text-sm sm:text-base">{PERSONAL_INFO.bioSummary}</p>
            </div>

            {/* Horizontal-Ruled Expertise List */}
            <div className="divide-y divide-[#101114]/14 border-y border-[#101114]/14">
              {QUICK_PROFILE_CARDS.map((item, idx) => (
                <div
                  key={item.title}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-start group"
                >
                  <div className="sm:col-span-5 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#101114] text-[#C5FF45] flex items-center justify-center shrink-0">
                      {iconMap[item.iconName] || <Server className="w-4 h-4" />}
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#526BFF] font-semibold">
                        0{idx + 1} · {item.subtitle}
                      </div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#101114]">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="sm:col-span-7 text-sm text-[#101114]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
