import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Download,
  Eye,
  Globe,
  RefreshCw,
  Layers,
  Server,
  Sparkles,
  Smartphone,
  MessageCircle,
  Mail,
  Linkedin,
} from 'lucide-react';
import { CLIENT_SERVICES, PERSONAL_INFO } from '../data/portfolioData';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { MagneticWrap } from './motion/MagneticButton';
import { TextScramble } from './motion/TextScramble';

interface ServicesProps {
  onOpenResume: () => void;
}

const SERVICE_ICONS = [Globe, RefreshCw, Layers, Server, Sparkles, Smartphone] as const;

export const Services: React.FC<ServicesProps> = ({ onOpenResume }) => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-[#070A14] text-[#F8FAFC] border-b border-white/10 scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_30%_20%,rgba(139,92,246,0.16),transparent_55%),radial-gradient(ellipse_at_80%_80%,rgba(6,182,212,0.15),transparent_55%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* Services Grid Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
              <TextScramble text="CLIENT SERVICES / OFFERINGS" />
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl leading-[1.04] tracking-tight text-[#F8FAFC]">
              Built to win clients &amp; ship reliably.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-md leading-[1.65]">
            Focused engineering across business websites, full-stack custom web apps, Python/Django systems, AI integrations, and Android apps.
          </p>
        </div>

        {/* Six Services with Animated Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CLIENT_SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <SpotlightCard
                key={service.number}
                className="group p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.08 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#06B6D4]/20 border border-[#22D3EE]/35 flex items-center justify-center text-[#22D3EE] shrink-0"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>

                    <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#F8FAFC] tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#94A3B8] leading-[1.65]">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 font-mono text-[11px] text-[#22D3EE]">
                  {service.scope}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Big Conversion CTA Banner */}
        <div className="rounded-2xl p-[1px] aurora-border-glow shadow-[0_24px_64px_rgba(139,92,246,0.22)]">
          <div className="rounded-2xl bg-[#05070D]/95 p-7 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#F59E0B]">
                START A PROJECT
              </div>
              <h3 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#F8FAFC] leading-[1.06]">
                Have an idea?{' '}
                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] to-[#F59E0B] bg-clip-text text-transparent">
                  Let&apos;s make it real.
                </span>
              </h3>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-[1.7]">
                From business websites to AI-powered applications, I help turn ideas into practical digital products.
              </p>

              {/* Direct Conversion Quick Channels: Start a Project, WhatsApp, Email, LinkedIn + Resume */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <MagneticWrap>
                  <a
                    href="#contact"
                    onClick={scrollToContact}
                    className="group/cta inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white hover:brightness-110 font-display font-bold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 touch-manipulation active:scale-[0.98]"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transform-none" />
                  </a>
                </MagneticWrap>

                <a
                  href={PERSONAL_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl bg-[#0B101D] border border-white/15 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 touch-manipulation"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 text-[#22D3EE]" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl bg-[#0B101D] border border-white/15 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 touch-manipulation"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#8B5CF6]" />
                  <span>Email</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl bg-[#0B101D] border border-white/15 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 touch-manipulation"
                >
                  <Linkedin className="w-4 h-4 shrink-0 text-[#22D3EE]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Resume Preview & Download Cluster */}
            <div className="flex flex-wrap lg:flex-col items-stretch gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#0B101D] border border-white/15 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap cursor-pointer touch-manipulation"
              >
                <Eye className="w-4 h-4 shrink-0" />
                <span>Preview Resume</span>
              </button>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Pradipsinh_Jadeja_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl border border-white/10 text-[#94A3B8] hover:border-[#8B5CF6] hover:text-[#F8FAFC] font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap touch-manipulation"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
