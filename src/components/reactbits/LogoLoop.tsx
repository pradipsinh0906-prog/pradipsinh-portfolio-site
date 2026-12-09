import React from 'react';

export interface LogoLoopItem {
  name: string;
  tag: string;
}

interface LogoLoopProps {
  items: LogoLoopItem[];
  className?: string;
}

export const LogoLoop: React.FC<LogoLoopProps> = ({ items, className = '' }) => {
  const renderItem = (item: LogoLoopItem, key: string) => (
    <div
      key={key}
      className="inline-flex items-center gap-3 px-4 py-2.5 bg-[#0B101D]/90 border border-white/10 hover:border-[#22D3EE]/45 rounded-xl shrink-0 select-none transition-colors"
    >
      <span className="font-mono text-[11px] font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] px-2 py-0.5 rounded">
        {item.tag}
      </span>
      <span className="font-display font-semibold text-sm text-[#F8FAFC] whitespace-nowrap">
        {item.name}
      </span>
    </div>
  );

  return (
    <div className={`w-full ${className}`}>
      <div className="studio-logo-marquee overflow-hidden motion-reduce:hidden py-1">
        <div className="studio-logo-track flex items-center gap-3.5">
          {items.map((item, idx) => renderItem(item, `a-${idx}-${item.name}`))}
          <div className="w-3.5 shrink-0" aria-hidden="true" />
          {items.map((item, idx) => renderItem(item, `b-${idx}-${item.name}`))}
        </div>
      </div>

      <div className="hidden motion-reduce:flex flex-wrap gap-3 py-1">
        {items.map((item, idx) => renderItem(item, `static-${idx}-${item.name}`))}
      </div>
    </div>
  );
};
