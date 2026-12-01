import { useEffect, useRef, useState } from 'react';

export type TypewriterPhaseState = 'typing' | 'holding' | 'deleting' | 'stopped';

const PREFIX = 'I Build ';
const ROTATING_WORDS = ['Intelligent', 'Scalable', 'AI-powered', 'Reliable'] as const;
const SUFFIX = 'Digital Experiences.';

const INTRO_LINE1 = `${PREFIX}${ROTATING_WORDS[0]}`;
const INTRO_TOTAL_CHARS = INTRO_LINE1.length + 1 + SUFFIX.length; // +1 for separator before line 2

const INTRO_START_DELAY_MS = 400;
const INTRO_CHAR_MS = 55;
const INTRO_COMPLETE_ELAPSED_MS = INTRO_START_DELAY_MS + INTRO_TOTAL_CHARS * INTRO_CHAR_MS;

const INTRO_POST_HOLD_MS = 2000;
const DELETE_CHAR_MS = 40;
const EMPTY_PAUSE_MS = 250;
const TYPE_CHAR_MS = 70;
const HOLD_WORD_MS = 1800;
const CURSOR_FADE_DELAY_MS = 2000;
const FALLBACK_TIMEOUT_MS = 1500;
const TOTAL_CYCLES = 3;

interface RotationSegment {
  fromWord: string;
  toWord: string;
  deleteDur: number;
  pauseDur: number;
  typeDur: number;
  holdDur: number;
}

const ROTATION_SEGMENTS: RotationSegment[] = Array.from(
  { length: TOTAL_CYCLES * ROTATING_WORDS.length },
  (_, i) => {
    const fromWord = ROTATING_WORDS[i % ROTATING_WORDS.length];
    const toWord = ROTATING_WORDS[(i + 1) % ROTATING_WORDS.length];
    const isLast = i === TOTAL_CYCLES * ROTATING_WORDS.length - 1;
    return {
      fromWord,
      toWord,
      deleteDur: fromWord.length * DELETE_CHAR_MS,
      pauseDur: EMPTY_PAUSE_MS,
      typeDur: toWord.length * TYPE_CHAR_MS,
      holdDur: isLast ? 0 : HOLD_WORD_MS,
    };
  }
);

export interface HeroTypewriterResult {
  typedPrefix: string;
  typedWord: string;
  typedSuffix: string;
  cursorLocation: 'prefix' | 'word' | 'suffix';
  showCursor: boolean;
  cursorVisible: boolean;
  shouldBlink: boolean;
  isIntroPhase: boolean;
  state: TypewriterPhaseState;
}

interface RenderState {
  typedPrefix: string;
  typedWord: string;
  typedSuffix: string;
  cursorLocation: 'prefix' | 'word' | 'suffix';
  showCursor: boolean;
  cursorVisible: boolean;
  shouldBlink: boolean;
  isIntroPhase: boolean;
  state: TypewriterPhaseState;
}

const FULL_STATIC_STATE: RenderState = {
  typedPrefix: PREFIX,
  typedWord: ROTATING_WORDS[0],
  typedSuffix: SUFFIX,
  cursorLocation: 'word',
  showCursor: false,
  cursorVisible: false,
  shouldBlink: false,
  isIntroPhase: false,
  state: 'stopped',
};

function computeIntroState(
  elapsedMs: number,
  reducedMotion: boolean,
  startDelayMs: number
): {
  render: RenderState;
  introDone: boolean;
} {
  if (elapsedMs < startDelayMs) {
    return {
      introDone: false,
      render: {
        typedPrefix: '',
        typedWord: '',
        typedSuffix: '',
        cursorLocation: 'prefix',
        showCursor: true,
        cursorVisible: true,
        shouldBlink: !reducedMotion,
        isIntroPhase: true,
        state: 'typing',
      },
    };
  }

  const typingElapsed = elapsedMs - startDelayMs;
  const count = Math.min(INTRO_TOTAL_CHARS, Math.floor(typingElapsed / INTRO_CHAR_MS) + 1);
  const introDone = elapsedMs >= startDelayMs + INTRO_TOTAL_CHARS * INTRO_CHAR_MS;

  const prefixEnd = PREFIX.length; // 8
  const wordEnd = prefixEnd + ROTATING_WORDS[0].length; // 19
  const spaceEnd = wordEnd + 1; // 20

  const typedPrefix = PREFIX.slice(0, Math.min(count, prefixEnd));
  const typedWord =
    count > prefixEnd
      ? ROTATING_WORDS[0].slice(0, Math.min(count - prefixEnd, ROTATING_WORDS[0].length))
      : '';
  const typedSuffix = count > spaceEnd ? SUFFIX.slice(0, count - spaceEnd) : '';

  let cursorLocation: 'prefix' | 'word' | 'suffix' = 'prefix';
  if (count > wordEnd) {
    cursorLocation = 'suffix';
  } else if (count > prefixEnd) {
    cursorLocation = 'word';
  }

  return {
    introDone,
    render: {
      typedPrefix,
      typedWord,
      typedSuffix,
      cursorLocation,
      showCursor: true,
      cursorVisible: true,
      shouldBlink: !reducedMotion,
      isIntroPhase: !introDone,
      state: introDone ? 'holding' : 'typing',
    },
  };
}

