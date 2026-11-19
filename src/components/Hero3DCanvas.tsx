import React, { useState } from 'react';

export const Hero3DCanvas: React.FC = () => {
  const [desktopTilt, setDesktopTilt] = useState({ x: 0, y: 0 });

  // Optional desktop-only subtle tilt; core orbital rotation is 100% pure CSS
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setDesktopTilt({ x: ny, y: nx });
  };

  const handleMouseLeave = () => {
    setDesktopTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[360px] aspect-square mx-auto rounded-2xl border border-[#F2F0E9]/12 bg-[#14161B] select-none flex flex-col justify-between p-4"
      aria-label="Interactive orbital geometry visualization"
    >
      {/* Architectural header */}
      <div className="flex items-center justify-between text-[11px] font-mono text-[#F2F0E9]/55 pointer-events-none z-10">
        <span>SYS · ORBITAL ENGINE</span>
        <span className="text-[#C5FF45]">ACTIVE · 360°</span>
      </div>

      {/* Pure CSS Rotating SVG Orbital Engine */}
      <div
        className="flex-1 flex items-center justify-center min-h-0 transition-transform duration-300 ease-out"
        style={{
          transform:
            desktopTilt.x !== 0 || desktopTilt.y !== 0
              ? `perspective(800px) rotateX(${desktopTilt.x}deg) rotateY(${desktopTilt.y}deg)`
              : undefined,
        }}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-full max-w-[360px] aspect-square block"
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

          {/* Outer Orbit Group (56s linear infinite) — symmetric circle ensures fill-box center is exact (200,200) */}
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
            {/* Cardinal & Diagonal Nodes */}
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
        </svg>
      </div>

      {/* Architectural footer */}
      <div className="flex items-center justify-between text-[11px] font-mono text-[#F2F0E9]/55 pointer-events-none z-10 border-t border-[#F2F0E9]/10 pt-2.5">
        <span>AHMEDABAD · 23.02° N</span>
        <span className="text-[#526BFF]">PYTHON · DJANGO · LLM</span>
      </div>
    </div>
  );
};
