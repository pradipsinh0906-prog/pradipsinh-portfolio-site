import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Cpu,
  Brain,
  MessageSquareCode,
  Layers,
  Search,
  ShieldCheck,
  Bot,
  Workflow,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface PipelineNode {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  icon: React.ReactNode;
  summary: string;
  architectureNote: string;
  appliedIn: string[];
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: 'ai',
    step: '01',
    title: 'Artificial Intelligence',
    shortLabel: 'AI Foundations',
    icon: <Brain className="w-4 h-4" />,
    summary:
      'Building software systems that interpret unstructured inputs, reason over context, and return dependable user-facing outputs.',
    architectureNote:
      'Treating AI components as deterministic software modules wrapped in strict validation and graceful fallback behavior.',
    appliedIn: ['AI Resume Reviewer', 'PitchSlap', 'Brewly'],
  },
  {
    id: 'llms',
    step: '02',
    title: 'Large Language Models',
    shortLabel: 'LLMs (Gemini / Groq)',
    icon: <Cpu className="w-4 h-4" />,
    summary:
      'Integrating Gemini API and ultra-fast Groq-hosted Llama inference into full-stack Python and React TypeScript applications.',
    architectureNote:
      'Selecting inference providers based on latency budgets, structured output adherence, and predictable API cost profiles.',
    appliedIn: ['AI Resume Reviewer', 'PitchSlap', 'Brewly'],
  },
  {
    id: 'prompt-engineering',
    step: '03',
    title: 'Prompt Engineering',
    shortLabel: 'Prompt Engineering',
    icon: <MessageSquareCode className="w-4 h-4" />,
    summary:
      'Designing system instructions, few-shot schema examples, and persona conditioning for consistent generation.',
    architectureNote:
      'Separating static behavioral constraints from dynamic runtime context to reduce variance across completions.',
    appliedIn: ['PitchSlap', 'AI Resume Reviewer'],
  },
  {
    id: 'ai-apps',
    step: '04',
    title: 'AI Application Development',
    shortLabel: 'AI App Engineering',
    icon: <Layers className="w-4 h-4" />,
    summary:
      'Connecting LLM reasoning with real frontend UX, PDF parsing, and live geospatial APIs rather than bare chat windows.',
    architectureNote:
      'Combining PyPDF2 extraction, React state orchestration, and real-time Places lookups into practical end-user products.',
    appliedIn: ['AI Resume Reviewer', 'Brewly', 'PitchSlap'],
  },
  {
    id: 'rag',
    step: '05',
    title: 'RAG Concepts',
    shortLabel: 'RAG Concepts',
    icon: <Search className="w-4 h-4" />,
    summary:
      'Grounding model outputs against retrieved document chunks and verified external APIs to prevent hallucinated entities.',
    architectureNote:
      'Enforcing real-world location grounding in Brewly via Google Places metadata and PDF context injection in AI Resume Reviewer.',
    appliedIn: ['Brewly', 'AI Resume Reviewer'],
  },
  {
    id: 'pydantic',
    step: '06',
    title: 'Pydantic / Structured Outputs',
    shortLabel: 'Structured Outputs',
    icon: <ShieldCheck className="w-4 h-4" />,
    summary:
      'Guaranteeing typed JSON payloads and multi-strategy fallback parsing so UI scorecards and downstream pipelines never crash.',
    architectureNote:
      'Schema validation with regex fallback extraction turns unpredictable LLM strings into reliable structured data.',
    appliedIn: ['AI Resume Reviewer'],
  },
  {
    id: 'agents',
    step: '07',
    title: 'AI Agents',
    shortLabel: 'AI Agents',
    icon: <Bot className="w-4 h-4" />,
    summary:
      'Designing multi-step tool-calling reasoning chains where models decide when to parse, query APIs, or synthesize results.',
    architectureNote:
      'Decomposing complex workflows into verifiable tool invocations with explicit state checkpoints.',
    appliedIn: ['Applied R&D Workflows'],
  },
  {
    id: 'n8n',
    step: '08',
    title: 'AI Automation (n8n)',
    shortLabel: 'n8n Automation',
    icon: <Workflow className="w-4 h-4" />,
    summary:
      'Orchestrating event-driven webhooks, API integrations, and automated LLM processing pipelines with n8n workflows.',
    architectureNote:
      'Bridging backend REST services, notifications, and database triggers cleanly with visual workflow automation.',
    appliedIn: ['Backend & Webhook Pipelines'],
  },
];