function computeRotationState(rotElapsedMs: number): {
  render: RenderState;
  allDone: boolean;
} {
  if (rotElapsedMs < INTRO_POST_HOLD_MS) {
    return {
      allDone: false,
      render: {
        typedPrefix: PREFIX,
        typedWord: ROTATING_WORDS[0],
        typedSuffix: SUFFIX,
        cursorLocation: 'suffix',
        showCursor: true,
        cursorVisible: true,
        shouldBlink: true,
        isIntroPhase: false,
        state: 'holding',
      },
    };
  }

  let rem = rotElapsedMs - INTRO_POST_HOLD_MS;

  for (const seg of ROTATION_SEGMENTS) {
    if (rem < seg.deleteDur) {
      const charsLeft = Math.max(0, seg.fromWord.length - 1 - Math.floor(rem / DELETE_CHAR_MS));
      return {
        allDone: false,
        render: {
          typedPrefix: PREFIX,
          typedWord: seg.fromWord.slice(0, charsLeft),
          typedSuffix: SUFFIX,
          cursorLocation: 'word',
          showCursor: true,
          cursorVisible: true,
          shouldBlink: true,
          isIntroPhase: false,
          state: 'deleting',
        },
      };
    }
    rem -= seg.deleteDur;

    if (rem < seg.pauseDur) {
      return {
        allDone: false,
        render: {
          typedPrefix: PREFIX,
          typedWord: '',
          typedSuffix: SUFFIX,
          cursorLocation: 'word',
          showCursor: true,
          cursorVisible: true,
          shouldBlink: true,
          isIntroPhase: false,
          state: 'holding',
        },
      };
    }
    rem -= seg.pauseDur;

    if (rem < seg.typeDur) {
      const charsTyped = Math.min(seg.toWord.length, Math.floor(rem / TYPE_CHAR_MS) + 1);
      return {
        allDone: false,
        render: {
          typedPrefix: PREFIX,
          typedWord: seg.toWord.slice(0, charsTyped),
          typedSuffix: SUFFIX,
          cursorLocation: 'word',
          showCursor: true,
          cursorVisible: true,
          shouldBlink: true,
          isIntroPhase: false,
          state: 'typing',
        },
      };
    }
    rem -= seg.typeDur;

    if (seg.holdDur > 0 && rem < seg.holdDur) {
      return {
        allDone: false,
        render: {
          typedPrefix: PREFIX,
          typedWord: seg.toWord,
          typedSuffix: SUFFIX,
          cursorLocation: 'word',
          showCursor: true,
          cursorVisible: true,
          shouldBlink: true,
          isIntroPhase: false,
          state: 'holding',
        },
      };
    }
    rem -= seg.holdDur;
  }

  const cursorVisible = rem < CURSOR_FADE_DELAY_MS;
  const allDone = rem >= CURSOR_FADE_DELAY_MS + 600;

  return {
    allDone,
    render: {
      typedPrefix: PREFIX,
      typedWord: ROTATING_WORDS[0],
      typedSuffix: SUFFIX,
      cursorLocation: 'word',
      showCursor: !allDone,
      cursorVisible,
      shouldBlink: true,
      isIntroPhase: false,
      state: 'stopped',
    },
  };
}

function stateKey(s: RenderState): string {
  return `${s.typedPrefix}|${s.typedWord}|${s.typedSuffix}|${s.cursorLocation}|${s.showCursor}|${s.cursorVisible}|${s.shouldBlink}|${s.isIntroPhase}|${s.state}`;
}

export interface UseHeroTypewriterOptions {
  enabled?: boolean;
  initialDelayMs?: number;
}

