import React from 'react';
import { Github, ArrowUpRight, Code2 } from 'lucide-react';
import { GITHUB_REPOS, PERSONAL_INFO } from '../data/portfolioData';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { TextScramble } from './motion/TextScramble';

export const GitHubShowcase: React.FC = () => {
  return (
    <section
      id="github"
      className="relative py-20 sm:py-28 bg-[#05070D] text-[#F8FAFC] border-b border-white/10 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
              <TextScramble text="OPEN SOURCE / CODE" />
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl leading-[1.04] tracking-tight text-[#F8FAFC]">
              Public repositories.
            </h2>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#0B101D] border border-white/15 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 self-start md:self-auto touch-manipulation"
          >
            <Github className="w-4 h-4 shrink-0" />
            <span>github.com/pradipsinh0906-prog</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Repository Cards (real repositories, zero fabricated metrics) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GITHUB_REPOS.map((repo) => (
            <SpotlightCard key={repo.name} className="p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#22D3EE]">
                    <Code2 className="w-4 h-4 shrink-0" />
                    <span>{repo.language}</span>
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC] tracking-tight break-words">
                  {repo.name}
                </h3>

                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  {repo.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10">
                {repo.topics.length > 0 && (
                  <div className="font-mono text-xs text-[#94A3B8]">
                    {repo.topics.join(' · ')}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white hover:brightness-110 font-display font-bold text-xs tracking-wide transition-all whitespace-nowrap shrink-0 touch-manipulation"
                  >
                    <Github className="w-3.5 h-3.5 shrink-0" />
                    <span>View Repository</span>
                  </a>

                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl border border-white/15 bg-[#05070D]/80 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-semibold text-xs transition-colors whitespace-nowrap shrink-0 touch-manipulation"
                    >
                      <span>View Live Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
