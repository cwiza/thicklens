"use client";
import { useState } from "react";

interface SlideScript {
  slideNumber: number;
  title: string;
  section: string;
  slideContent: string;
  script: string;
  timing: string;
  notes?: string;
}

// ============================================================
// DEMO: ML Platform UX Research — First Checkpoint Presentation
// Based on demo interviews: Marcus Chen, Priya Kapoor, Sofia Andersen
// ============================================================

const sections = [
  {
    name: "Introduction",
    slides: [1, 2, 3],
  },
  {
    name: "Key Themes",
    slides: [4, 5, 6, 7],
  },
  {
    name: "Evidence & Quotes",
    slides: [8, 9],
  },
  {
    name: "Recommendations & Next Steps",
    slides: [10, 11],
  },
];

const slides: SlideScript[] = [
  {
    slideNumber: 1,
    title: "ML Platform UX Research — Early Findings",
    section: "Introduction",
    slideContent: "Title slide with research study name, date, and presenter",
    script:
      "Thanks for having us. Over the next 15 minutes, I'll walk you through early findings from our ML platform UX research. We've been talking to platform engineers, data scientists, and research engineers about their daily experience — where the friction is, what workarounds they've built, and what opportunities we have to make the platform better.",
    timing: "~1 min",
    notes:
      "Set the tone: this is constructive, evidence-based, and actionable. Not a complaint list.",
  },
  {
    slideNumber: 2,
    title: "What We Wanted to Learn",
    section: "Introduction",
    slideContent:
      "Research questions: workflow friction, workaround patterns, support burden, GPU allocation experience",
    script:
      "We designed this study around four questions. First: where do people lose time in their daily workflows? Second: what workarounds have they built, and what does that tell us about unmet needs? Third: how much of the support burden is systemic vs. incidental? And fourth: how does GPU allocation affect everything downstream? These questions came from early signals in support channels and incident reports.",
    timing: "~1.5 min",
    notes:
      "The research questions ground everything that follows. Reference them when presenting evidence.",
  },
  {
    slideNumber: 3,
    title: "Who We Talked To",
    section: "Introduction",
    slideContent:
      "3 participants: Marcus Chen (Platform Engineer), Priya Kapoor (Data Scientist), Sofia Andersen (Research Engineer)",
    script:
      "We've interviewed three participants so far — each representing a different role in the platform ecosystem. Marcus Chen is a senior platform engineer who manages infrastructure and GPU allocation. Priya Kapoor is a senior data scientist running training experiments daily. And Sofia Andersen is a research engineer focused on large-scale training runs. Together, they give us perspectives from infrastructure, experimentation, and research workflows.",
    timing: "~1 min",
  },
  {
    slideNumber: 4,
    title: "Theme: GPU Allocation & Priority Gaming",
    section: "Key Themes",
    slideContent:
      "GPU queue is gamed — everything marked critical. Manual rebalancing takes 4-5 hrs/week. No visibility into job importance.",
    script:
      "The dominant theme across all three participants is GPU allocation friction. Marcus, who manages the allocation system, told us he has 200 'critical' jobs in the queue at any time — because everyone games the priority system. He spends four to five hours a week manually rebalancing allocations. Priya described her GPU experience as 'unpredictable' — she can't plan experiment timelines because she never knows when resources will be available. Sofia said failed experiments mid-run are her biggest frustration because the checkpoint and recovery process is manual and error-prone.",
    timing: "~2 min",
    notes:
      "This is the #1 theme by frequency and impact. All 3 participants surfaced it independently.",
  },
  {
    slideNumber: 5,
    title: "Theme: Documentation Gaps & Onboarding Friction",
    section: "Key Themes",
    slideContent:
      "60% of support requests could be self-service. No single source of truth. New users rely on tribal knowledge.",
    script:
      "Documentation gaps showed up in every interview. Marcus estimated that 60% of the support requests he handles could be solved with better docs or self-service tooling — but nobody has time to build that because they're too busy answering questions. Priya told us she spent her first three weeks just figuring out how to configure experiments, mostly through Slack conversations. Sofia described documentation as 'scattered' — the getting-started guide covers basics but doesn't help with real production workflows.",
    timing: "~2 min",
    notes:
      "Documentation and GPU allocation are independent problems — they can be fixed in parallel.",
  },
  {
    slideNumber: 6,
    title: "Theme: Monitoring Fragmentation & Alert Fatigue",
    section: "Key Themes",
    slideContent:
      "Monitoring split across 3+ systems. 300 alerts/day. Incident correlation takes 20+ minutes.",
    script:
      "Marcus described a monitoring landscape where cluster health, job status, and user metrics live in completely different systems. When something goes down, he has to cross-reference Grafana, Azure Monitor, and a custom dashboard before he can even diagnose the issue. That takes 20 minutes minimum. He gets 300 alerts a day and says maybe five actually need attention. The alert fatigue is real — he's started ignoring most of them, which he knows is dangerous.",
    timing: "~1.5 min",
    notes:
      "This theme connects to GPU allocation — when GPU jobs fail silently, monitoring gaps make recovery slower.",
  },
  {
    slideNumber: 7,
    title: "Theme: Tool Fragmentation & Manual Steps",
    section: "Key Themes",
    slideContent:
      "Researchers context-switch across 5+ tools. Experiment config is copy-paste. No unified workflow.",
    script:
      "Both Priya and Sofia described workflows that require constant context-switching between tools. Priya counts at least five different systems she touches for a single experiment. Sofia said the most frustrating part is that experiment configuration is largely manual — copy-pasting configs, hand-editing YAML files, and mentally tracking which parameters changed between runs. There's no unified workflow that connects experiment design to execution to analysis.",
    timing: "~1.5 min",
  },
  {
    slideNumber: 8,
    title: "Key Quotes — In Their Words",
    section: "Evidence & Quotes",
    slideContent:
      "Verbatim quotes from participants illustrating the core friction points",
    script:
      "Let me share some direct quotes that capture the experience. Marcus said: 'My day is basically Slack whack-a-mole. Same ten questions, every single day.' On GPU allocation: 'When everything is critical, nothing is critical. But I can't just ignore them.' Priya described her experiment workflow: she never knows when resources will be available, so she can't plan. And Sofia said: 'By the time I've figured out what went wrong, I've lost hours of compute time and have to start over.' These aren't edge cases — this is the everyday experience.",
    timing: "~2 min",
    notes:
      "Quotes are the most powerful evidence. Let them land. Don't rush through this slide.",
  },
  {
    slideNumber: 9,
    title: "Cross-Cutting Pattern: The Support Trap",
    section: "Evidence & Quotes",
    slideContent:
      "Platform engineers spend most time on reactive support. Can't invest in systemic fixes. Self-reinforcing cycle.",
    script:
      "There's a cross-cutting pattern we want to highlight. Marcus told us: 'I became a platform engineer to build things, not to be a human FAQ bot. But right now that's basically my job.' The support burden is self-reinforcing — the team can't build self-service tooling because they're too busy answering the same questions. That keeps the support volume high, which keeps them busy. Breaking this cycle is a multiplier — it doesn't just fix support, it frees capacity for every other improvement.",
    timing: "~1.5 min",
  },
  {
    slideNumber: 10,
    title: "Recommendations",
    section: "Recommendations & Next Steps",
    slideContent:
      "Priority 1: Self-service portal & docs. Priority 2: GPU queue transparency. Priority 3: Unified monitoring.",
    script:
      "Based on what we're hearing, we have three recommendations. First: invest in a self-service portal and documentation overhaul. Marcus estimated this alone would give him back half his week, and it's the fastest path to reducing onboarding friction. Second: add transparency to the GPU queue — let users see their position, estimated wait, and actual job priority. This doesn't require changing allocation algorithms, just visibility. Third: unify the monitoring stack. One dashboard, one alert policy, one correlation engine. This is a longer investment but directly impacts incident response time and engineer wellbeing.",
    timing: "~2 min",
    notes:
      "Recommendations are ordered by impact-to-effort ratio, not just impact.",
  },
  {
    slideNumber: 11,
    title: "Next Steps",
    section: "Recommendations & Next Steps",
    slideContent:
      "Continue interviews (target: 8-10). Validate themes with survey. Share detailed findings with platform team.",
    script:
      "We're planning to interview five to seven more participants to strengthen these patterns. We'll also run a short validation survey to check whether these themes hold across a broader population. The detailed findings dashboard is available now — I'll share the link — and we'd love to walk through it with the platform team in more depth. Questions?",
    timing: "~1 min",
  },
];

