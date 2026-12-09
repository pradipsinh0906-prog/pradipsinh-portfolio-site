import React, { useEffect, useState } from 'react';

interface SplitFlapTextProps {
  items: readonly string[];
  intervalMs?: number;
  className?: string;
}

const FLAP_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/&- ';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    setReduced(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return reduced;
}

export const SplitFlapText: React.FC<SplitFlapTextProps> = ({
  items,
  intervalMs = 3600,
  className = '',
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const targetText = (items[activeIndex] ?? items[0] ?? '').toUpperCase();
  const [displayText, setDisplayText] = useState<string>(targetText);
  const [flippingMask, setFlippingMask] = useState<boolean[]>([]);

  // Cycle phrases every intervalMs (3.6s)
  useEffect(() => {
    if (items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [items.length, intervalMs]);

  // Animate split-flap scramble -> settled characters; jump directly under reduced motion
  useEffect(() => {
    if (reducedMotion) {
      setDisplayText(targetText);
      setFlippingMask([]);
      return;
    }

    const totalTicks = 12;
    let tick = 0;

    const id = window.setInterval(() => {
      tick += 1;
      const chars = Array.from(targetText);
      const mask: boolean[] = [];

      const next = chars
        .map((targetChar, idx) => {
          if (targetChar === ' ') {
            mask.push(false);
            return ' ';
          }
          const settleAt = 3 + Math.floor((idx / Math.max(1, chars.length)) * (totalTicks - 3));
          if (tick >= settleAt) {
            mask.push(false);
            return targetChar;
          }
          mask.push(true);
          const code = (tick * 7 + idx * 13) % FLAP_ALPHABET.length;
          return FLAP_ALPHABET[code] === ' ' ? 'A' : FLAP_ALPHABET[code];
        })
        .join('');

      setDisplayText(next);
      setFlippingMask(mask);

      if (tick >= totalTicks) {
        setDisplayText(targetText);
        setFlippingMask([]);
        window.clearInterval(id);
      }
    }, 42);

    return () => window.clearInterval(id);
  }, [targetText, reducedMotion]);

  // Group into words so lines wrap cleanly between words on narrow 360px screens
  const words = displayText.split(' ');
  let runningIdx = 0;

  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 gap-y-1.5 ${className}`}
      aria-live="polite"
      aria-label={targetText}
    >
      {words.map((word, wordIdx) => {
        const start = runningIdx;
        runningIdx += word.length + 1;

        return (
          <span key={wordIdx} className="inline-flex items-center gap-[3px] sm:gap-1">
            {Array.from(word).map((char, charOffset) => {
              const globalIdx = start + charOffset;
              const isFlipping = Boolean(flippingMask[globalIdx]);
              return (
                <span
                  key={charOffset}
                  aria-hidden="true"
                  className={`split-flap-cell inline-flex items-center justify-center w-[1.35em] h-[1.55em] rounded-[4px] bg-[#071629] border border-[#1E3A5F] font-mono font-semibold text-[#FFD34E] text-[13px] sm:text-lg md:text-xl leading-none select-none transition-transform duration-75 ${
                    isFlipping ? 'scale-y-[0.88] text-[#FFE89E]' : 'scale-y-100'
                  }`}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
};
