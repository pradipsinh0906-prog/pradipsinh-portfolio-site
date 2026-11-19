import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0]?.id ?? '');

  return (
    <section
      id="experience"
      className="surface-light py-20 sm:py-28 scroll-mt-24 sm:scroll-mt-28 border-y border-[#101114]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#101114]/14"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#526BFF] font-semibold block">
              03 · Work Experience
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#101114]">
              Career Timeline &amp; Production Systems
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#101114]/70 max-w-md">
            Hands-on engineering across full-stack Python &amp; Django applications and production Magento 2 storefronts.
          </p>
        </motion.div>

        {/* Interactive Career Timeline */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Sticky Role Index */}
          <div className="lg:col-span-4 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#101114]/55 mb-3">
              Select Role to Highlight
            </div>
            {EXPERIENCES.map((exp, idx) => {
              const isSelected = selectedId === exp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setSelectedId(exp.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#101114] text-[#F2F0E9] border-[#101114] shadow-lg'
                      : 'bg-[#FAF8F3] text-[#101114] border-[#101114]/12 hover:border-[#526BFF]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-wider font-semibold ${
                        isSelected ? 'text-[#C5FF45]' : 'text-[#526BFF]'
                      }`}
                    >
                      0{idx + 1} · {exp.period}
                    </span>
                  </div>
                  <div className="font-display font-bold text-lg">{exp.role}</div>
                  <div
                    className={`text-xs mt-1 ${
                      isSelected ? 'text-[#F2F0E9]/72' : 'text-[#101114]/65'
                    }`}
                  >
                    {exp.company} · {exp.location}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Vertical Timeline Feed */}
          <div className="lg:col-span-8 relative pl-6 sm:pl-10 border-l border-[#101114]/18 space-y-10">
            {EXPERIENCES.map((exp, idx) => {
              const isHighlighted = selectedId === exp.id;
              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  onClick={() => setSelectedId(exp.id)}
                  className={`relative rounded-2xl p-6 sm:p-8 border transition-all cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#FAF8F3] border-[#526BFF] shadow-[0_20px_42px_-24px_rgba(82,107,255,0.38)]'
                      : 'bg-[#FAF8F3]/75 border-[#101114]/12 hover:border-[#101114]/30'
                  }`}
                >
                  {/* Timeline Node Marker */}
                  <span
                    className={`absolute -left-[31px] sm:-left-[47px] top-8 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                      isHighlighted
                        ? 'bg-[#C5FF45] border-[#101114]'
                        : 'bg-[#526BFF] border-[#F2F0E9]'
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#101114]/10">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#526BFF] font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span>{exp.company}</span>
                        </span>
                        <span className="text-[#101114]/25">/</span>
                        <span className="inline-flex items-center gap-1 text-[#101114]/65 font-normal">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                      <h3 className="font-display font-extrabold text-2xl text-[#101114]">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#101114] bg-[#C5FF45] px-3 py-1.5 rounded-full shrink-0">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="mt-5 space-y-2.5">
                    {exp.responsibilities.map((item, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-2.5 text-sm text-[#101114]/82 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#526BFF] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology Strip */}
                  <div className="mt-6 pt-4 border-t border-[#101114]/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-[#101114]/70">
                    <span className="uppercase tracking-wider text-[11px] font-semibold text-[#101114]/45">
                      Stack:
                    </span>
                    {exp.technologies.map((tech, tIdx) => (
                      <React.Fragment key={tech}>
                        <span className="font-medium text-[#101114]">{tech}</span>
                        {tIdx < exp.technologies.length - 1 && (
                          <span className="text-[#101114]/25">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