// ============================================================
// Component
// ============================================================

export default function PresentationScriptClient() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState<number | null>(null);
  const [showFullScript, setShowFullScript] = useState(false);

  const filteredSlides = activeSection
    ? slides.filter((s) => s.section === activeSection)
    : slides;

  const totalTime = slides.reduce((acc, s) => {
    const match = s.timing.match(/(\d+\.?\d*)/);
    return acc + (match ? parseFloat(match[1]) : 0);
  }, 0);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Presentation Script
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Demo: ML Platform UX Research — First Checkpoint | {slides.length}{" "}
          slides | ~{totalTime} minutes
        </p>
      </div>

      {/* View toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setShowFullScript(false)}
          className={`text-xs px-3 py-1.5 rounded-md transition-colors ${!showFullScript ? "bg-blue-100 text-blue-800 font-semibold" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          📋 Slide-by-Slide
        </button>
        <button
          onClick={() => setShowFullScript(true)}
          className={`text-xs px-3 py-1.5 rounded-md transition-colors ${showFullScript ? "bg-blue-100 text-blue-800 font-semibold" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          📄 Full Script
        </button>
      </div>

      {/* Section filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveSection(null)}
          className={`text-xs px-3 py-1.5 rounded-full transition-colors ${!activeSection ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          All Sections
        </button>
        {sections.map((s) => (
          <button
            key={s.name}
            onClick={() =>
              setActiveSection(s.name === activeSection ? null : s.name)
            }
            className={`text-xs px-3 py-1.5 rounded-full transition-colors ${activeSection === s.name ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            {s.name} ({s.slides.length})
          </button>
        ))}
      </div>

      {/* Full script view */}
      {showFullScript ? (
        <div className="space-y-6">
          {filteredSlides.map((slide) => (
            <div
              key={slide.slideNumber}
              className="border border-gray-200 rounded-lg p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">
                  Slide {slide.slideNumber}
                </span>
                <span className="text-xs text-gray-400">{slide.timing}</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {slide.title}
              </h3>
              <p className="text-sm text-gray-500 italic mb-3">
                {slide.slideContent}
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
                  {slide.script}
                </p>
              </div>
              {slide.notes && (
                <div className="mt-3 px-4 py-2 bg-blue-50 border border-blue-100 rounded-md">
                  <p className="text-xs text-blue-700">
                    <span className="font-semibold">💡 Note:</span>{" "}
                    {slide.notes}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        /* Slide-by-slide view */
        <div className="space-y-3">
          {filteredSlides.map((slide) => {
            const isActive = activeSlide === slide.slideNumber;
            return (
              <div
                key={slide.slideNumber}
                className={`border rounded-lg transition-all cursor-pointer ${isActive ? "border-blue-300 shadow-md" : "border-gray-200 hover:border-gray-300"}`}
                onClick={() =>
                  setActiveSlide(isActive ? null : slide.slideNumber)
                }
              >
                <div
                  className={`px-4 py-3 flex items-center justify-between ${isActive ? "bg-blue-50" : "bg-white"}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono px-2 py-1 rounded ${isActive ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600"}`}
                    >
                      {slide.slideNumber}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {slide.title}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">{slide.timing}</span>
                </div>
                {isActive && (
                  <div className="px-4 pb-4 border-t border-blue-100">
                    <p className="text-xs text-gray-500 italic mt-3 mb-3">
                      {slide.slideContent}
                    </p>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
                        {slide.script}
                      </p>
                    </div>
                    {slide.notes && (
                      <div className="mt-3 px-4 py-2 bg-blue-50 border border-blue-100 rounded-md">
                        <p className="text-xs text-blue-700">
                          <span className="font-semibold">💡 Note:</span>{" "}
                          {slide.notes}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
