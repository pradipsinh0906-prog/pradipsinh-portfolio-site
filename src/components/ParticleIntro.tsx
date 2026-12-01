import React, { useEffect, useRef, useState } from 'react';

interface ParticleIntroProps {
  onHeroStart: () => void;
  onComplete: () => void;
}

interface Particle {
  orbitIndex: 0 | 1;
  startAngle: number;
  orbitSpeed: number;
  swirlAmount: number;
  startDelay: number;
  tx: number;
  ty: number;
  size: number;
  color: string;
  jitterPhaseX: number;
  jitterPhaseY: number;
  burstSpeed: number;
  burstAngleOffset: number;
}

const FULL_NAME = 'Pradipsinh Jadeja';
const SUBTITLE = 'Python · Django · AI';
const SCRAMBLE_POOL = Array.from('01<>/{}=+*#અઆઇઉએકખગચજતદનપમ');

const TOTAL_DURATION_MS = 3200;
const SETTLE_END_MS = 1500;
const DECODE_START_MS = 1350;
const DECODE_END_MS = 2080;
const SUBTITLE_FADE_START_MS = 1950;
const SUBTITLE_FADE_END_MS = 2250;
const BURST_START_MS = 2300;
const IRIS_START_MS = 2150;
const IRIS_DURATION_MS = 950;
const HERO_START_MS = 2800;

const REDUCED_HOLD_MS = 900;
const REDUCED_FADE_MS = 400;
const REDUCED_TOTAL_MS = REDUCED_HOLD_MS + REDUCED_FADE_MS;
const HARD_FAILSAFE_MS = 4000;

const MAX_PARTICLES = 700;
const TARGET_PARTICLES = 600;

const PARTICLE_COLORS = [
  '#C5FF45',
  '#C5FF45',
  '#C5FF45',
  '#C5FF45',
  '#F2F0E9',
  '#657F2A',
];

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function samplePJTargets(
  centerX: number,
  centerY: number,
  viewportWidth: number
): { x: number; y: number }[] {
  const offscreen = document.createElement('canvas');
  const ow = 320;
  const oh = 180;
  offscreen.width = ow;
  offscreen.height = oh;

  const octx = offscreen.getContext('2d');
  if (!octx) {
    throw new Error('2D context unavailable for offscreen PJ sampling');
  }

  octx.clearRect(0, 0, ow, oh);
  octx.fillStyle = '#FFFFFF';
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.font =
    '800 128px "Bricolage Grotesque", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  octx.fillText('PJ', ow / 2, oh / 2 + 4);

  const imgData = octx.getImageData(0, 0, ow, oh).data;
  const step = viewportWidth < 480 ? 4 : 3;
  const rawPoints: { x: number; y: number }[] = [];

  for (let y = 0; y < oh; y += step) {
    for (let x = 0; x < ow; x += step) {
      const alpha = imgData[(y * ow + x) * 4 + 3];
      if (alpha > 128) {
        rawPoints.push({
          x: centerX + (x - ow / 2),
          y: centerY + (y - oh / 2),
        });
      }
    }
  }

  if (rawPoints.length === 0) {
    return [];
  }

  const sampled: { x: number; y: number }[] = [];
  if (rawPoints.length > TARGET_PARTICLES) {
    const stride = rawPoints.length / TARGET_PARTICLES;
    for (let i = 0; i < TARGET_PARTICLES; i++) {
      const idx = Math.min(rawPoints.length - 1, Math.floor(i * stride));
      sampled.push(rawPoints[idx]);
    }
  } else {
    sampled.push(...rawPoints);
    let i = 0;
    while (sampled.length < TARGET_PARTICLES && sampled.length < MAX_PARTICLES) {
      const src = rawPoints[i % rawPoints.length];
      sampled.push({
        x: src.x + (Math.random() - 0.5) * 1.4,
        y: src.y + (Math.random() - 0.5) * 1.4,
      });
      i++;
    }
  }

  return sampled.slice(0, MAX_PARTICLES);
}