export const AIJourney: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(PIPELINE_NODES[0].id);
  const activeNode =
    PIPELINE_NODES.find((node) => node.id === activeId) ?? PIPELINE_NODES[0];

  return (
    <section
      id="ai-journey"
      className="surface-light py-20 sm:py-28 scroll-mt-24 sm:scroll-mt-28 border-y border-[#101114]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#101114]/14"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#526BFF] font-semibold block">
              05 · AI &amp; Automation Pipeline
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#101114]">
              From Raw Prompts to Structured Systems
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#101114]/70 max-w-md">
            Select any stage in the pipeline diagram below to inspect how I architect, validate, and ship applied AI capabilities.
          </p>
        </motion.div>

        {/* Interactive Futuristic Pipeline Diagram + Active Node Inspector */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Connected Interactive Pipeline Schematic */}
          <div className="lg:col-span-7 rounded-3xl bg-[#101114] text-[#F2F0E9] p-6 sm:p-8 border border-[#101114] shadow-xl">
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#F2F0E9]/12 text-xs font-mono">
              <span className="text-[#C5FF45] font-semibold uppercase tracking-wider">
                Interactive AI Architecture Graph
              </span>
              <span className="text-[#F2F0E9]/55">Click node to inspect</span>
            </div>

            {/* Connected Nodes Schematic */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 relative">
              {PIPELINE_NODES.map((node, idx) => {
                const isSelected = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    onMouseEnter={() => setActiveId(node.id)}
                    className={`group relative text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#C5FF45] text-[#101114] border-[#C5FF45]'
                        : 'bg-[#17191F] text-[#F2F0E9] border-[#F2F0E9]/12 hover:border-[#526BFF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`font-mono text-[11px] font-bold tracking-wider ${
                          isSelected ? 'text-[#101114]/75' : 'text-[#526BFF]'
                        }`}
                      >
                        NODE {node.step}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#101114] text-[#C5FF45]'
                            : 'bg-[#101114] text-[#526BFF] group-hover:text-[#C5FF45]'
                        }`}
                      >
                        {node.icon}
                      </span>
                    </div>

                    <div className="font-display font-bold text-base leading-snug">
                      {node.shortLabel}
                    </div>

                    {/* Subtle directional indicator connecting nodes */}
                    {idx < PIPELINE_NODES.length - 1 && (
                      <div
                        className={`mt-2 flex items-center gap-1 font-mono text-[10px] ${
                          isSelected ? 'text-[#101114]/75' : 'text-[#F2F0E9]/45'
                        }`}
                      >
                        <span>→ feeds Stage 0{idx + 2}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Node Architecture Inspector */}
          <div className="lg:col-span-5 rounded-3xl bg-[#FAF8F3] border border-[#101114]/15 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#101114]/12">
              <span className="font-mono text-xs uppercase tracking-widest text-[#526BFF] font-bold">
                Stage {activeNode.step} Inspector
              </span>
              <span className="w-9 h-9 rounded-xl bg-[#101114] text-[#C5FF45] flex items-center justify-center shrink-0">
                {activeNode.icon}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#101114]">
                {activeNode.title}
              </h3>
              <p className="text-sm sm:text-base text-[#101114]/80 leading-relaxed">
                {activeNode.summary}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F2F0E9] border border-[#101114]/12 space-y-1.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#526BFF] font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Engineering Principle</span>
              </div>
              <p className="text-xs sm:text-sm text-[#101114]/82 leading-relaxed">
                {activeNode.architectureNote}
              </p>
            </div>

            <div className="pt-2 space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#101114]/55">
                Applied In Production Work
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-display font-bold text-[#101114]">
                {activeNode.appliedIn.map((proj, pIdx) => (
                  <React.Fragment key={proj}>
                    <span>{proj}</span>
                    {pIdx < activeNode.appliedIn.length - 1 && (
                      <span className="text-[#526BFF]">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#101114]/12 flex items-center justify-between">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#526BFF] hover:text-[#101114] transition-colors"
              >
                <span>Inspect Shipped AI Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
