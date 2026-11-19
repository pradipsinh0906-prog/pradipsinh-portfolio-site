import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Layout, Network, ShoppingBag, Database, Cpu } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  Terminal: <Terminal className="w-4 h-4" />,
  Layout: <Layout className="w-4 h-4" />,
  Network: <Network className="w-4 h-4" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="surface-dark py-20 sm:py-28 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#F2F0E9]/14"
        >
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5FF45] font-semibold">
              08 · Capabilities &amp; Services
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F2F0E9]">
              How I Help Teams Ship
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#F2F0E9]/68 max-w-md">
            Structured backend systems, Django applications, Magento 2 commerce customizations, and LLM-powered product workflows.
          </p>
        </motion.div>

        {/* Numbered Horizontal Capabilities Ledger (No Repetitive Card Grid) */}
        <div className="mt-8 divide-y divide-[#F2F0E9]/14 border-b border-[#F2F0E9]/14">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start transition-colors hover:bg-[#F2F0E9]/[0.02] px-3 rounded-xl"
            >
              {/* Index Number + Icon */}
              <div className="lg:col-span-4 flex items-center gap-4">
                <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#F2F0E9]/25 group-hover:text-[#C5FF45] transition-colors tabular-nums">
                  {service.number}
                </span>
                <span className="w-9 h-9 rounded-xl bg-[#181A20] border border-[#F2F0E9]/14 text-[#526BFF] group-hover:border-[#C5FF45] group-hover:text-[#C5FF45] flex items-center justify-center shrink-0 transition-colors">
                  {iconMap[service.iconName] || <Terminal className="w-4 h-4" />}
                </span>
                <h3 className="font-display font-bold text-xl text-[#F2F0E9]">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <p className="lg:col-span-5 text-sm sm:text-base text-[#F2F0E9]/72 leading-relaxed">
                {service.description}
              </p>

              {/* Inline Tags */}
              <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#F2F0E9]/60">
                {service.tags.map((tag, tIdx) => (
                  <React.Fragment key={tag}>
                    <span className="group-hover:text-[#F2F0E9] transition-colors">{tag}</span>
                    {tIdx < service.tags.length - 1 && (
                      <span className="text-[#526BFF]">/</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
