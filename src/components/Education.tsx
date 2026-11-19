import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';
import { EDUCATION_LIST, CERTIFICATIONS } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="surface-dark py-20 sm:py-28 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="pb-10 border-b border-[#F2F0E9]/14 space-y-3"
        >
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5FF45] font-semibold">
            06 · Academic &amp; Credentials
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F2F0E9]">
            Education &amp; Technical Certifications
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Academic Vertical Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#526BFF] font-semibold">
              <GraduationCap className="w-4 h-4" />
              <span>University Degrees</span>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l border-[#F2F0E9]/16 space-y-8">
              {EDUCATION_LIST.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative editorial-card-dark rounded-2xl p-6 sm:p-7 space-y-3"
                >
                  <span
                    className={`absolute -left-[31px] sm:-left-[39px] top-7 w-3 h-3 rounded-full border-2 border-[#101114] ${
                      idx === 0 ? 'bg-[#C5FF45]' : 'bg-[#526BFF]'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-[#C5FF45] font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#F2F0E9]/60">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{edu.location}</span>
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F2F0E9]">
                    {edu.degree}
                  </h3>

                  <div className="text-sm font-medium text-[#526BFF]">{edu.institution}</div>

                  {edu.field && (
                    <p className="text-xs sm:text-sm text-[#F2F0E9]/68 pt-1 border-t border-[#F2F0E9]/10">
                      Focus: {edu.field}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Hairline-Divided Credentials Ledger */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C5FF45] font-semibold">
              <Award className="w-4 h-4" />
              <span>Certifications Ledger</span>
            </div>

            <div className="divide-y divide-[#F2F0E9]/14 border-y border-[#F2F0E9]/14">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="py-6 space-y-2.5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#F2F0E9]">
                      {cert.title}
                    </h3>
                    <span className="font-mono text-xs font-bold text-[#C5FF45] shrink-0">
                      {cert.year}
                    </span>
                  </div>

                  <div className="font-mono text-xs text-[#526BFF]">{cert.issuer}</div>

                  {cert.notes && (
                    <p className="text-xs sm:text-sm text-[#F2F0E9]/68 leading-relaxed">
                      {cert.notes}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
