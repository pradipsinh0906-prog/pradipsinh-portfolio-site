import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES } from '../data/portfolioData';
import { TextScramble } from './motion/TextScramble';

gsap.registerPlugin(ScrollTrigger);

export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 bg-[#070A14] text-[#F8FAFC] border-b border-white/10 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
              <TextScramble text="EXPERIENCE / TIMELINE" />
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl leading-[1.04] tracking-tight text-[#F8FAFC]">
              Professional history.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-md leading-[1.65]">
            Hands-on engineering across full-stack Python &amp; Django web development and production Magento 2 storefronts.
          </p>
        </div>

        {/* Scroll-Drawn Timeline */}
        <div ref={sectionRef} className="relative pl-6 sm:pl-10">
          {/* Background track + Animated Gradient Line Draw */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-white/10 rounded-full"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transformOrigin: 'top center' }}
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-[#8B5CF6] via-[#22D3EE] to-[#F59E0B] motion-reduce:scale-y-100"
          />

          <div className="divide-y divide-white/10">
            {EXPERIENCES.map((exp, idx) => (
              <article
                key={exp.id}
                className="relative py-10 sm:py-12 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Timeline Anchor Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[34px] top-12 first:top-4 w-3.5 h-3.5 rounded-full bg-[#05070D] border-2 border-[#22D3EE] shadow-[0_0_12px_rgba(34,211,238,0.6)]"
                />

                {/* Left Column */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-[#8B5CF6] font-semibold tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-white/20" aria-hidden="true">/</span>
                    <span className="text-[#22D3EE] uppercase tracking-wider tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC] tracking-tight">
                    {exp.company}
                  </h3>

                  <div className="space-y-1">
                    <div className="font-display font-semibold text-base text-[#F8FAFC]/90">
                      {exp.role}
                    </div>
                    <div className="font-mono text-xs text-[#94A3B8]">
                      {exp.location}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-8 space-y-6">
                  <ul className="space-y-3.5">
                    {exp.responsibilities.map((item, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-3.5 text-base text-[#94A3B8] leading-[1.7]"
                      >
                        <span className="font-mono text-xs font-semibold text-[#22D3EE] mt-1.5 shrink-0">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#94A3B8]">
                    {exp.technologies.map((tech, tIdx) => (
                      <React.Fragment key={tech}>
                        <span className="text-[#F8FAFC]/90">{tech}</span>
                        {tIdx < exp.technologies.length - 1 && (
                          <span className="text-white/20" aria-hidden="true">/</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