function buildParticles(
  targets: { x: number; y: number }[]
): Particle[] {
  return targets.map((pt, idx) => {
    const orbitIndex: 0 | 1 = idx % 2 === 0 ? 0 : 1;
    return {
      orbitIndex,
      startAngle: Math.random() * Math.PI * 2,
      orbitSpeed: (orbitIndex === 0 ? 1 : -1) * (0.0012 + Math.random() * 0.0008),
      swirlAmount: (orbitIndex === 0 ? 1 : -1) * (1.2 + Math.random() * 1.1),
      startDelay: Math.random() * 350,
      tx: pt.x,
      ty: pt.y,
      size: 1 + Math.random() * 1.5,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      jitterPhaseX: Math.random() * Math.PI * 2,
      jitterPhaseY: Math.random() * Math.PI * 2,
      burstSpeed: 220 + Math.random() * 340,
      burstAngleOffset: (Math.random() - 0.5) * 0.35,
    };
  });
}

function getOrbitPoint(
  orbitIndex: 0 | 1,
  angle: number,
  cx: number,
  cy: number,
  rx0: number,
  ry0: number,
  rx1: number,
  ry1: number
): { x: number; y: number } {
  const rx = orbitIndex === 0 ? rx0 : rx1;
  const ry = orbitIndex === 0 ? ry0 : ry1;
  const tilt = orbitIndex === 0 ? -0.26 : 0.32;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  const lx = Math.cos(angle) * rx;
  const ly = Math.sin(angle) * ry;
  return {
    x: cx + lx * cosT - ly * sinT,
    y: cy + lx * sinT + ly * cosT,
  };
}

function pickScrambledChar(bucket: number, charIdx: number): string {
  const seed = (bucket * 31 + charIdx * 17 + 7) % SCRAMBLE_POOL.length;
  return SCRAMBLE_POOL[seed >= 0 ? seed : 0];
}

