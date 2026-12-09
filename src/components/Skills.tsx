import React from 'react';
import { TECH_STACK_GROUPS, LOGO_LOOP_TOOLS } from '../data/portfolioData';
import { LogoLoop } from './reactbits/LogoLoop';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { TextScramble } from './motion/TextScramble';

const LAYER_CONTEXT: Record<string, string> = {
  Backend: 'APIs, business logic & auth',
  Frontend: 'Responsive UI & client architecture',
  Database: 'Relational schemas & queries',
  'AI & Automation': 'Applied LLMs & grounded workflows',
  Mobile: 'Native Kotlin & Compose apps',
  'Tools & Workflow': 'Version control & delivery',
};

export const Skills: React.FC = () => {
  return (
    <section
      id="stack"
      className="relative py-20 sm:py-28 bg-[#05070D] text-[#F8FAFC] border-b border-white/10 scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_70%_50%,rgba(6,182,212,0.10),transparent_55%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
              <TextScramble text="TECHNOLOGY STACK" />
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl leading-[1.04] tracking-tight text-[#F8FAFC]">
              Tools &amp; systems built for production.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-md leading-[1.65]">
            Core languages, frameworks, relational databases, applied AI runtimes, and mobile toolkits organized cleanly by architectural layer.
          </p>
        </div>

        {/* Varied Bento Grid: First 2 wide spotlight rows + 4 varied discipline panels */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {TECH_STACK_GROUPS.map((group, idx) => {
            const spanClass =
              idx === 0 || idx === 3
                ? 'md:col-span-7'
                : idx === 1 || idx === 2
                  ? 'md:col-span-5'
                  : 'md:col-span-6';

            return (
              <SpotlightCard
                key={group.category}
                className={`${spanClass} p-6 sm:p-7 flex flex-col justify-between gap-5`}
              >
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <div className="font-mono text-[11px] text-[#22D3EE] tabular-nums mb-1">
                      0{idx + 1} · {LAYER_CONTEXT[group.category] ?? 'Core Layer'}
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC] tracking-tight">
                      {group.category}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-[#F8FAFC]">
                  {group.items.map((tech, tIdx) => (
                    <React.Fragment key={tech}>
                      <span className="text-[#F8FAFC]">{tech}</span>
                      {tIdx < group.items.length - 1 && (
                        <span className="text-white/25" aria-hidden="true">/</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Infinite Technology Marquee */}
        <div className="pt-4 space-y-4">
          <div className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
            Core Runtimes &amp; Frameworks
          </div>
          <LogoLoop items={LOGO_LOOP_TOOLS} />
        </div>
      </div>
    </section>
  );
};
