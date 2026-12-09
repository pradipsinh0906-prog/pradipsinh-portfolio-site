import React, { Suspense, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Download, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { MagneticWrap } from './motion/MagneticButton';

const AuroraHeroCanvas = React.lazy(() =>
  import('./motion/AuroraHeroCanvas').then((m) => ({ default: m.AuroraHeroCanvas }))
);

const CYCLING_WORDS = ['Websites', 'AI Apps', 'Android Apps', 'Products'] as const;

const FLOATING_SHOWCASE = [
  {
    id: 'resumeai',
    tab: '01 · ResumeAI',
    category: 'Python / FastAPI / Groq',
    endpoint: 'POST /api/analyze-resume',
  },
  {
    id: 'brewly',
    tab: '02 · Brewly',
    category: 'Gemini API / Google Places',
    endpoint: 'GET /api/places/recommend',
  },
  {
    id: 'englishup',
    tab: '03 · EnglishUp',
    category: 'React / TypeScript / LLM',
    endpoint: 'POST /api/tutor/session',
  },
  {
    id: 'aashapura-traders',
    tab: '04 · Aashapura',
    category: 'Commercial Web Build',
    endpoint: 'https://aashapura-traders.pages.dev',
  },
];

export const Hero: React.FC = () => {
  const [wordIdx, setWordIdx] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [reducedMotion] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, { stiffness: 180, damping: 24 });
  const springTiltY = useSpring(tiltY, { stiffness: 180, damping: 24 });

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % CYCLING_WORDS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const slot = FLOATING_SHOWCASE[activeIdx];
  const project = PROJECTS.find((p) => p.id === slot.id) ?? PROJECTS[0];
  const secondaryIdx = (activeIdx + 1) % FLOATING_SHOWCASE.length;
  const secondaryProject =
    PROJECTS.find((p) => p.id === FLOATING_SHOWCASE[secondaryIdx].id) ?? PROJECTS[1];

  const handleParallax = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-ny * 8);
    tiltY.set(nx * 10);
  };

  const resetParallax = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const leadWords = ['I', 'build', 'high-impact'];
  const tailWords = ['that', 'move', 'businesses', 'forward.'];

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] bg-[#05070D] text-[#F8FAFC] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-24 flex items-center overflow-hidden border-b border-white/10"
    >
      {/* Ambient CSS Aurora Fallback + Lazy-Loaded Three.js WebGL Particle/Shader Field */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_25%_30%,rgba(139,92,246,0.20),transparent_55%),radial-gradient(ellipse_at_75%_65%,rgba(6,182,212,0.18),transparent_55%)]"
      />
      <Suspense fallback={null}>
        <AuroraHeroCanvas />
      </Suspense>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column: Kinetic Headline + Status Badge + Magnetic CTAs */}
          <div className="lg:col-span-7 space-y-7">
            {/* Available for freelance pulsing badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B101D]/90 border border-[#22D3EE]/30 text-xs font-mono text-[#F8FAFC]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping motion-reduce:hidden absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22D3EE]" />
              </span>
              <span>Available for freelance</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span className="text-[#F59E0B]">{PERSONAL_INFO.location}</span>
            </div>

            {/* Word-by-word kinetic headline + smooth cycling word */}
            <h1 className="font-display font-bold text-[clamp(2.35rem,5.2vw,4.65rem)] leading-[1.06] tracking-[-0.03em] text-[#F8FAFC]">
              <span className="block">
                {leadWords.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block mr-[0.26em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>

              <span className="block my-1">
                <span className="inline-flex items-center min-h-[1.15em] align-bottom">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={CYCLING_WORDS[wordIdx]}
                      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -14 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] to-[#F59E0B] bg-clip-text text-transparent"
                    >
                      {CYCLING_WORDS[wordIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>

              <span className="block">
                {tailWords.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.22 + idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block mr-[0.26em] last:mr-0"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-[1.7] max-w-[54ch]">
              {PERSONAL_INFO.heroSupportingText}
            </p>

            {/* Magnetic CTA Buttons + Resume Download */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticWrap>
                <a
                  href="#contact"
                  onClick={(e) => scrollTo(e, 'contact')}
                  className="group/hire inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white hover:brightness-110 shadow-[0_0_28px_rgba(139,92,246,0.35)] font-display font-bold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 touch-manipulation active:scale-[0.98]"
                >
                  <span>Hire Me</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/hire:translate-x-0.5 group-hover/hire:-translate-y-0.5 motion-reduce:transform-none" />
                </a>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href="#work"
                  onClick={(e) => scrollTo(e, 'work')}
                  className="group/work inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#0B101D]/90 border border-white/15 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-bold text-xs sm:text-sm tracking-wide transition-colors whitespace-nowrap shrink-0 touch-manipulation active:scale-[0.98]"
                >
                  <span>View My Work</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/work:translate-x-0.5 group-hover/work:translate-y-0.5 motion-reduce:transform-none" />
                </a>
              </MagneticWrap>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Pradipsinh_Jadeja_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl text-[#94A3B8] hover:text-[#22D3EE] font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 touch-manipulation"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right Column: Floating Parallax Project Preview Cards */}
          <div
            ref={stageRef}
            onPointerMove={handleParallax}
            onPointerLeave={resetParallax}
            className="lg:col-span-5 [perspective:1100px]"
          >
            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : { rotateX: springTiltX, rotateY: springTiltY }
              }
              className="relative rounded-2xl p-[1px] aurora-border-glow shadow-[0_24px_64px_rgba(6,182,212,0.16)]"
            >
              <div className="rounded-2xl bg-[#0B101D]/95 p-4 sm:p-5 space-y-4">
                {/* Top Meta Bar */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-2 text-[#F8FAFC] truncate">
                    <Sparkles className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                    <span>LIVE PRODUCT PREVIEW</span>
                  </span>
                  <span className="text-[#22D3EE] tabular-nums shrink-0">
                    0{activeIdx + 1} / 04
                  </span>
                </div>

                {/* Primary Floating Preview Card */}
                <div
                  key={project.id}
                  className="animate-[studio-fade-in_240ms_ease-out] motion-reduce:animate-none space-y-3"
                >
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#05070D] border border-white/10">
                    {project.image && !imgFailed[project.id] ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgFailed((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6">
                        <span className="font-display font-bold text-xl text-[#22D3EE]">
                          {project.title}
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#05070D] via-[#05070D]/90 to-transparent flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] text-[#22D3EE] uppercase tracking-wider truncate">
                          {slot.category}
                        </div>
                        <div className="font-display font-bold text-sm sm:text-base text-[#F8FAFC] truncate">
                          {project.title}
                        </div>
                      </div>
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[38px] rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white font-mono text-[11px] font-semibold transition-all hover:brightness-110 shrink-0 touch-manipulation"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="w-3 h-3 shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Secondary Floating Mini-Card (Next in Stack) + Endpoint */}
                  <div className="grid grid-cols-12 gap-2.5 items-stretch">
                    <div className="col-span-7 rounded-xl bg-[#11182B]/95 border border-white/10 p-3 font-mono flex flex-col justify-center gap-1 min-w-0">
                      <span className="text-[10px] text-[#F59E0B] uppercase tracking-wider">
                        Endpoint / Host
                      </span>
                      <span className="text-[11px] text-[#22D3EE] truncate">
                        {slot.endpoint}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveIdx(secondaryIdx)}
                      className="col-span-5 rounded-xl bg-[#11182B]/95 border border-white/10 hover:border-[#8B5CF6] p-2.5 flex items-center gap-2.5 text-left transition-colors cursor-pointer touch-manipulation min-w-0"
                    >
                      {secondaryProject.image && (
                        <img
                          src={secondaryProject.image}
                          alt=""
                          aria-hidden="true"
                          className="w-10 h-10 rounded-md object-cover object-top shrink-0 border border-white/10"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="font-mono text-[9px] text-[#94A3B8] uppercase">
                          Next
                        </div>
                        <div className="font-display font-semibold text-[11px] text-[#F8FAFC] truncate">
                          {secondaryProject.title}
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="Featured projects preview switcher"
                  className="grid grid-cols-2 gap-2"
                >
                  {FLOATING_SHOWCASE.map((item, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveIdx(idx)}
                        className={`px-3 py-2.5 min-h-[44px] rounded-xl border font-mono text-[11px] text-left truncate transition-all cursor-pointer touch-manipulation ${
                          active
                            ? 'bg-gradient-to-r from-[#8B5CF6]/25 to-[#06B6D4]/25 border-[#22D3EE]/60 text-[#F8FAFC] font-semibold'
                            : 'bg-[#05070D]/70 border-white/10 text-[#94A3B8] hover:border-white/25 hover:text-[#F8FAFC]'
                        }`}
                      >
                        {item.tab}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
