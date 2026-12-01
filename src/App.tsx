import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { AIJourney } from './components/AIJourney';
import { Education } from './components/Education';
import { GitHubShowcase } from './components/GitHubShowcase';
import { Services } from './components/Services';
import { ResumeCTA } from './components/ResumeCTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ParticleIntro } from './components/ParticleIntro';

function canPlayParticleIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.hash && window.location.hash.length > 1) return false;

  try {
    if (window.sessionStorage.getItem('introSeen') === '1') return false;
  } catch {
    // If sessionStorage is blocked (e.g. strict iframe/privacy settings), still allow intro
  }

  try {
    const testCanvas = document.createElement('canvas');
    if (!testCanvas || typeof testCanvas.getContext !== 'function') return false;
    const ctx = testCanvas.getContext('2d', { alpha: true });
    if (!ctx) return false;
    return typeof window.requestAnimationFrame === 'function';
  } catch {
    return false;
  }
}

export function App() {
  const [introPlanned] = useState<boolean>(() => canPlayParticleIntro());
  const [showIntro, setShowIntro] = useState<boolean>(() => introPlanned);
  const [heroReady, setHeroReady] = useState<boolean>(() => !introPlanned);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const mainRef = useRef<HTMLElement | null>(null);

  // Recalculate active section by geometry inside the -40% 0px -55% 0px viewport band
  const syncActiveSectionFromBand = useCallback(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main section[id]')
    );
    if (sections.length === 0) return;

    if (window.scrollY < 40) {
      setActiveSection('hero');
      return;
    }

    const bandCenter = window.innerHeight * 0.425;
    let matchedId: string | null = null;
    let closestDistance = Infinity;

    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= bandCenter && rect.bottom >= bandCenter) {
        matchedId = section.id;
        break;
      }
      const dist = Math.min(
        Math.abs(rect.top - bandCenter),
        Math.abs(rect.bottom - bandCenter)
      );
      if (dist < closestDistance) {
        closestDistance = dist;
        matchedId = section.id;
      }
    }

    if (matchedId) {
      setActiveSection(matchedId);
    }
  }, []);

  useEffect(() => {
    const mainEl = mainRef.current;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main section[id]')
    );

    const handleScrollBtn = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((entry) => entry.isIntersecting);
        if (intersecting.length > 0) {
          // Pick the intersecting section closest to the 42.5% band center
          const bandCenter = window.innerHeight * 0.425;
          let best = intersecting[0];
          let bestDist = Infinity;
          for (const entry of intersecting) {
            const rect = entry.boundingClientRect;
            const centerDist =
              rect.top <= bandCenter && rect.bottom >= bandCenter
                ? 0
                : Math.min(
                    Math.abs(rect.top - bandCenter),
                    Math.abs(rect.bottom - bandCenter)
                  );
            if (centerDist < bestDist) {
              bestDist = centerDist;
              best = entry;
            }
          }
          const targetId = (best.target as HTMLElement).id;
          if (targetId) {
            setActiveSection(targetId);
          }
        }
      },
      {
        rootMargin: '-40% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleLayoutChange = () => {
      // Re-evaluate active section after a filter changes a section's height
      requestAnimationFrame(() => {
        syncActiveSectionFromBand();
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainEl
        ? new ResizeObserver(() => {
            syncActiveSectionFromBand();
          })
        : null;
    if (mainEl && resizeObserver) {
      resizeObserver.observe(mainEl);
    }

    window.addEventListener('scroll', handleScrollBtn, { passive: true });
    window.addEventListener('portfolio-layout-change', handleLayoutChange);
    handleScrollBtn();
    syncActiveSectionFromBand();

    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', handleScrollBtn);
      window.removeEventListener('portfolio-layout-change', handleLayoutChange);
    };
  }, [syncActiveSectionFromBand]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      {showIntro && (
        <ParticleIntro
          onHeroStart={() => setHeroReady(true)}
          onComplete={() => setShowIntro(false)}
        />
      )}

      <div className="min-h-[100svh] bg-[#101114] text-[#F2F0E9] font-sans relative overflow-x-clip">
        <CustomCursor />

        {/* 1. Floating Sticky Navigation Bar */}
        <Navbar activeSection={activeSection} onSelectSection={setActiveSection} />

        <main ref={mainRef} id="main-content" className="relative z-10">
          {/* 2. Dark Hero (#101114) */}
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            introActive={introPlanned}
            heroReady={heroReady}
          />

          {/* 3. Light Editorial About (#F2F0E9) */}
          <About />

          {/* 4. Dark Technical Skills (#101114) */}
          <Skills />

          {/* 5. Light Experience Timeline (#F2F0E9) */}
          <Experience />

          {/* 6. Dark Featured Projects (#101114) */}
          <Projects />

          {/* 7. Light AI & Automation Pipeline (#F2F0E9) */}
          <AIJourney />

          {/* 8. Dark Education & Certifications (#101114) */}
          <Education />

          {/* 9. Light GitHub & Open Source (#F2F0E9) */}
          <GitHubShowcase />

          {/* 10. Dark Services Ledger (#101114) */}
          <Services />

          {/* 11. Light Frame + Acid Lime Resume CTA (#F2F0E9 + #C5FF45) */}
          <ResumeCTA onOpenResume={() => setIsResumeOpen(true)} />

          {/* 12. Dark Contact & Inquiry Dispatch (#101114) */}
          <Contact />
        </main>

        {/* 13. Dark Minimal Editorial Footer (#101114) */}
        <Footer />

        {/* Interactive Resume Preview Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Floating Scroll to Top Button */}
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#101114]/95 md:bg-[#101114]/90 md:backdrop-blur-sm border border-[#F2F0E9]/20 text-[#F2F0E9] hover:border-[#C5FF45] hover:text-[#C5FF45] shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer touch-manipulation"
            aria-label="Scroll to top of page"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
