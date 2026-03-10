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
  flags?: string[];
}

// ============================================================
// FLAGS — Issues to review before presenting
// ============================================================
const presentationFlags = [
  {
    severity: "high" as const,
    slide: 20,
    issue: "Slide marked 'NOT FINISHED YET / Mock content'",
    suggestion:
      "Finalize design goals before presenting — if they're aspirational, say so explicitly on the slide or remove the slide.",
  },
  {
    severity: "high" as const,
    slide: null as number | null,
    issue: "No closing or next-steps slide in 19–38 range",
    suggestion:
      "The presentation ends on 'Other Signals' (slide 38) — which feels abrupt. Consider adding a brief 'What's Next' or 'Questions?' slide, or plan a verbal close.",
  },
  {
    severity: "medium" as const,
    slide: 33,
    issue: "Theme order disruption — GPU scarcity slide appears after Learning Curve",
    suggestion:
      "Slide 33 (Fuhui GPU detail) sits between Learning Curve and Support Models in the deck. The script handles the transition, but consider reordering slides 31–33 to keep GPU content together.",
  },
  {
    severity: "medium" as const,
    slide: 35,
    issue: "Tooling & Workflow has only 1 slide — thin vs. other themes",
    suggestion:
      "GPU Scarcity gets 4 slides, Learning Curve gets 4, but Tooling gets 1. Either add a second tooling slide or frame it as an emerging theme with less data so far.",
  },
  {
    severity: "low" as const,
    slide: null as number | null,
    issue: "No 'why this matters to you' framing for dev/PM audience",
    suggestion:
      "The opening script addresses this verbally, but consider adding a slide that frames what's at stake — e.g., 'researcher friction → slower model delivery → slower product iteration.'",
  },
  {
    severity: "low" as const,
    slide: 32,
    issue: "Jessica Rich's feedback not yet reflected in the deck",
    suggestion:
      "Jessica commented that docs gaps should be framed by when they occur in the research workflow (onboarding vs. mid-experiment vs. debugging). Consider restructuring the docs content accordingly.",
  },
];

