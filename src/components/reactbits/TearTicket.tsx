import React, { useRef, useState } from 'react';
import { Copy, Check, Mail, Scissors, RotateCcw } from 'lucide-react';

interface TearTicketProps {
  email: string;
  holderName: string;
  gujaratiName: string;
  city: string;
}

export const TearTicket: React.FC<TearTicketProps> = ({
  email,
  holderName,
  gujaratiName,
  city,
}) => {
  const [isTorn, setIsTorn] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [copied, setCopied] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isTorn) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isTorn || !dragStartRef.current) return;
    const dx = Math.max(0, e.clientX - dragStartRef.current.x);
    const dy = Math.max(0, e.clientY - dragStartRef.current.y);
    const delta = Math.max(dx, dy);
    if (delta > 6) {
      didDragRef.current = true;
    }
    setDragOffset(Math.min(delta, 48));
    if (delta >= 36) {
      setIsTorn(true);
      setDragOffset(0);
      dragStartRef.current = null;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!isTorn && !didDragRef.current) {
      setIsTorn(true);
    }
    setDragOffset(0);
    dragStartRef.current = null;
    didDragRef.current = false;
  };

  const handleCopyEmail = () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(email).catch(() => {});
      }
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="bg-white border border-[#D9DEE5] rounded-xl overflow-hidden">
      {/* Top Metro Ticket Banner */}
      <div className="bg-[#0B1F3A] text-[#FFD34E] px-5 py-3 flex items-center justify-between gap-3">
        <div className="font-mono text-[11px] font-semibold tracking-widest uppercase">
          AHMEDABAD METRO · TERMINUS PASS
        </div>
        <div className="font-gujarati text-xs font-semibold text-white">
          છેલ્લું સ્ટેશન
        </div>
      </div>

      {/* Main Ticket + Perforated Stub */}
      <div className="flex flex-col sm:flex-row items-stretch">
        {/* Main Ticket Body */}
        <div className="flex-1 p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#5B6B7F]">
                Destination · Passenger
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#0B1F3A] mt-0.5">
                {holderName}
              </h3>
              <div className="font-gujarati text-xs text-[#5B6B7F]">
                {gujaratiName} · {city}
              </div>
            </div>

            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-[#F6F7F9] border border-[#D9DEE5] text-[#0B1F3A] shrink-0">
              ZONE 01
            </span>
          </div>

          <div className="pt-4 border-t border-dashed border-[#D9DEE5]">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#5B6B7F] mb-2">
              Direct Contact Email
            </div>

            {isTorn ? (
              <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-lg bg-[#F6F7F9] border border-[#1F5FBF]">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-[#1F5FBF] hover:underline break-all min-h-[44px]"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg bg-[#0B1F3A] text-[#FFD34E] font-mono text-xs font-semibold hover:bg-[#1F5FBF] hover:text-white transition-colors cursor-pointer touch-manipulation shrink-0"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="p-3 rounded-lg bg-[#F6F7F9] border border-[#D9DEE5] flex items-center justify-between gap-2 text-xs font-mono text-[#5B6B7F]">
                <span>[ EMAIL SEALED · TEAR STUB TO REVEAL ]</span>
              </div>
            )}
          </div>
        </div>

        {/* Perforation Divider + Tearable Stub */}
        <div className="relative sm:w-44 border-t sm:border-t-0 sm:border-l border-dashed border-[#D9DEE5] bg-[#F6F7F9] p-4 sm:p-5 flex flex-col justify-between gap-3">
          {/* Ticket Notches */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -left-2 top-4 w-4 h-4 rounded-full bg-[#F6F7F9] border border-[#D9DEE5]"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -left-2 bottom-4 w-4 h-4 rounded-full bg-[#F6F7F9] border border-[#D9DEE5]"
          />

          <div className="space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#5B6B7F]">
              TICKET STUB
            </div>
            <div className="font-display font-bold text-sm text-[#0B1F3A]">
              {isTorn ? 'Stub Torn' : 'Tear Stub'}
            </div>
            <p className="text-xs text-[#5B6B7F]">
              {isTorn
                ? 'Email unlocked on main pass.'
                : 'Tap or drag stub to reveal email.'}
            </p>
          </div>

          {isTorn ? (
            <button
              type="button"
              onClick={() => setIsTorn(false)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg border border-[#D9DEE5] bg-white text-xs font-mono font-semibold text-[#5B6B7F] hover:text-[#0B1F3A] hover:border-[#0B1F3A] transition-colors cursor-pointer touch-manipulation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (!isTorn) setIsTorn(true);
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{
                transform: `translate(${dragOffset * 0.25}px, ${dragOffset * 0.25}px) rotate(${dragOffset * 0.12}deg)`,
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-lg bg-[#FFD34E] text-[#0B1F3A] border border-[#0B1F3A] font-display font-bold text-xs tracking-wide hover:bg-[#ffe07d] active:scale-[0.98] transition-colors cursor-pointer touch-manipulation select-none"
            >
              <Scissors className="w-4 h-4 shrink-0" />
              <span>Tear Stub</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
