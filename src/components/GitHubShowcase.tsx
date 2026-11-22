import React from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, Code2, ArrowUpRight } from 'lucide-react';
import { GITHUB_REPOS, PERSONAL_INFO } from '../data/portfolioData';

export const GitHubShowcase: React.FC = () => {
  return (
    <section
      id="github"
      className="surface-light py-20 sm:py-28 scroll-mt-24 sm:scroll-mt-28 border-y border-[#101114]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Code-Inspired Monograph Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#101114]/14"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#526BFF] font-semibold block">
              07 · GitHub &amp; Open Source
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#101114]">
              Source Code &amp; Repositories
            </h2>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#101114] text-[#F2F0E9] font-mono text-xs font-semibold hover:bg-[#526BFF] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <Github className="w-4 h-4 text-[#C5FF45]" />
            <span>@pradipsinh0906-prog</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Repository Showcase Columns */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {GITHUB_REPOS.map((repo, idx) => (
            <motion.article
              key={repo.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="editorial-card-light rounded-2xl p-6 sm:p-7 h-full min-w-0 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4 min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#101114] text-[#C5FF45] flex items-center justify-center shrink-0">
                    <Code2 className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#526BFF]">
                    {repo.language}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-[#101114] break-words">
                  {repo.name}
                </h3>

                <p className="text-sm text-[#101114]/75 leading-relaxed">{repo.description}</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#101114]/10 min-w-0">
                {repo.topics.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#101114]/65">
                    {repo.topics.map((topic, tIdx) => (
                      <React.Fragment key={topic}>
                        <span>{topic}</span>
                        {tIdx < repo.topics.length - 1 && (
                          <span className="text-[#101114]/25">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full bg-[#101114] text-[#F2F0E9] text-xs font-semibold hover:bg-[#526BFF] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Repository</span>
                  </a>

                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full border border-[#101114]/20 text-[#101114] text-xs font-semibold hover:border-[#526BFF] hover:text-[#526BFF] transition-colors whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