// ============================================================
// SLIDES 19–38 — Sequential presentation order
// ============================================================
const slides: SlideScript[] = [
  // --- Introduction (slides 19–23, ~2.5 min) ---
  {
    slideNumber: 19,
    title: "Orange Research — Understanding the Problem",
    section: "Introduction",
    slideContent:
      "Team intro: PM (Chris Lauren, Manash Goswami, Yina Arenas, Tetyana Sych), Design (Su He, Chip Baker, Quirine van Walt Meijer), Research (Jessica Rich)",
    script:
      "Thanks everyone — Manash invited us to share early findings from our customer research, and we were excited to bring this to you. I'm Chip from Design. Over the next 15 minutes I'll walk you through what we're hearing from researchers who use Orange every day — and why it matters for where the platform goes next.",
    timing: "~30s",
  },
  {
    slideNumber: 20,
    title: "Goals",
    section: "Introduction",
    slideContent:
      "Four design goals: Frictionless insight to action, Progressive clarity, Quality is craft, Build the best platform for research",
    script:
      "These are our north stars — aspirational, not final. They frame how we evaluate what we hear from customers. We're not designing features yet; we're establishing the lens we'll design through.",
    timing: "~30s",
    flags: [
      "Slide marked 'NOT FINISHED YET' — finalize or present as aspirational.",
    ],
  },
  {
    slideNumber: 21,
    title: "Customer Research Goal",
    section: "Introduction",
    slideContent:
      "Understand and reduce the friction that slows advanced 1P researchers' ability to experiment, invent, and transition new model capabilities into products.",
    script:
      "The key phrase is 'without eroding the deep, code-first research power Orange provides.' We're not simplifying the platform — we're removing the friction around it. The researchers we talked to are sophisticated. They want power, not guardrails.",
    timing: "~30s",
  },
  {
    slideNumber: 22,
    title: "Approach",
    section: "Introduction",
    slideContent:
      "Three-phase approach: determine the customer, understand problems, consider concepts. Target: 1P researchers and ML engineers across M365, GitHub Platform, Excel.",
    script:
      "We're in the 'understand problems' phase. This isn't a satisfaction survey — we're doing deep 1:1 interviews, 30 to 60 minutes each, with researchers and ML engineers across M365, GitHub, and Excel teams. We're listening for patterns in how they work, where they get stuck, and what they've had to build around.",
    timing: "~30s",
  },
  {
    slideNumber: 23,
    title: "Who We're Learning From",
    section: "Introduction",
    slideContent:
      "Participant list: Elsie Nallipogu, Avi Arora, Wen Xiao, Vu Le, Yufan Huang, Shengjie Ma, Shubham Tripathi, Fuhui Fang, Karthik Mohan, Julia Gong",
    script:
      "These are real people doing model training and fine-tuning on Orange every day. The patterns we're about to show you aren't cherry-picked — they surfaced consistently across participants regardless of team or research focus.",
    timing: "~30s",
  },

  // --- Key Insight (slides 24–25, ~1.5 min) ---
  {
    slideNumber: 24,
    title: "Researcher Expectations",
    section: "Key Insight",
    slideContent:
      "Researchers have the same expectations of Orange as they do for 3rd party products.",
    script:
      "This is the framing that changes everything. Our researchers hold Orange to the same bar as Azure, AWS, or any external product they've used. So when something breaks, when documentation is missing, or when a workflow is clunky — they don't think 'well, it's an internal tool.' They experience it as a product failure. That expectation gap drives most of the friction we'll talk about.",
    timing: "~45s",
    notes: "This is the 'aha moment' — pause after saying it and let it land.",
  },
  {
    slideNumber: 25,
    title: '"We Feel Like We Are Your Testers" — Elsie',
    section: "Key Insight",
    slideContent:
      "Elsie Nallipogu quote and bio — VP of Software Engineering, CoreAI, leads teams on AI platforms, LLM infrastructure, and GPU compute planning.",
    script:
      "Elsie is a VP in CoreAI — her teams use Orange heavily. This quote captures the core tension: her engineers feel like they're testing the platform rather than being supported by it. She's not describing edge cases — she's describing the everyday experience of her teams. This is constructive feedback, and it tells us we have a real opportunity to close that gap.",
    timing: "~45s",
    notes:
      "Frame carefully — powerful but could feel harsh. Emphasize it's constructive.",
  },

  // --- Themes Overview (slides 26–27, ~1 min) ---
  {
    slideNumber: 26,
    title: "Themes",
    section: "Themes Overview",
    slideContent:
      "Three themes: 01 Ongoing learning curve, 02 Launching and monitoring jobs (GPU scarcity), 03 Support model and communication",
    script:
      "From the interviews, three themes emerged clearly. What's striking is these aren't feature requests — they're structural friction points. The common thread: researchers spend more time managing the platform than doing research. That's the core problem.",
    timing: "~30s",
  },
  {
    slideNumber: 27,
    title: "Early Picture",
    section: "Themes Overview",
    slideContent:
      "Caveat: these are early signals, not final conclusions. Themes show up regardless of role or research type — suggesting structural issues.",
    script:
      "Quick caveat — we're early. But the consistency gives us confidence. These themes showed up in every interview, regardless of team, role, or research type. That tells us we're looking at structural issues in the platform, not individual complaints.",
    timing: "~30s",
  },

  // --- GPU Scarcity, part 1 (slides 28–30, ~2 min) ---
  {
    slideNumber: 28,
    title: "GPU Scarcity & Related Problems",
    section: "GPU Scarcity",
    slideContent:
      "Section header — Theme: Launching and monitoring jobs / GPU scarcity",
    script: "Let's start with the most prominent theme.",
    timing: "~10s",
  },
  {
    slideNumber: 29,
    title: "GPU Scarcity — Quotes",
    section: "GPU Scarcity",
    slideContent:
      "GPU allocation unpredictability is the single largest productivity blocker. Quotes from Avi Arora and Shubham Tripathi.",
    script:
      "These quotes tell the story. Avi described experiments that should take days stretching into weeks because of allocation windows he can't predict. Shubham plans his entire work schedule around when GPUs might become available. This isn't an inconvenience — it's the single largest productivity blocker we heard across every interview.",
    timing: "~45s",
    notes:
      "Let the quotes on screen do the heavy lifting — you're adding context.",
  },
  {
    slideNumber: 30,
    title: "GPU Scarcity — Fuhui's Context",
    section: "GPU Scarcity",
    slideContent:
      "Fuhui Fang bio — applied scientist, DevDiv Code AI, works on Next Edit Suggestion for VS Code, fine-tunes OpenAI and open-source models on Orange.",
    script:
      "Fuhui works on Next Edit Suggestion for VS Code — fine-tuning models that power GitHub Copilot. Her experience shows how GPU scarcity cascades: she's developed elaborate timing and monitoring workarounds just to get compute time, and that overhead directly takes away from her research.",
    timing: "~30s",
  },

  // --- Learning Curve / Docs (slides 31–32, ~1.5 min) ---
  {
    slideNumber: 31,
    title: "Ongoing Learning Curve",
    section: "Learning Curve, Docs & Support",
    slideContent:
      "Section header — Theme: Ongoing learning curve. Engineers become 'platform archaeologists' — digging through old chats, relying on peers, creating custom scripts.",
    script:
      "The second theme is the ongoing learning curve — and I want to stress 'ongoing.' This isn't just an onboarding problem. Even experienced researchers become what we're calling 'platform archaeologists,' digging through old Teams chats and asking around to figure out how things work.",
    timing: "~30s",
  },
  {
    slideNumber: 32,
    title: "Documentation Gaps — Quotes",
    section: "Learning Curve, Docs & Support",
    slideContent:
      "Quotes from Yufan Huang and Avi Arora about documentation failures.",
    script:
      "Yufan and Avi's experiences illustrate what happens when documentation fails. Researchers shift from experimentation mode into troubleshooting mode. The cost isn't just the time lost — it's the context-switching that breaks their flow and slows down entire research cycles.",
    timing: "~45s",
  },

  // --- GPU Scarcity, part 2 (slide 33, ~30s) ---
  {
    slideNumber: 33,
    title: "GPU Scarcity — Fuhui (Detail)",
    section: "GPU Scarcity",
    slideContent:
      "Fuhui Fang extended context — strategies around GPU scarcity in high-demand R&D.",
    script:
      "Coming back to GPU scarcity for a moment — the workarounds Fuhui and others describe — timing submissions, monitoring queues, defensively hoarding resources — have essentially become a shadow workflow. Managing compute has become a job in itself.",
    timing: "~30s",
    flags: [
      "This slide interrupts theme flow — appears after Learning Curve. Consider reordering to keep GPU slides together.",
    ],
  },

  // --- Support Models (slide 34, ~30s) ---
  {
    slideNumber: 34,
    title: "Support Models",
    section: "Learning Curve, Docs & Support",
    slideContent:
      "Section header — Theme: Support model and communication. Social workarounds required.",
    script:
      "Building on that — when documentation fails, researchers fall back on social networks: Teams channels, asking colleagues, searching old threads. That works if you've been around long enough to have those connections. If you're new, you're stuck.",
    timing: "~30s",
  },

  // --- Tooling & Workflow (slide 35, ~1 min) ---
  {
    slideNumber: 35,
    title: "Tooling and Workflow — Quotes",
    section: "Tooling & Workflow",
    slideContent:
      "Core tools are fragmented and poorly integrated. Quotes from Wen Xiao and Vu Le.",
    script:
      "Tooling friction showed up across interviews too. Core tools are essential but fragmented — researchers juggle multiple dashboards, custom scripts, and manual workarounds daily. Wen and Vu describe a workflow where even basic tasks like monitoring a running job require cobbling together multiple tools. Small improvements here — centralized notifications, a unified job view — could have outsized impact.",
    timing: "~60s",
    flags: [
      "Only 1 slide for this theme — feels thin vs. GPU (4 slides) and Learning Curve (4 slides). Consider adding evidence or framing as emerging.",
    ],
  },

  // --- Shengjie / Docs (slide 36, ~45s) ---
  {
    slideNumber: 36,
    title: '"The Documentation Is Highly Insufficient" — Shengjie',
    section: "Learning Curve, Docs & Support",
    slideContent:
      "Shengjie Ma bio and context — newcomer, ~1-2 months on Orange, highlights documentation gaps.",
    script:
      "Shengjie is our clearest newcomer perspective — about two months on Orange. His direct assessment shows what the ramp-up experience feels like when you don't yet have the social network to fall back on. The gap between 'highly insufficient' documentation and no established support network is where new researchers get lost.",
    timing: "~45s",
  },

  // --- Other Signals (slides 37–38, ~1 min) ---
  {
    slideNumber: 37,
    title: "Other Signals",
    section: "Other Signals",
    slideContent: "Section header slide",
    script:
      "Beyond the three core themes, one signal is worth calling out specifically.",
    timing: "~10s",
  },
  {
    slideNumber: 38,
    title: "OpenAI Experience — Shubham",
    section: "Other Signals",
    slideContent:
      "Shubham Tripathi identifies capability gaps based on OpenAI onsite experience: integrated Slack notifications, chatbot debugging, self-serve diagnostics.",
    script:
      "Shubham spent time onsite at OpenAI and can compare directly. The capabilities he points to — integrated notifications, chatbot-assisted debugging, self-serve diagnostics — aren't theoretical. They exist in production today. That's a useful benchmark: the problems our researchers face aren't inevitable. Other platforms have solved them. And that's a hopeful note to end on — because it means solutions are within reach. Thank you — I'm happy to take questions.",
    timing: "~45s",
    notes:
      "This is your closer. Land it with confidence. The OpenAI comparison gives the audience a concrete 'what good looks like' and leaves them with forward momentum.",
  },
];

