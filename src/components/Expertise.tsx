import React from 'react';
import { EXPERTISE_BLOCKS } from '../data/portfolioData';
import { TextScramble } from './motion/TextScramble';

const renderPreviewVisual = (id: string) => {
  switch (id) {
    case 'web':
      return (
        <div className="rounded-2xl bg-[#0B101D]/95 border border-white/10 p-5 space-y-4 shadow-[0_12px_36px_rgba(6,182,212,0.08)]">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#94A3B8] pb-3 border-b border-white/10">
            <span>responsive_grid.tsx</span>
            <span className="text-[#22D3EE]">360px → 1440px</span>
          </div>
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-8 h-20 rounded-xl bg-[#05070D] border border-white/10 p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]" />
                <span className="font-mono text-[10px] text-[#94A3B8]">12-col</span>
              </div>
              <div className="space-y-1.5">
                <span className="block w-3/4 h-1.5 rounded bg-white/25" />
                <span className="block w-1/2 h-1.5 rounded bg-white/15" />
              </div>
            </div>
            <div className="col-span-4 h-20 rounded-xl bg-[#05070D] border border-white/10 p-3 flex flex-col justify-between">
              <span className="font-mono text-[10px] text-[#94A3B8]">Mobile</span>
              <span className="w-full h-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]" />
            </div>
          </div>
        </div>
      );

    case 'backend':
      return (
        <div className="rounded-2xl bg-[#0B101D]/95 border border-white/10 p-5 space-y-3 font-mono text-xs shadow-[0_12px_36px_rgba(139,92,246,0.08)]">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8] pb-3 border-b border-white/10">
            <span>django / rest_framework</span>
            <span className="text-[#22D3EE]">POST /api/v1/orders</span>
          </div>
          <div className="rounded-xl bg-[#05070D] border border-white/10 p-3.5 space-y-1.5">
            <div className="text-[#F8FAFC]">class OrderSerializer(ModelSerializer):</div>
            <div className="text-[#94A3B8] pl-3">fields = [&quot;id&quot;, &quot;status&quot;, &quot;total&quot;]</div>
            <div className="text-[#F59E0B] pt-1">→ Indexed MySQL &amp; PostgreSQL</div>
          </div>
        </div>
      );

    case 'ai':
      return (
        <div className="rounded-2xl bg-[#0B101D]/95 border border-white/10 p-5 space-y-3.5 font-mono text-xs shadow-[0_12px_36px_rgba(6,182,212,0.08)]">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8] pb-3 border-b border-white/10">
            <span>applied_llm_pipeline</span>
            <span className="text-[#22D3EE]">Gemini · Groq</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-[#05070D] border border-white/10 py-2.5 px-2 text-[11px] text-[#94A3B8]">
              PDF / Query
            </div>
            <div className="rounded-lg bg-[#05070D] border border-[#8B5CF6]/50 py-2.5 px-2 text-[11px] text-[#22D3EE]">
              LLM + Grounding
            </div>
            <div className="rounded-lg bg-[#05070D] border border-white/10 py-2.5 px-2 text-[11px] text-[#F8FAFC]">
              Typed JSON
            </div>
          </div>
        </div>
      );

    case 'android':
      return (
        <div className="rounded-2xl bg-[#0B101D]/95 border border-white/10 p-5 flex items-center justify-between gap-4">
          <div className="space-y-2 font-mono text-xs min-w-0">
            <div className="text-[#22D3EE]">@Composable</div>
            <div className="text-[#F8FAFC] truncate">fun MathMagicScreen()</div>
            <div className="text-[#94A3B8]">Kotlin · State Hoisting · APK</div>
          </div>
          <div className="w-20 h-24 rounded-xl border border-[#8B5CF6]/50 bg-[#05070D] p-2.5 flex flex-col justify-between shrink-0">
            <span className="w-6 h-1 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto" />
            <div className="space-y-1 text-center">
              <span className="block font-mono text-[10px] text-[#F8FAFC]">Compose</span>
              <span className="block font-mono text-[9px] text-[#94A3B8]">Touch UI</span>
            </div>
            <span className="w-8 h-1.5 rounded bg-white/25 mx-auto" />
          </div>
        </div>
      );

    default:
      return (
        <div className="rounded-2xl bg-[#0B101D]/95 border border-white/10 p-5 space-y-3.5">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#94A3B8] pb-3 border-b border-white/10">
            <span>commercial_delivery</span>
            <span className="text-[#F59E0B]">Enquiry Architecture</span>
          </div>
          <div className="rounded-xl bg-[#05070D] border border-white/10 p-3.5 flex items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="font-display font-semibold text-sm text-[#F8FAFC] truncate">
                Catalogue &amp; Lead Capture
              </div>
              <div className="font-mono text-[11px] text-[#94A3B8] truncate">
                Mobile-First · Edge Hosting
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white font-mono text-[11px] font-semibold shrink-0">
              Ready
            </span>
          </div>
        </div>
      );
  }
};

export const Expertise: React.FC = () => {
  return (
    <section
      id="expertise"
      className="relative py-20 sm:py-28 bg-[#070A14] text-[#F8FAFC] border-b border-white/10 scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_15%_50%,rgba(139,92,246,0.11),transparent_55%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="space-y-3">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
              <TextScramble text="CAPABILITIES / WHAT I BUILD" />
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-[#F8FAFC]">
              From an idea to
              <br />
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                a digital product.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-md leading-[1.65]">
            Five core engineering disciplines presented asymmetrically with real architecture diagrams and production focus.
          </p>
        </div>

        {/* Non-Repetitive Editorial Rows */}
        <div className="border-t border-b border-white/10 divide-y divide-white/10">
          {EXPERTISE_BLOCKS.map((item, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={item.id}
                className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`space-y-4 ${
                    isEven ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-7 lg:order-1'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-2xl sm:text-3xl font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent tabular-nums shrink-0">
                      {item.number}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC] tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-base sm:text-lg text-[#94A3B8] leading-[1.7] max-w-xl">
                    {item.summary}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#94A3B8]">
                    {item.deliverables.map((del, dIdx) => (
                      <React.Fragment key={del}>
                        <span className="text-[#F8FAFC]/90">{del}</span>
                        {dIdx < item.deliverables.length - 1 && (
                          <span className="text-white/20" aria-hidden="true">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div
                  className={
                    isEven ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-5 lg:order-2'
                  }
                >
                  {renderPreviewVisual(item.id)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
