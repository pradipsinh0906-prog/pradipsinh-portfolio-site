import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  spotlightColor?: string;
  hoverBorderColor?: string;
  className?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  spotlightColor = 'rgba(6, 182, 212, 0.14)',
  hoverBorderColor = 'rgba(34, 211, 238, 0.5)',
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointerPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setIsHovered(true);
      }}
      onPointerLeave={() => {
        setIsHovered(false);
        setPointerPos(null);
      }}
      style={{
        borderColor: isHovered ? hoverBorderColor : undefined,
      }}
      className={`relative rounded-2xl bg-[#0B101D]/85 border border-white/10 transition-[border-color,transform] duration-200 ease-out motion-reduce:transition-none ${className}`}
    >
      {pointerPos && isHovered && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-100 transition-opacity duration-200 motion-reduce:hidden"
          style={{
            background: `radial-gradient(460px circle at ${pointerPos.x}px ${pointerPos.y}px, ${spotlightColor}, rgba(139, 92, 246, 0.08) 40%, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