// ============================================================
// Sections — groups for visual organization
// ============================================================
const sections = [
  { id: "introduction", label: "Introduction", slides: [19, 20, 21, 22, 23] },
  { id: "key-insight", label: "Key Insight", slides: [24, 25] },
  { id: "themes-overview", label: "Themes Overview", slides: [26, 27] },
  { id: "gpu-scarcity", label: "GPU Scarcity", slides: [28, 29, 30, 33] },
  {
    id: "learning-curve",
    label: "Learning Curve, Docs & Support",
    slides: [31, 32, 34, 36],
  },
  { id: "tooling", label: "Tooling & Workflow", slides: [35] },
  { id: "other-signals", label: "Other Signals", slides: [37, 38] },
];

function getSectionColor(sectionId: string): string {
  const colors: Record<string, string> = {
    introduction: "border-blue-400 bg-blue-50",
    "key-insight": "border-amber-400 bg-amber-50",
    "themes-overview": "border-purple-400 bg-purple-50",
    "gpu-scarcity": "border-red-400 bg-red-50",
    "learning-curve": "border-orange-400 bg-orange-50",
    tooling: "border-indigo-400 bg-indigo-50",
    "other-signals": "border-gray-400 bg-gray-50",
  };
  return colors[sectionId] || "border-gray-300 bg-gray-50";
}