export const ParticleIntro: React.FC<ParticleIntroProps> = ({
  onHeroStart,
  onComplete,
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textWrapRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLDivElement | null>(null);

  const onHeroStartRef = useRef(onHeroStart);
  const onCompleteRef = useRef(onComplete);
  onHeroStartRef.current = onHeroStart;
  onCompleteRef.current = onComplete;

  const initialReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [decodedChars, setDecodedChars] = useState<string[]>(() =>
    initialReduced
      ? Array.from(FULL_NAME).map((c) => (c === ' ' ? '\u00A0' : c))
      : Array.from(FULL_NAME).map(() => '')
  );
  const [textCenterY, setTextCenterY] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.max(115, window.innerHeight * 0.42) + 86 : 380
  );
  const [isDone, setIsDone] = useState<boolean>(false);

  const finishedRef = useRef<boolean>(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (overlayRef.current) {
      overlayRef.current.style.pointerEvents = 'none';
    }
    document.body.style.overflow = '';
    onHeroStartRef.current();
    setIsDone(true);
    onCompleteRef.current();
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      finishIntro();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      finishIntro();
      return;
    }

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d', { alpha: true });
    } catch {
      ctx = null;
    }

    if (!ctx || typeof window.requestAnimationFrame !== 'function') {
      finishIntro();
      return;
    }

    try {
      window.sessionStorage.setItem('introSeen', '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width =
      overlayRef.current?.clientWidth ||
      window.innerWidth ||
      document.documentElement.clientWidth ||
      360;
    let height =
      overlayRef.current?.clientHeight ||
      window.innerHeight ||
      document.documentElement.clientHeight ||
      640;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cx = width / 2;
    let cy = Math.max(115, height * 0.42);
    let rx0 = Math.min(width * 0.42, 270);
    let ry0 = rx0 * 0.34;
    let rx1 = Math.min(width * 0.34, 215);
    let ry1 = rx1 * 0.36;

    let particles: Particle[] = [];

    const layoutAndSample = () => {
      width =
        overlayRef.current?.clientWidth ||
        window.innerWidth ||
        document.documentElement.clientWidth;
      height =
        overlayRef.current?.clientHeight ||
        window.innerHeight ||
        document.documentElement.clientHeight;
      if (width <= 0 || height <= 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cx = width / 2;
      cy = Math.max(115, height * 0.42);
      rx0 = Math.min(width * 0.42, 270);
      ry0 = rx0 * 0.34;
      rx1 = Math.min(width * 0.34, 215);
      ry1 = rx1 * 0.36;

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      setTextCenterY(cy + 86);

      const targets = samplePJTargets(cx, cy, width);
      if (targets.length === 0) {
        throw new Error('PJ sampling produced no target points');
      }

      if (particles.length === 0) {
        particles = buildParticles(targets);
      } else {
        // Re-map existing particles cleanly on resize/orientation change
        for (let i = 0; i < particles.length; i++) {
          const t = targets[i % targets.length];
          particles[i].tx = t.x;
          particles[i].ty = t.y;
        }
      }
    };

    try {
      layoutAndSample();
    } catch {
      document.body.style.overflow = prevBodyOverflow;
      finishIntro();
      return;
    }

    if (textWrapRef.current) {
      textWrapRef.current.style.opacity = reducedMotion ? '1' : '0';
    }
    if (subtitleRef.current) {
      subtitleRef.current.style.opacity = reducedMotion ? '1' : '0';
    }

    let elapsedMs = 0;
    let lastTickMs: number | null = performance.now();
    let heroTriggered = false;
    let lastDecodeKey = '';
    let hasStartedMotion = false;
    let rafId = 0;

    const handleResize = () => {
      if (finishedRef.current) return;
      // Recompute target points before/during early intro on resize or orientation change
      if (!hasStartedMotion || elapsedMs < 400) {
        try {
          layoutAndSample();
        } catch {
          finishIntro();
        }
      } else {
        try {
          layoutAndSample();
        } catch {
          // Ignore resize sampling error mid-flight
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        lastTickMs = performance.now();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Hard 4s failsafe so the overlay can never block the site
    const failsafeId = window.setTimeout(() => {
      finishIntro();
    }, HARD_FAILSAFE_MS);

    const drawParticlesStatic = () => {
      if (!ctx) return;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#101114';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = p.color;
        ctx.fillRect(p.tx - p.size * 0.5, p.ty - p.size * 0.5, p.size, p.size);
      }
    };

    const renderFrame = (now: number) => {
      if (finishedRef.current || !ctx) return;

      if (particles.length === 0) {
        try {
          layoutAndSample();
        } catch {
          finishIntro();
          return;
        }
        if (particles.length === 0) {
          rafId = window.requestAnimationFrame(renderFrame);
          return;
        }
      }

      const isVisible =
        typeof document === 'undefined' || document.visibilityState === 'visible';
      if (isVisible && lastTickMs !== null) {
        elapsedMs += Math.min(Math.max(0, now - lastTickMs), 64);
      }
      lastTickMs = now;

      if (elapsedMs > 20) {
        hasStartedMotion = true;
      }

      if (reducedMotion) {
        drawParticlesStatic();
        if (overlayRef.current) {
          if (elapsedMs < REDUCED_HOLD_MS) {
            overlayRef.current.style.opacity = '1';
          } else {
            const fadeT = clamp((elapsedMs - REDUCED_HOLD_MS) / REDUCED_FADE_MS, 0, 1);
            overlayRef.current.style.opacity = String(1 - fadeT);
          }
        }
        if (elapsedMs >= REDUCED_TOTAL_MS) {
          finishIntro();
          return;
        }
        rafId = window.requestAnimationFrame(renderFrame);
        return;
      }

      // Trigger Hero headline typing & orbital engine at ~2.8s
      if (!heroTriggered && elapsedMs >= HERO_START_MS) {
        heroTriggered = true;
        onHeroStartRef.current();
      }

      // 1. Clear & paint dark backdrop
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#101114';
      ctx.fillRect(0, 0, width, height);

      // 2. Iris circular hole from 2.15s over 0.95s using destination-out
      if (elapsedMs >= IRIS_START_MS) {
        const irisT = clamp((elapsedMs - IRIS_START_MS) / IRIS_DURATION_MS, 0, 1);
        const irisEase = easeInOutQuad(irisT);
        const maxRadius = Math.hypot(width * 0.5, height * 0.5) + 32;
        const irisRadius = irisEase * maxRadius;

        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, irisRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.globalCompositeOperation = 'source-over';

      // 3. Two faint orbit ellipses that fade out during Phase 1 (0 -> 1.5s)
      if (elapsedMs < SETTLE_END_MS) {
        const orbitAlpha = (1 - elapsedMs / SETTLE_END_MS) * 0.14;
        if (orbitAlpha > 0.004) {
          ctx.save();
          ctx.strokeStyle = '#C5FF45';
          ctx.lineWidth = 1;
          ctx.globalAlpha = orbitAlpha;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(-0.26);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx0, ry0, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(0.32);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx1, ry1, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          ctx.restore();
        }
      }

      // 4. Expanding thin lime ring during burst (2.3s -> 3.2s)
      if (elapsedMs >= BURST_START_MS) {
        const bt = clamp((elapsedMs - BURST_START_MS) / (TOTAL_DURATION_MS - BURST_START_MS), 0, 1);
        const ringAlpha = (1 - bt) * 0.72;
        if (ringAlpha > 0.005) {
          const maxRingR = Math.hypot(width * 0.5, height * 0.5) * 1.05;
          const ringR = 14 + (1 - Math.pow(1 - bt, 2)) * maxRingR;
          ctx.save();
          ctx.globalAlpha = ringAlpha;
          ctx.strokeStyle = '#C5FF45';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 5. Particles (0..1.5s spiral inward, 1.5..2.3s settled jitter, 2.3..3.2s radial burst)
      const burstT =
        elapsedMs >= BURST_START_MS
          ? clamp((elapsedMs - BURST_START_MS) / (TOTAL_DURATION_MS - BURST_START_MS), 0, 1)
          : 0;
      const particleGlobalAlpha = elapsedMs >= BURST_START_MS ? 1 - burstT : 1;

      if (particleGlobalAlpha > 0.01) {
        ctx.globalAlpha = particleGlobalAlpha;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          let px = p.tx;
          let py = p.ty;

          if (elapsedMs < SETTLE_END_MS) {
            const moveDuration = SETTLE_END_MS - p.startDelay;
            if (elapsedMs <= p.startDelay) {
              const op = getOrbitPoint(
                p.orbitIndex,
                p.startAngle + elapsedMs * p.orbitSpeed,
                cx,
                cy,
                rx0,
                ry0,
                rx1,
                ry1
              );
              px = op.x;
              py = op.y;
            } else {
              const u = clamp((elapsedMs - p.startDelay) / moveDuration, 0, 1);
              const ease = easeOutCubic(u);
              const op = getOrbitPoint(
                p.orbitIndex,
                p.startAngle + p.startDelay * p.orbitSpeed,
                cx,
                cy,
                rx0,
                ry0,
                rx1,
                ry1
              );
              const dx = op.x - cx;
              const dy = op.y - cy;
              const swirl = (1 - ease) * p.swirlAmount;
              const cosS = Math.cos(swirl);
              const sinS = Math.sin(swirl);
              const sx = cx + dx * cosS - dy * sinS;
              const sy = cy + dx * sinS + dy * cosS;
              px = sx + (p.tx - sx) * ease;
              py = sy + (p.ty - sy) * ease;
            }
          } else if (elapsedMs < BURST_START_MS) {
            // Subtle ~0.5px micro-jitter while name decodes
            px = p.tx + Math.sin(elapsedMs * 0.022 + p.jitterPhaseX) * 0.5;
            py = p.ty + Math.cos(elapsedMs * 0.027 + p.jitterPhaseY) * 0.5;
          } else {
            // Radial outward burst with acceleration
            const dist = burstT * burstT * p.burstSpeed;
            const angle = Math.atan2(p.ty - cy, p.tx - cx) + p.burstAngleOffset;
            px = p.tx + Math.cos(angle) * dist;
            py = p.ty + Math.sin(angle) * dist;
          }

          ctx.fillStyle = p.color;
          ctx.fillRect(px - p.size * 0.5, py - p.size * 0.5, p.size, p.size);
        }
        ctx.globalAlpha = 1;
      }

      // 6. Name scramble-decode (1.35s -> 2.3s) & fade out (2.15s+)
      if (elapsedMs >= DECODE_START_MS) {
        const decodeSpan = DECODE_END_MS - DECODE_START_MS;
        const decodedCount =
          elapsedMs >= DECODE_END_MS
            ? FULL_NAME.length
            : Math.floor(((elapsedMs - DECODE_START_MS) / decodeSpan) * FULL_NAME.length);
        const scrambleBucket = Math.floor(elapsedMs / 70);
        const key = `${decodedCount}:${decodedCount < FULL_NAME.length ? scrambleBucket : 'done'}`;

        if (key !== lastDecodeKey) {
          lastDecodeKey = key;
          const nextChars = Array.from(FULL_NAME).map((ch, idx) => {
            if (ch === ' ') return '\u00A0';
            if (idx < decodedCount) return ch;
            return pickScrambledChar(scrambleBucket, idx);
          });
          setDecodedChars(nextChars);
        }
      }

      if (textWrapRef.current) {
        if (elapsedMs < DECODE_START_MS) {
          textWrapRef.current.style.opacity = '0';
        } else if (elapsedMs < IRIS_START_MS) {
          textWrapRef.current.style.opacity = '1';
        } else {
          const textFadeT = clamp((elapsedMs - IRIS_START_MS) / 450, 0, 1);
          textWrapRef.current.style.opacity = String(1 - textFadeT);
        }
      }

      if (subtitleRef.current) {
        if (elapsedMs < SUBTITLE_FADE_START_MS) {
          subtitleRef.current.style.opacity = '0';
        } else if (elapsedMs < IRIS_START_MS) {
          const subT = clamp(
            (elapsedMs - SUBTITLE_FADE_START_MS) / (SUBTITLE_FADE_END_MS - SUBTITLE_FADE_START_MS),
            0,
            1
          );
          subtitleRef.current.style.opacity = String(subT);
        } else {
          const textFadeT = clamp((elapsedMs - IRIS_START_MS) / 450, 0, 1);
          subtitleRef.current.style.opacity = String(1 - textFadeT);
        }
      }

      if (elapsedMs >= TOTAL_DURATION_MS) {
        finishIntro();
        return;
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.clearTimeout(failsafeId);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      onClick={finishIntro}
      className="fixed inset-0 z-[60] w-full h-[100dvh] bg-[#101114] overflow-hidden select-none cursor-pointer touch-manipulation"
      style={{ backgroundColor: 'transparent' }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />

      {/* Decoded Name & Role Subtitle centered below PJ */}
      <div
        ref={textWrapRef}
        style={{ top: `${textCenterY}px` }}
        className="pointer-events-none fixed left-1/2 -translate-x-1/2 w-[92vw] max-w-md text-center space-y-2"
      >
        <div className="font-mono text-sm sm:text-base font-semibold tracking-[0.14em] text-[#F2F0E9] whitespace-nowrap">
          {decodedChars.map((ch, idx) => (
            <span
              key={idx}
              className="inline-block w-[1.08ch] text-center"
            >
              {ch}
            </span>
          ))}
        </div>

        <div
          ref={subtitleRef}
          className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#F2F0E9]/55"
        >
          {SUBTITLE}
        </div>
      </div>
    </div>
  );
};
