import React, { useEffect, useRef, useState } from 'react';

interface AnchorNode {
  id: string;
  x: number;
  y: number;
  color: string;
}

// Interactive beacon nodes inside the 400x400 SVG coordinate space
const ANCHOR_NODES: AnchorNode[] = [
  { id: 'center', x: 200, y: 200, color: '#C5FF45' },
  { id: 'north', x: 200, y: 48, color: '#C5FF45' },
  { id: 'east', x: 352, y: 200, color: '#526BFF' },
  { id: 'south', x: 200, y: 352, color: '#F2F0E9' },
  { id: 'west', x: 48, y: 200, color: '#F2F0E9' },
  { id: 'core-n', x: 200, y: 136, color: '#C5FF45' },
  { id: 'core-ne', x: 255, y: 168, color: '#F2F0E9' },
  { id: 'core-se', x: 255, y: 232, color: '#526BFF' },
  { id: 'core-s', x: 200, y: 264, color: '#C5FF45' },
  { id: 'core-sw', x: 145, y: 232, color: '#F2F0E9' },
  { id: 'core-nw', x: 145, y: 168, color: '#526BFF' },
];

interface Hero3DCanvasProps {
  active?: boolean;
}

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ active = true }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tiltWrapperRef = useRef<HTMLDivElement | null>(null);

  const pointerStateRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    isActive: false,
    isDown: false,
    downClientX: 0,
    downClientY: 0,
    lastActivityAt: 0,
  });

  const [pulsedNode, setPulsedNode] = useState<{ id: string; key: number } | null>(null);
  const pulseTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;
    const tiltEl = tiltWrapperRef.current;
    if (!tiltEl) return;

    const motionQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let prefersReducedMotion = motionQuery?.matches ?? false;

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    motionQuery?.addEventListener?.('change', onMotionChange);

    // Allow idle drift after 2 seconds of inactivity
    pointerStateRef.current.lastActivityAt = performance.now() - 2100;

    let animId = 0;

    const tick = (now: number) => {
      const state = pointerStateRef.current;
      const strength = prefersReducedMotion ? 0.4 : 1;
      const idleElapsed = now - state.lastActivityAt;

      let goalX = state.targetX;
      let goalY = state.targetY;

      // After 2 seconds with no pointer activity, apply a gentle sine-wave idle drift
      if (!state.isActive && !state.isDown && idleElapsed >= 2000) {
        const t = (idleElapsed - 2000) * 0.001;
        goalX = Math.sin(t * 0.75) * 0.42;
        goalY = Math.cos(t * 0.55) * 0.34;
      }

      const lerpFactor = 0.08;
      state.currentX += (goalX * strength - state.currentX) * lerpFactor;
      state.currentY += (goalY * strength - state.currentY) * lerpFactor;

      tiltEl.style.setProperty('--px', state.currentX.toFixed(4));
      tiltEl.style.setProperty('--py', state.currentY.toFixed(4));

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      motionQuery?.removeEventListener?.('change', onMotionChange);
      if (pulseTimeoutRef.current !== null) {
        window.clearTimeout(pulseTimeoutRef.current);
      }
    };
  }, [active]);

  const updateNormalizedPointer = (clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));

    const state = pointerStateRef.current;
    state.targetX = nx;
    state.targetY = ny;
    state.isActive = true;
    state.lastActivityAt = performance.now();
  };

  const triggerNearestNodePulse = (clientX: number, clientY: number) => {
    const tiltEl = tiltWrapperRef.current;
    if (!tiltEl) return;
    const rect = tiltEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const svgX = ((clientX - rect.left) / rect.width) * 400;
    const svgY = ((clientY - rect.top) / rect.height) * 400;

    let nearest = ANCHOR_NODES[0];
    let minDist = Infinity;
    for (const node of ANCHOR_NODES) {
      const dist = Math.hypot(node.x - svgX, node.y - svgY);
      if (dist < minDist) {
        minDist = dist;
        nearest = node;
      }
    }

    setPulsedNode({ id: nearest.id, key: Date.now() });
    if (pulseTimeoutRef.current !== null) {
      window.clearTimeout(pulseTimeoutRef.current);
    }
    pulseTimeoutRef.current = window.setTimeout(() => {
      setPulsedNode(null);
    }, 700);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    state.isDown = true;
    state.downClientX = e.clientX;
    state.downClientY = e.clientY;
    updateNormalizedPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // On touch/pen, steer whenever finger/pen is touching; on mouse, track hover move smoothly
    if (e.pointerType !== 'mouse' && !pointerStateRef.current.isDown) {
      return;
    }
    updateNormalizedPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    const dragDist = Math.hypot(e.clientX - state.downClientX, e.clientY - state.downClientY);
    if (dragDist < 16) {
      triggerNearestNodePulse(e.clientX, e.clientY);
    }
    state.isDown = false;
    state.isActive = false;
    state.targetX = 0;
    state.targetY = 0;
    state.lastActivityAt = performance.now();
  };

  const handlePointerCancelOrLeave = () => {
    const state = pointerStateRef.current;
    state.isDown = false;
    state.isActive = false;
    state.targetX = 0;
    state.targetY = 0;
    state.lastActivityAt = performance.now();
  };

  const activePulseTarget = pulsedNode
    ? ANCHOR_NODES.find((n) => n.id === pulsedNode.id) ?? null
    : null;

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancelOrLeave}
      onPointerLeave={handlePointerCancelOrLeave}
      style={{ touchAction: 'pan-y' }}
      className="relative w-full max-w-[360px] aspect-square mx-auto rounded-2xl border border-[#F2F0E9]/12 bg-[#14161B] select-none flex flex-col justify-between p-4 cursor-pointer"
      aria-label="Interactive orbital geometry visualization"
    >
      {/* Architectural header */}
      <div className="flex items-center justify-between text-[11px] font-mono text-[#F2F0E9]/55 pointer-events-none z-10">
        <span>SYS · ORBITAL ENGINE</span>
        <span className="text-[#C5FF45]">ACTIVE · 360°</span>
      </div>

      {/* Outer Pointer-Driven Transform Layer (separate from inner CSS orbit-spin rings) */}
      <div className="flex-1 flex items-center justify-center min-h-0 pointer-events-none">
        <div
          ref={tiltWrapperRef}
          className="w-full max-w-[360px] aspect-square flex items-center justify-center will-change-transform"
          style={{
            transform:
              'perspective(800px) rotateX(calc(var(--py, 0) * -9deg)) rotateY(calc(var(--px, 0) * 9deg)) translate3d(calc(var(--px, 0) * 10px), calc(var(--py, 0) * 10px), 0)',
          }}
        >
          <svg
            viewBox="0 0 400 400"
            className={`w-full max-w-[360px] aspect-square block ${active ? '' : 'orbital-paused'}`}
            role="img"
            aria-label="Rotating multi-ring geometric orbital diagram"
          >
            <defs>
              <radialGradient id="orbitalGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#526BFF" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#C5FF45" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#14161B" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtle Radial Core & Crosshair Axes */}
            <circle cx="200" cy="200" r="158" fill="url(#orbitalGlow)" />
            <line x1="200" y1="24" x2="200" y2="376" stroke="rgba(242,240,233,0.06)" strokeWidth="1" />
            <line x1="24" y1="200" x2="376" y2="200" stroke="rgba(242,240,233,0.06)" strokeWidth="1" />

            {/* Outer Orbit Group (56s linear infinite) */}
            <g className="orbit-ring orbit-ring-3">
              <circle cx="200" cy="200" r="160" fill="transparent" />
              <circle
                cx="200"
                cy="200"
                r="152"
                fill="none"
                stroke="rgba(242,240,233,0.18)"
                strokeWidth="1.25"
                strokeDasharray="4 7"
              />
              <circle cx="200" cy="48" r="4.2" fill="#C5FF45" />
              <circle cx="200" cy="352" r="3" fill="#F2F0E9" fillOpacity="0.7" />
              <circle cx="352" cy="200" r="3.5" fill="#526BFF" />
              <circle cx="48" cy="200" r="3" fill="#F2F0E9" fillOpacity="0.7" />
            </g>

            {/* Mid Electric-Blue Orbit Group (38s reverse) */}
            <g className="orbit-ring orbit-ring-2">
              <circle cx="200" cy="200" r="144" fill="transparent" />
              <g transform="rotate(32 200 200)">
                <ellipse
                  cx="200"
                  cy="200"
                  rx="132"
                  ry="62"
                  fill="none"
                  stroke="#526BFF"
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                />
                <circle cx="332" cy="200" r="4.5" fill="#526BFF" />
                <circle cx="68" cy="200" r="3.2" fill="#C5FF45" />
              </g>
            </g>

            {/* Inner Acid-Lime Orbit Group (24s forward) */}
            <g className="orbit-ring">
              <circle cx="200" cy="200" r="126" fill="transparent" />
              <g transform="rotate(-28 200 200)">
                <ellipse
                  cx="200"
                  cy="200"
                  rx="112"
                  ry="46"
                  fill="none"
                  stroke="#C5FF45"
                  strokeOpacity="0.82"
                  strokeWidth="1.75"
                />
                <circle cx="312" cy="200" r="4.8" fill="#C5FF45" />
                <circle cx="88" cy="200" r="3" fill="#F2F0E9" />
              </g>
            </g>

            {/* Core Geometric Geodesic Polyhedron */}
            <g className="orbit-ring orbit-ring-2">
              <circle cx="200" cy="200" r="68" fill="transparent" />
              <polygon
                points="200,136 255,168 255,232 200,264 145,232 145,168"
                fill="rgba(82,107,255,0.08)"
                stroke="#C5FF45"
                strokeOpacity="0.72"
                strokeWidth="1.4"
              />
              <polygon
                points="200,136 255,232 145,232"
                fill="none"
                stroke="#526BFF"
                strokeOpacity="0.75"
                strokeWidth="1.15"
              />
              <polygon
                points="200,264 255,168 145,168"
                fill="none"
                stroke="rgba(242,240,233,0.45)"
                strokeWidth="1"
              />
              <circle cx="200" cy="136" r="3.2" fill="#C5FF45" />
              <circle cx="255" cy="168" r="2.8" fill="#F2F0E9" />
              <circle cx="255" cy="232" r="2.8" fill="#526BFF" />
              <circle cx="200" cy="264" r="3.2" fill="#C5FF45" />
              <circle cx="145" cy="232" r="2.8" fill="#F2F0E9" />
              <circle cx="145" cy="168" r="2.8" fill="#526BFF" />
              <circle cx="200" cy="200" r="5" fill="#C5FF45" />
            </g>

            {/* Tap Ripple & Node Highlight Overlay (never shares element with orbit-ring) */}
            {activePulseTarget && pulsedNode && (
              <g key={pulsedNode.key}>
                <circle
                  cx={activePulseTarget.x}
                  cy={activePulseTarget.y}
                  r="10"
                  fill="none"
                  stroke="#C5FF45"
                  strokeWidth="2.5"
                  className="node-tap-ripple"
                />
                <circle
                  cx={activePulseTarget.x}
                  cy={activePulseTarget.y}
                  r="7"
                  fill="#C5FF45"
                  fillOpacity="0.85"
                />
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Architectural footer */}
      <div className="flex items-center justify-between text-[11px] font-mono text-[#F2F0E9]/55 pointer-events-none z-10 border-t border-[#F2F0E9]/10 pt-2.5">
        <span>AHMEDABAD · 23.02° N</span>
        <span className="text-[#526BFF]">PYTHON · DJANGO · LLM</span>
      </div>
    </div>
  );
};
