import React from 'react';
import { EDUCATION_LIST, CERTIFICATIONS } from '../data/portfolioData';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { TextScramble } from './motion/TextScramble';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="relative py-20 sm:py-28 bg-[#070A14] text-[#F8FAFC] border-b border-white/10 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
              <TextScramble text="ACADEMIC FOUNDATION" />
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl leading-[1.04] tracking-tight text-[#F8FAFC]">
              Education &amp; credentials.
            </h2>
          </div>

          <div className="font-mono text-xs text-[#94A3B8] uppercase tracking-wider">
            Ahmedabad, India
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Degrees */}
          <div className="lg:col-span-7 space-y-5">
            <div className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
              University Degrees
            </div>

            <div className="space-y-4">
              {EDUCATION_LIST.map((edu) => (
                <SpotlightCard key={edu.degree} className="p-6 sm:p-7 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold text-[#22D3EE] tabular-nums">{edu.period}</span>
                    <span className="text-[#94A3B8]">{edu.location}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC] tracking-tight">
                    {edu.degree}
                  </h3>

                  <div className="text-sm sm:text-base font-medium text-[#94A3B8]">
                    {edu.institution}
                  </div>

                  {edu.field && (
                    <div className="pt-2.5 border-t border-white/10 font-mono text-xs text-[#94A3B8]">
                      Focus: {edu.field}
                    </div>
                  )}
                </SpotlightCard>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-5 space-y-5">
            <div className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
              Certifications
            </div>

            <SpotlightCard className="divide-y divide-white/10">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="p-6 space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                      {cert.title}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#F59E0B] tabular-nums shrink-0">
                      {cert.year}
                    </span>
                  </div>

                  <div className="font-mono text-xs text-[#94A3B8]">
                    {cert.issuer}
                  </div>

                  {cert.notes && (
                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {cert.notes}
                    </p>
                  )}
                </div>
              ))}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
