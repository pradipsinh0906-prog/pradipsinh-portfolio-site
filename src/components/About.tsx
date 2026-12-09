import React, { useState } from 'react';
import { PROFILE_PHOTO } from 'virtual:public-assets';
import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, GITHUB_REPOS } from '../data/portfolioData';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { AnimatedCounter } from './motion/AnimatedCounter';
import { TextScramble } from './motion/TextScramble';

export const About: React.FC = () => {
  const [photoFailed, setPhotoFailed] = useState(false);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#05070D] text-[#F8FAFC] border-b border-white/10 scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_20%_35%,rgba(139,92,246,0.14),transparent_55%),radial-gradient(ellipse_at_85%_70%,rgba(6,182,212,0.12),transparent_55%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
              <TextScramble text="ABOUT / PERSONAL BRAND" />
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-[#F8FAFC]">
              Developer by craft.
              <br />
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                Creator by curiosity.
              </span>
            </h2>
          </div>

          <div className="font-mono text-xs text-[#94A3B8] uppercase tracking-wider">
            {PERSONAL_INFO.location}
          </div>
        </div>

        {/* Animated Bento Grid for About + Real Factual Counters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Tile 1: Profile Portrait / Luminous Monogram Plate */}
          <SpotlightCard className="lg:col-span-5 p-0 overflow-hidden flex flex-col">
            {PROFILE_PHOTO && !photoFailed ? (
              <>
                <div className="flex-1 min-h-[320px] overflow-hidden">
                  <img
                    src={PROFILE_PHOTO}
                    alt={PERSONAL_INFO.name}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-6 py-4 bg-[#0B101D] border-t border-white/10 flex items-center justify-between font-mono text-xs">
                  <span className="text-[#F8FAFC] uppercase tracking-wider">
                    {PERSONAL_INFO.name}
                  </span>
                  <span className="text-[#22D3EE]">{PERSONAL_INFO.location}</span>
                </div>
              </>
            ) : (
              <div className="w-full h-full min-h-[380px] p-7 sm:p-9 flex flex-col justify-between bg-[#0B101D]/90">
                <div className="flex items-center justify-between font-mono text-xs text-[#94A3B8] pb-4 border-b border-white/10">
                  <span>{PERSONAL_INFO.name.toUpperCase()}</span>
                  <span className="text-[#22D3EE] font-semibold">PJ</span>
                </div>

                <div className="my-auto py-8 flex flex-col items-center justify-center text-center space-y-5">
                  <div className="w-36 h-36 rounded-full p-[1.5px] aurora-border-glow">
                    <div className="w-full h-full rounded-full bg-[#05070D] flex items-center justify-center">
                      <span className="font-display font-bold text-4xl sm:text-5xl tracking-tight bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                        PJ
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC]">
                      {PERSONAL_INFO.name}
                    </div>
                    <div className="font-mono text-xs text-[#94A3B8]">
                      Python · Django · AI Applications
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-[#94A3B8]">
                  <span>{PERSONAL_INFO.location}</span>
                  <span className="text-[#F59E0B]">MCA · BCA</span>
                </div>
              </div>
            )}
          </SpotlightCard>

          {/* Tile 2: Story & Narrative */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <ScrollReveal
                text={PERSONAL_INFO.aboutParagraphs[0]}
                className="font-display font-medium text-2xl sm:text-3xl leading-[1.38] text-[#F8FAFC]"
              />

              <p className="text-base sm:text-lg text-[#94A3B8] leading-[1.75]">
                {PERSONAL_INFO.aboutParagraphs[1]}
              </p>

              <p className="text-base sm:text-lg text-[#94A3B8] leading-[1.75]">
                {PERSONAL_INFO.aboutParagraphs[2]}
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                onClick={(e) => scrollTo(e, 'work')}
                className="group/link inline-flex items-center gap-1.5 min-h-[44px] font-display font-bold text-sm text-[#22D3EE] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transform-none" />
              </a>
              <span className="text-white/20" aria-hidden="true">|</span>
              <a
                href="#experience"
                onClick={(e) => scrollTo(e, 'experience')}
                className="group/link inline-flex items-center gap-1.5 min-h-[44px] font-display font-bold text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Experience Timeline</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transform-none" />
              </a>
              <span className="text-white/20" aria-hidden="true">|</span>
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="group/link inline-flex items-center gap-1.5 min-h-[44px] font-display font-bold text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transform-none" />
              </a>
            </div>
          </SpotlightCard>

          {/* Tile 3: Real Factual Animated Counters (Experience + Shipped Projects + Public Repos) */}
          <SpotlightCard className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
              Verified Numbers
            </div>
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div>
                <div className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC]">
                  <AnimatedCounter value={2} suffix="+" />
                </div>
                <div className="font-mono text-[11px] text-[#94A3B8] mt-1">
                  Yrs Exp
                </div>
              </div>

              <div>
                <div className="font-display font-bold text-3xl sm:text-4xl bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                  <AnimatedCounter value={PROJECTS.length} />
                </div>
                <div className="font-mono text-[11px] text-[#94A3B8] mt-1">
                  Projects
                </div>
              </div>

              <div>
                <div className="font-display font-bold text-3xl sm:text-4xl text-[#F59E0B]">
                  <AnimatedCounter value={GITHUB_REPOS.length} />
                </div>
                <div className="font-mono text-[11px] text-[#94A3B8] mt-1">
                  Repos
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Tile 4: Industry Roles */}
          <SpotlightCard className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#8B5CF6]">
              Experience
            </div>
            <div className="font-display font-bold text-lg text-[#F8FAFC]">
              Software Engineer &amp; Django Intern
            </div>
            <div className="text-sm text-[#94A3B8]">
              Kitchen365 (2024–2025) · Infinite Soft Tech (2025–2026)
            </div>
          </SpotlightCard>

          {/* Tile 5: Academic Degrees */}
          <SpotlightCard className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
              Education
            </div>
            <div className="font-display font-bold text-lg text-[#F8FAFC]">
              MCA &amp; BCA
            </div>
            <div className="text-sm text-[#94A3B8]">
              Rudra Goswami College of Computer Application
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