export function useHeroTypewriter(
  options: UseHeroTypewriterOptions = {}
): HeroTypewriterResult {
  const { enabled = true, initialDelayMs = INTRO_START_DELAY_MS } = options;

  const canAnimate =
    typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function';

  const initialReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [renderState, setRenderState] = useState<RenderState>(() => {
    if (!canAnimate) return FULL_STATIC_STATE;
    return {
      typedPrefix: '',
      typedWord: '',
      typedSuffix: '',
      cursorLocation: 'prefix',
      showCursor: true,
      cursorVisible: true,
      shouldBlink: !initialReducedMotion,
      isIntroPhase: true,
      state: 'typing',
    };
  });

  const startedRef = useRef<boolean>(false);
  const reducedMotionRef = useRef<boolean>(initialReducedMotion);
  const hasCompletedOrRunningRef = useRef<boolean>(false);
  const initialDelayRef = useRef<number>(initialDelayMs);

  useEffect(() => {
    if (!enabled || hasCompletedOrRunningRef.current) return;
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      setRenderState(FULL_STATIC_STATE);
      return;
    }

    hasCompletedOrRunningRef.current = true;
    const activeDelayMs = initialDelayRef.current;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    if (motionQuery) {
      reducedMotionRef.current = motionQuery.matches;
    }

    const introStartMs = performance.now();
    let introDone = false;
    let rotElapsedMs = 0;
    let reducedPostElapsedMs = 0;
    let lastTickMs: number | null = null;
    let rafId: number | null = null;
    let isStopped = false;
    let prevKey = '';

    const commit = (next: RenderState) => {
      const key = stateKey(next);
      if (key !== prevKey) {
        prevKey = key;
        setRenderState(next);
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      // If rotation already started and user switches reduced-motion on, settle on "Intelligent"
      if (e.matches && introDone) {
        reducedPostElapsedMs = Math.min(reducedPostElapsedMs, CURSOR_FADE_DELAY_MS);
      }
    };

    if (motionQuery) {
      if (typeof motionQuery.addEventListener === 'function') {
        motionQuery.addEventListener('change', onMotionChange);
      } else if (typeof motionQuery.addListener === 'function') {
        motionQuery.addListener(onMotionChange);
      }
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // Reset delta clock so hidden tab duration does not jump rotation
        lastTickMs = performance.now();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Failsafe: if animation has not started within 1.5s after mount, show full headline immediately
    const fallbackTimerId = window.setTimeout(() => {
      if (!startedRef.current && !isStopped) {
        isStopped = true;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        commit(FULL_STATIC_STATE);
      }
    }, FALLBACK_TIMEOUT_MS);

    const step = (now: number) => {
      if (isStopped) return;

      const elapsedSinceMount = now - introStartMs;
      if (elapsedSinceMount >= activeDelayMs) {
        startedRef.current = true;
      }

      const reduced = reducedMotionRef.current;

      if (!introDone) {
        const intro = computeIntroState(elapsedSinceMount, reduced, activeDelayMs);
        commit(intro.render);
        if (intro.introDone) {
          introDone = true;
          lastTickMs = now;
        }
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const isTabVisible =
        typeof document === 'undefined' || document.visibilityState === 'visible';
      const delta =
        isTabVisible && lastTickMs !== null ? Math.min(Math.max(0, now - lastTickMs), 100) : 0;
      lastTickMs = now;

      if (reduced) {
        // Reduced motion: skip word rotation, stay on "Intelligent", static cursor fades after 2s
        reducedPostElapsedMs += delta;
        const cursorVisible = reducedPostElapsedMs < CURSOR_FADE_DELAY_MS;
        const done = reducedPostElapsedMs >= CURSOR_FADE_DELAY_MS + 600;
        commit({
          typedPrefix: PREFIX,
          typedWord: ROTATING_WORDS[0],
          typedSuffix: SUFFIX,
          cursorLocation: 'suffix',
          showCursor: !done,
          cursorVisible,
          shouldBlink: false,
          isIntroPhase: false,
          state: 'stopped',
        });
        if (done) {
          isStopped = true;
          rafId = null;
          return;
        }
        rafId = window.requestAnimationFrame(step);
        return;
      }

      // Phase 2 rotation paused only when tab is hidden
      rotElapsedMs += delta;
      const rot = computeRotationState(rotElapsedMs);
      commit(rot.render);

      if (rot.allDone) {
        isStopped = true;
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      isStopped = true;
      hasCompletedOrRunningRef.current = false;
      window.clearTimeout(fallbackTimerId);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (motionQuery) {
        if (typeof motionQuery.removeEventListener === 'function') {
          motionQuery.removeEventListener('change', onMotionChange);
        } else if (typeof motionQuery.removeListener === 'function') {
          motionQuery.removeListener(onMotionChange);
        }
      }
    };
  }, [enabled]);

  return renderState;
}
