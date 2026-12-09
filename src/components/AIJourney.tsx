import React, { useState } from 'react';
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
    id: 'genai',
    step: '01',
    title: 'Generative AI',
    shortLabel: 'Generative AI',
    icon: <Brain className="w-4 h-4" />,
    summary:
      'Building software systems that interpret unstructured inputs, reason over context, and return dependable user-facing outputs.',
    architectureNote:
      'Treating AI components as deterministic software modules wrapped in strict validation and clear fallback behavior.',
    appliedIn: ['ResumeAI', 'EnglishUp', 'PitchSlap', 'Brewly'],
  },
  {
    id: 'llms',
    step: '02',
    title: 'Large Language Models (LLMs)',
    shortLabel: 'LLMs',
    icon: <Cpu className="w-4 h-4" />,
    summary:
      'Integrating production LLM APIs into full-stack Python and React TypeScript applications with clear schemas and predictable latency.',
    architectureNote:
      'Selecting inference models based on task complexity, structured output adherence, and response speed.',
    appliedIn: ['ResumeAI', 'EnglishUp', 'PitchSlap', 'Brewly'],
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
    appliedIn: ['PitchSlap', 'ResumeAI', 'EnglishUp'],
  },
  {
    id: 'gemini',
    step: '04',
    title: 'Google Gemini',
    shortLabel: 'Gemini',
    icon: <Layers className="w-4 h-4" />,
    summary:
      'Powering bilingual English learning, satirical startup pitch generation, and venue reasoning with Gemini API.',
    architectureNote:
      'Pairing system-conditioned Gemini requests with verified geospatial metadata and clean React state handling.',
    appliedIn: ['EnglishUp', 'Brewly', 'PitchSlap'],
  },
  {
    id: 'groq',
    step: '05',
    title: 'Groq Inference',
    shortLabel: 'Groq',
    icon: <ShieldCheck className="w-4 h-4" />,
    summary:
      'Using Groq inference with FastAPI and LangChain to score PDF resumes, extract ATS keywords, and return fast structured critiques.',
    architectureNote:
      'Enforcing typed JSON extraction and multi-strategy fallback parsing so UI scorecards remain dependable.',
    appliedIn: ['ResumeAI'],
  },
  {
    id: 'rag',
    step: '06',
    title: 'RAG Concepts',
    shortLabel: 'RAG Concepts',
    icon: <Search className="w-4 h-4" />,
    summary:
      'Grounding model outputs against retrieved document chunks and verified external APIs to prevent hallucinated entities.',
    architectureNote:
      'Enforcing real-world location grounding in Brewly via Google Places metadata and PDF context injection in ResumeAI.',
    appliedIn: ['Brewly', 'ResumeAI'],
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
    title: 'n8n Automation',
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
      className="py-16 sm:py-24 scroll-mt-20 border-t border-[#D9DEE5]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#D9DEE5]">
          <div className="space-y-1">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#C98A00] font-semibold">
              05 · AI Systems Line
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#0B1F3A]">
              AI Journey · <span className="font-gujarati font-bold text-[#5B6B7F]">AI સફર</span>
            </h2>
          </div>

          <p className="text-sm text-[#5B6B7F] max-w-md">
            Tap any station along the AI pipeline to see how prompts, retrieval, and typed schemas work in production.
          </p>
        </div>

        {/* Interactive Pipeline + Inspector */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Station Selector Grid */}
          <div className="lg:col-span-7 bg-white border border-[#D9DEE5] rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#D9DEE5] font-mono text-xs">
              <span className="text-[#0B1F3A] font-semibold uppercase tracking-wider">
                PIPELINE STATIONS
              </span>
              <span className="text-[#5B6B7F]">Tap to inspect</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PIPELINE_NODES.map((node) => {
                const isSelected = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-4 rounded-lg border transition-colors min-h-[72px] cursor-pointer touch-manipulation ${
                      isSelected
                        ? 'bg-[#0B1F3A] text-[#FFD34E] border-[#0B1F3A]'
                        : 'bg-[#F6F7F9] text-[#0B1F3A] border-[#D9DEE5] hover:border-[#1F5FBF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-mono text-[11px] font-bold tracking-wider ${
                          isSelected ? 'text-[#FFD34E]' : 'text-[#1F5FBF]'
                        }`}
                      >
                        STOP {node.step}
                      </span>
                      <span
                        className={`w-7 h-7 rounded flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#FFD34E] text-[#0B1F3A]'
                            : 'bg-white border border-[#D9DEE5] text-[#0B1F3A]'
                        }`}
                      >
                        {node.icon}
                      </span>
                    </div>
                    <div
                      className={`font-display font-bold text-sm sm:text-base ${
                        isSelected ? 'text-white' : 'text-[#0B1F3A]'
                      }`}
                    >
                      {node.shortLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Stage Inspector */}
          <div className="lg:col-span-5 bg-white border border-[#D9DEE5] rounded-xl overflow-hidden">
            <div className="bg-[#0B1F3A] text-[#FFD34E] px-5 py-3 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                STATION {activeNode.step} DETAILS
              </span>
              <span className="text-white">{activeNode.icon}</span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-2xl text-[#0B1F3A]">
                  {activeNode.title}
                </h3>
                <p className="text-sm text-[#5B6B7F] leading-relaxed">
                  {activeNode.summary}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#F6F7F9] border border-[#D9DEE5] space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#1F5FBF] font-semibold">
                  Engineering Principle
                </div>
                <p className="text-xs sm:text-sm text-[#0B1F3A] leading-relaxed">
                  {activeNode.architectureNote}
                </p>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#5B6B7F]">
                  Applied In Production Work
                </div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-display font-bold text-[#0B1F3A]">
                  {activeNode.appliedIn.map((proj, pIdx) => (
                    <React.Fragment key={proj}>
                      <span>{proj}</span>
                      {pIdx < activeNode.appliedIn.length - 1 && (
                        <span className="text-[#1F5FBF]" aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#D9DEE5]">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('projects')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[44px] font-mono text-xs font-bold uppercase tracking-wider text-[#1F5FBF] hover:text-[#0B1F3A] transition-colors"
                >
                  <span>Inspect Shipped AI Projects</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
