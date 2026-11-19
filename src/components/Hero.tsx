import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Mail, FileText, MapPin } from 'lucide-react';
import { PERSONAL_INFO, HERO_STATS } from '../data/portfolioData';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section
      id="hero"
      className="surface-dark relative pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 scroll-mt-24 sm:scroll-mt-28 overflow-x-clip"
    >
      {/* Minimal editorial grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F2F0E9 1px, transparent 1px), linear-gradient(to bottom, #F2F0E9 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 sm:mb-12 border-b border-[#F2F0E9]/12 text-xs font-mono text-[#F2F0E9]/68"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-[#C5FF45] font-semibold tracking-wider uppercase">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[#F2F0E9]/30">/</span>
            <span>{PERSONAL_INFO.title}</span>
          </div>

          <div className="flex items-center gap-2 text-[#F2F0E9]/68">
            <MapPin className="w-3.5 h-3.5 text-[#526BFF]" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
        </motion.div>

        {/* Asymmetrical Split Hero (Mobile stacks Orbital Engine directly under Hero text) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Typography & CTAs */}
          <div className="lg:col-span-7 space-y-7 sm:space-y-9">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#526BFF] font-semibold">
                Backend Systems · Full-Stack Web · Applied AI
              </p>

              <h1 className="font-display font-extrabold text-[2.5rem] sm:text-6xl lg:text-[4.35rem] leading-[0.98] tracking-[-0.03em] text-[#F2F0E9]">
                I Build{' '}
                <span className="text-[#C5FF45] italic font-semibold">Intelligent</span>{' '}
                Digital Experiences.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-base sm:text-lg text-[#F2F0E9]/78 max-w-2xl leading-relaxed"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Primary & Secondary Action Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#C5FF45] text-[#101114] font-display font-bold text-sm hover:bg-[#d5ff78] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
              >
                <span>View My Work</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Pradipsinh_Jadeja_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-full bg-[#526BFF] text-[#F2F0E9] font-semibold text-sm hover:bg-[#667cff] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-full border border-[#F2F0E9]/20 text-[#F2F0E9] font-medium text-sm hover:border-[#C5FF45] hover:text-[#C5FF45] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>Contact Me</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] text-xs font-mono text-[#F2F0E9]/65 hover:text-[#C5FF45] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Preview CV</span>
              </button>
            </motion.div>
          </div>

          {/* Interactive 3D Object — always visible on mobile (<768px centered max-w-[360px]) and desktop */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <Hero3DCanvas />
          </div>
        </div>

        {/* Architectural Vertical-Ruled Stats Strip (Unboxed Editorial Columns) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 sm:mt-20 pt-8 border-t border-[#F2F0E9]/14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0"
        >
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.value}
              className={`${
                idx !== 0 ? 'lg:border-l lg:border-[#F2F0E9]/14 lg:pl-7' : ''
              } lg:pr-6 space-y-1.5`}
            >
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#C5FF45]">
                0{idx + 1} · {stat.highlight}
              </div>
              <div className="font-display font-bold text-lg sm:text-xl text-[#F2F0E9]">
                {stat.value}
              </div>
              <div className="text-xs text-[#F2F0E9]/65 leading-relaxed">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
