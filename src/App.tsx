import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Project } from './types/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Process } from './components/Process';
import { Education } from './components/Education';
import { GitHubShowcase } from './components/GitHubShowcase';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { Preloader } from './components/motion/Preloader';
import { CustomCursor } from './components/motion/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

const NAV_SECTION_IDS = [
  'hero',
  'work',
  'about',
  'expertise',
  'experience',
  'contact',
] as const;

function immediateScrollTo(y: number) {
  if (typeof window === 'undefined') return;
  window.scrollTo({ top: y, left: 0, behavior: 'instant' as ScrollBehavior });
  document.documentElement.scrollTop = y;
  document.body.scrollTop = y;
}

export function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);

  const savedScrollYRef = useRef<number>(0);
  const hasSavedScrollRef = useRef<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);
  const tickerFnRef = useRef<((time: number) => void) | null>(null);

  const isOverlayOpen = Boolean(selectedProject) || isResumeOpen;

  const syncActiveSectionFromScroll = useCallback(() => {
    if (typeof window === 'undefined') return;

    if (window.scrollY < 40) {
      setActiveSection('hero');
      return;
    }

    const docBottom = document.documentElement.scrollHeight;
    if (window.innerHeight + window.scrollY >= docBottom - 60) {
      setActiveSection('contact');
      return;
    }

    const triggerY = window.innerHeight * 0.35;
    let current: string = 'hero';

    for (const id of NAV_SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY) {
        current = id;
      }
    }

    setActiveSection(current);
  }, []);

  const destroyLenis = useCallback(() => {
    if (tickerFnRef.current) {
      gsap.ticker.remove(tickerFnRef.current);
      tickerFnRef.current = null;
    }
    if (lenisRef.current) {
      lenisRef.current.destroy();
      lenisRef.current = null;
    }
  }, []);

  const initLenis = useCallback(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReducedMotion) return;

    destroyLenis();

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    const onLenisScroll = () => {
      ScrollTrigger.update();
      syncActiveSectionFromScroll();
    };

    lenis.on('scroll', onLenisScroll);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    lenisRef.current = lenis;
    tickerFnRef.current = updateLenis;
  }, [destroyLenis, syncActiveSectionFromScroll]);

  // Coordinate Lenis pause/destroy, scroll-to-top on open, and exact scroll restoration + ScrollTrigger.refresh() on close
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (isOverlayOpen) {
      destroyLenis();
      immediateScrollTo(0);
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.documentElement.style.overflow = '';
      document.documentElement.style.position = '';

      if (hasSavedScrollRef.current) {
        const targetY = savedScrollYRef.current;
        hasSavedScrollRef.current = false;
        immediateScrollTo(targetY);
      }

      initLenis();
      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        syncActiveSectionFromScroll();
      });
      return () => {
        window.cancelAnimationFrame(rafId);
        destroyLenis();
      };
    }

    return () => {
      destroyLenis();
    };
  }, [isOverlayOpen, destroyLenis, initLenis, syncActiveSectionFromScroll]);

  // Refresh ScrollTrigger once initial page load and images/fonts settle
  useEffect(() => {
    const handleLoadRefresh = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoadRefresh);
    const rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener('load', handleLoadRefresh);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!isOverlayOpen) {
        syncActiveSectionFromScroll();
      }
    };

    const onResize = () => {
      if (!isOverlayOpen) {
        syncActiveSectionFromScroll();
        ScrollTrigger.refresh();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [isOverlayOpen, syncActiveSectionFromScroll]);

  const handleOpenProject = useCallback(
    (project: Project) => {
      if (!isOverlayOpen) {
        savedScrollYRef.current = window.scrollY || window.pageYOffset || 0;
        hasSavedScrollRef.current = true;
      }
      destroyLenis();
      immediateScrollTo(0);
      setSelectedProject(project);
    },
    [isOverlayOpen, destroyLenis]
  );

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleOpenResume = useCallback(() => {
    if (!isOverlayOpen) {
      savedScrollYRef.current = window.scrollY || window.pageYOffset || 0;
      hasSavedScrollRef.current = true;
    }
    destroyLenis();
    immediateScrollTo(0);
    setIsResumeOpen(true);
  }, [isOverlayOpen, destroyLenis]);

  const handleCloseResume = useCallback(() => {
    setIsResumeOpen(false);
  }, []);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveSection('contact');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[#05070D] text-[#F8FAFC] font-sans relative">
        <Preloader />
        <CustomCursor />

        {/* Subtle non-blocking atmospheric film-grain overlay */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[70] pointer-events-none film-grain-overlay"
        />

        <Navbar activeSection={activeSection} onSelectSection={setActiveSection} />

        <main id="main-content" className="relative z-10 overflow-x-clip">
          <Hero />

          <Projects onSelectProject={handleOpenProject} />

          <About />

          <Expertise />

          <Skills />

          <Experience />

          <Process />

          <Education />

          <GitHubShowcase />

          <Services onOpenResume={handleOpenResume} />

          <Contact />
        </main>

        <Footer />

        {/* Sticky Mobile Floating Hire Me CTA (compact single pill, total sticky height < 15% viewport) */}
        <a
          href="#contact"
          onClick={scrollToContact}
          className="md:hidden fixed bottom-4 right-4 z-30 inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white font-display font-bold text-xs tracking-wide shadow-[0_10px_28px_rgba(139,92,246,0.45)] border border-white/20 touch-manipulation active:scale-[0.97]"
        >
          <span>Hire Me</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </a>

        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProject}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={handleCloseResume}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
