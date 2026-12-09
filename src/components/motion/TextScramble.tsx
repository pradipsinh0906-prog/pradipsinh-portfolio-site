import React, { useEffect, useRef, useState } from 'react';

interface TextScrambleProps {
  text: string;
  className?: string;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_';

export const TextScramble: React.FC<TextScrambleProps> = ({
  text,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayText, setDisplayText] = useState(text);
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      setDisplayText(text);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let raf = 0;

    const triggerScramble = () => {
      if (hasPlayed.current) return;
      hasPlayed.current = true;
      let frame = 0;
      const totalFrames = Math.min(Math.max(text.length, 10), 22);

      const step = () => {
        frame += 1;
        const progress = frame / totalFrames;
        const resolvedCount = Math.floor(progress * text.length);

        const next = text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '/' || ch === '·' || idx < resolvedCount) {
              return ch;
            }
            return CHARS[(idx + frame * 3) % CHARS.length];
          })
          .join('');

        setDisplayText(next);
        if (frame < totalFrames) {
          raf = window.requestAnimationFrame(step);
        } else {
          setDisplayText(text);
        }
      };

      raf = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerScramble();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {displayText}
    </span>
  );
};