function getSectionBadgeColor(sectionId: string): string {
  const colors: Record<string, string> = {
    introduction: "bg-blue-100 text-blue-800",
    "key-insight": "bg-amber-100 text-amber-800",
    "themes-overview": "bg-purple-100 text-purple-800",
    "gpu-scarcity": "bg-red-100 text-red-800",
    "learning-curve": "bg-orange-100 text-orange-800",
    tooling: "bg-indigo-100 text-indigo-800",
    "other-signals": "bg-gray-100 text-gray-800",
  };
  return colors[sectionId] || "bg-gray-100 text-gray-700";
}

function getFlagColor(severity: string): string {
  if (severity === "high") return "bg-red-50 border-red-300 text-red-800";
  if (severity === "medium")
    return "bg-amber-50 border-amber-300 text-amber-800";
  return "bg-blue-50 border-blue-300 text-blue-800";
}

function getFlagIcon(severity: string): string {
  if (severity === "high") return "🔴";
  if (severity === "medium") return "🟡";
  return "🔵";
}

export default function PresentationScriptClient() {
  const [activeSlide, setActiveSlide] = useState<number | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(sections.map((s) => s.id))
  );
  const [showFullScript, setShowFullScript] = useState(false);
  const [showFlags, setShowFlags] = useState(true);

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  };

  const expandAll = () =>
    setExpandedSections(new Set(sections.map((s) => s.id)));
  const collapseAll = () => setExpandedSections(new Set());

  // Build full script in slide-number order
  const orderedSlides = [...slides].sort(
    (a, b) => a.slideNumber - b.slideNumber
  );
  const totalTime = "~15 min";

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">🎤</span>
          <h1 className="text-2xl font-bold text-gray-900">
            Presentation Script
          </h1>
        </div>
        <p className="text-gray-600 text-sm">
          Orange Research — First Checkpoint | Slides 19–38 |{" "}
          <span className="font-semibold">{totalTime}</span>
        </p>
        <p className="text-gray-500 text-xs mt-1">
          Audience: Devs & PMs (first exposure) · {slides.length} slides · 7
          sections
        </p>
      </div>

      {/* Timing breakdown */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
          ⏱ Timing Breakdown
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div>
            <span className="text-gray-500">Introduction:</span>{" "}
            <span className="font-medium">~2.5 min</span>
          </div>
          <div>
            <span className="text-gray-500">Key Insight:</span>{" "}
            <span className="font-medium">~1.5 min</span>
          </div>
          <div>
            <span className="text-gray-500">Themes Overview:</span>{" "}
            <span className="font-medium">~1 min</span>
          </div>
          <div>
            <span className="text-gray-500">GPU Scarcity:</span>{" "}
            <span className="font-medium">~2.5 min</span>
          </div>
          <div>
            <span className="text-gray-500">Learning & Support:</span>{" "}
            <span className="font-medium">~3 min</span>
          </div>
          <div>
            <span className="text-gray-500">Tooling:</span>{" "}
            <span className="font-medium">~1 min</span>
          </div>
          <div>
            <span className="text-gray-500">Other Signals:</span>{" "}
            <span className="font-medium">~1 min</span>
          </div>
          <div>
            <span className="text-gray-500">Buffer/Q&A:</span>{" "}
            <span className="font-medium">~2.5 min</span>
          </div>
        </div>
      </div>

      {/* Flags Section */}
      {showFlags && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-gray-800">
              🚩 Issues to Review ({presentationFlags.length})
            </div>
            <button
              onClick={() => setShowFlags(false)}
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              Hide
            </button>
          </div>
          <div className="space-y-2">
            {presentationFlags.map((flag, i) => (
              <div
                key={i}
                className={`flex items-start gap-2 px-3 py-2 rounded-lg border text-xs ${getFlagColor(flag.severity)}`}
              >
                <span className="flex-shrink-0 mt-0.5">
                  {getFlagIcon(flag.severity)}
                </span>
                <div>
                  <span className="font-semibold">
                    {flag.slide ? `Slide ${flag.slide}: ` : ""}
                    {flag.issue}
                  </span>
                  <span className="text-gray-600"> — {flag.suggestion}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {!showFlags && (
        <button
          onClick={() => setShowFlags(true)}
          className="text-xs text-gray-400 hover:text-gray-600 mb-6 block"
        >
          Show flags ({presentationFlags.length})
        </button>
      )}

      {/* View Toggle */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => setShowFullScript(false)}
          className={`text-xs px-3 py-1.5 rounded-md transition-colors ${!showFullScript ? "bg-orange-100 text-orange-800 font-semibold" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          📋 Slide Cards
        </button>
        <button
          onClick={() => setShowFullScript(true)}
          className={`text-xs px-3 py-1.5 rounded-md transition-colors ${showFullScript ? "bg-orange-100 text-orange-800 font-semibold" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          📖 Full Script
        </button>
        {!showFullScript && (
          <>
            <button
              onClick={expandAll}
              className="text-xs px-3 py-1.5 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="text-xs px-3 py-1.5 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
            >
              Collapse All
            </button>
          </>
        )}
      </div>

      {/* ============ FULL SCRIPT VIEW ============ */}
      {showFullScript && (
        <div className="space-y-6 mb-12">
          <p className="text-xs text-gray-500 italic">
            Read top-to-bottom in slide order. Timing markers shown for pacing.
          </p>
          {orderedSlides.map((slide, idx) => {
            const prevSlide = idx > 0 ? orderedSlides[idx - 1] : null;
            const sectionChanged =
              !prevSlide || prevSlide.section !== slide.section;
            const sectionObj = sections.find((s) =>
              s.slides.includes(slide.slideNumber)
            );
            return (
              <div key={slide.slideNumber}>
                {sectionChanged && (
                  <div className="flex items-center gap-2 pt-4 pb-1 border-t border-gray-200 first:border-0 first:pt-0">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold ${getSectionBadgeColor(sectionObj?.id || "")}`}
                    >
                      {slide.section}
                    </span>
                  </div>
                )}
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-14 text-right">
                    <span className="text-xs font-mono text-gray-400">
                      [{slide.slideNumber}]
                    </span>
                    <div className="text-[10px] text-gray-400">
                      {slide.timing}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-gray-500 mb-1">
                      {slide.title}
                    </div>
                    <p className="text-sm text-gray-800 leading-relaxed">
                      {slide.script}
                    </p>
                    {slide.notes && (
                      <p className="text-xs text-gray-400 italic mt-1">
                        �� {slide.notes}
                      </p>
                    )}
                    {slide.flags &&
                      slide.flags.map((f, fi) => (
                        <p key={fi} className="text-xs text-amber-600 mt-1">
                          ⚠️ {f}
                        </p>
                      ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ============ CARD VIEW ============ */}
      {!showFullScript && (
        <>
          {/* Jump Nav */}
          <div className="flex flex-wrap gap-1.5 mb-8">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#section-${section.id}`}
                className={`text-xs px-2.5 py-1 rounded-full transition-colors ${getSectionBadgeColor(section.id)} hover:opacity-80`}
              >
                {section.label}
              </a>
            ))}
          </div>

          {/* Sections */}
          <div className="space-y-6">
            {sections.map((section) => {
              const sectionSlides = section.slides
                .map((num) => slides.find((s) => s.slideNumber === num))
                .filter(Boolean) as SlideScript[];
              const isExpanded = expandedSections.has(section.id);

              return (
                <div key={section.id} id={`section-${section.id}`}>
                  {/* Section Header */}
                  <button
                    onClick={() => toggleSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border-l-4 ${getSectionColor(section.id)} hover:opacity-90 transition-opacity`}
                  >
                    <span className="text-sm font-mono text-gray-400">
                      {isExpanded ? "▾" : "▸"}
                    </span>
                    <span className="font-semibold text-gray-900 text-sm">
                      {section.label}
                    </span>
                    <span className="text-xs text-gray-500">
                      Slides {section.slides[0]}
                      {section.slides.length > 1 &&
                        `–${section.slides[section.slides.length - 1]}`}
                    </span>
                  </button>

                  {/* Slides in section */}
                  {isExpanded && (
                    <div className="mt-3 space-y-4 pl-4">
                      {sectionSlides.map((slide) => {
                        const isActive = activeSlide === slide.slideNumber;
                        return (
                          <div
                            key={slide.slideNumber}
                            className={`border rounded-lg overflow-hidden transition-all ${
                              isActive
                                ? "border-orange-300 shadow-md"
                                : "border-gray-200"
                            }`}
                          >
                            {/* Slide header */}
                            <button
                              onClick={() =>
                                setActiveSlide(
                                  isActive ? null : slide.slideNumber
                                )
                              }
                              className={`w-full flex items-start gap-3 px-4 py-3 text-left ${
                                isActive
                                  ? "bg-orange-50"
                                  : "bg-white hover:bg-gray-50"
                              } transition-colors`}
                            >
                              <span
                                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                  isActive
                                    ? "bg-orange-500 text-white"
                                    : "bg-gray-200 text-gray-600"
                                }`}
                              >
                                {slide.slideNumber}
                              </span>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <div className="font-medium text-sm text-gray-900">
                                    {slide.title}
                                  </div>
                                  <span className="text-[10px] text-gray-400 font-mono">
                                    {slide.timing}
                                  </span>
                                </div>
                                <div className="text-xs text-gray-500 mt-0.5 truncate">
                                  {slide.slideContent}
                                </div>
                              </div>
                            </button>

                            {/* Script content */}
                            {isActive && (
                              <div className="px-4 pb-4 border-t border-orange-100">
                                {/* What's on the slide */}
                                <div className="mt-3 mb-3">
                                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                    On Slide
                                  </div>
                                  <p className="text-xs text-gray-600 bg-gray-50 rounded px-3 py-2">
                                    {slide.slideContent}
                                  </p>
                                </div>

                                {/* Speaker script */}
                                <div>
                                  <div className="text-xs font-semibold text-orange-600 uppercase tracking-wide mb-1">
                                    🎤 Script
                                  </div>
                                  <p className="text-sm text-gray-800 leading-relaxed bg-orange-50/50 rounded px-3 py-3">
                                    {slide.script}
                                  </p>
                                </div>

                                {/* Notes */}
                                {slide.notes && (
                                  <div className="mt-3">
                                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                      📝 Notes
                                    </div>
                                    <p className="text-xs text-gray-500 italic bg-gray-50 rounded px-3 py-2">
                                      {slide.notes}
                                    </p>
                                  </div>
                                )}

                                {/* Flags */}
                                {slide.flags && slide.flags.length > 0 && (
                                  <div className="mt-3">
                                    {slide.flags.map((flag, fi) => (
                                      <p
                                        key={fi}
                                        className="text-xs text-amber-600 bg-amber-50 rounded px-3 py-2"
                                      >
                                        ⚠️ {flag}
                                      </p>
                                    ))}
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
            })}
          </div>
        </>
      )}

      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-gray-200 text-center">
        <p className="text-xs text-gray-400">
          Generated from Orange design exploration.pptx · Slides 19–38 ·
          Grounded in interview evidence from Avi, Elsie, Fuhui, Shengjie,
          Shubham, Vu, Wen, and Yufan
        </p>
        <p className="text-xs text-gray-400 mt-1">
          ⚠️ Scripts based on previously-pulled slide content — may not reflect
          latest PPT edits (WorkIQ blocked by org security).
        </p>
      </div>
    </div>
  );
}
