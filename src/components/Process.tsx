import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { TextScramble } from './motion/TextScramble';

export const Process: React.FC = () => {
  return (
    <section
      id="process"
      className="relative py-20 sm:py-28 bg-[#05070D] text-[#F8FAFC] border-b border-white/10 scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,92,246,0.12),transparent_55%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
              <TextScramble text="HOW I WORK / PROCESS" />
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-[#F8FAFC]">
              Good work starts with
              <br />
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                a clear process.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-md leading-[1.65]">
            A structured four-stage workflow — Discuss, Design, Build, Launch — built for transparent scoping and dependable delivery.
          </p>
        </div>

        {/* Four-Step Animated Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="flex"
            >
              <SpotlightCard className="w-full p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <span className="font-mono text-2xl font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent tabular-nums">
                      {step.number}
                    </span>
                    <span className="font-mono text-[11px] text-[#F59E0B] tabular-nums">
                      {step.number} / 04
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl tracking-tight text-[#F8FAFC]">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#F8FAFC]/90 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 text-xs text-[#94A3B8] leading-relaxed">
                  {step.detail}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
