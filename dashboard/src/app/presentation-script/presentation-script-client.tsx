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
    slide: 3,
    issue: "Participant profiles slide is dense — 3 bios on one slide",
    suggestion:
      "Consider splitting into individual profile cards or trimming to role + key pain point per participant to keep pacing tight.",
  },
  {
    severity: "medium" as const,
    slide: 6,
    issue: "Environment Setup theme has fewer quotes than other themes",
    suggestion:
      "All three participants mentioned environment issues, but the slide leans heavily on Marcus and Priya. Add a Sofia quote about Docker or dependency conflicts to balance.",
  },
  {
    severity: "medium" as const,
    slide: null as number | null,
    issue: "Recommendations slide lacks prioritization signals",
    suggestion:
      "The audience will want to know what to do first. Consider adding a 'quick wins vs. strategic investments' framing or numbering by impact.",
  },
  {
    severity: "low" as const,
    slide: null as number | null,
    issue: "No 'why this matters to you' framing for eng/PM audience",
    suggestion:
      "The opening script addresses this verbally, but consider adding a slide that frames the cost — e.g., 'developer friction → slower feature delivery → slower product iteration.'",
  },
];

// ============================================================
// SLIDES 1–9 — Sequential presentation order
// ============================================================
const slides: SlideScript[] = [
  // --- Introduction (slides 1–3, ~3 min) ---
  {
    slideNumber: 1,
    title: "Developer Experience Research — Understanding Developer Pain",
    section: "Introduction",
    slideContent:
      "Study overview: 3 participants, 60-min semi-structured interviews, focus on developer experience pain points across the software development lifecycle.",
    script:
      "Thanks everyone for making time. Over the next 15 minutes I'll walk you through findings from our Developer Experience research — a qualitative study focused on understanding the day-to-day friction that engineers face when building, testing, and deploying software. We conducted three deep-dive interviews, 60 minutes each, with practitioners across different teams. The goal wasn't to evaluate specific tools — it was to understand workflows, workarounds, and where our systems fall short of what developers need.",
    timing: "~45s",
  },
  {
    slideNumber: 2,
    title: "What We Wanted to Learn",
    section: "Introduction",
    slideContent:
      "Research questions: (1) Where do our systems create friction in the development lifecycle? (2) How are developers compensating for gaps today? (3) What would a self-service, low-friction developer experience look like?",
    script:
      "We came in with three core questions. First: where do our systems create friction across the development lifecycle — from environment setup through deployment? Second: how are developers compensating today, and what does that cost them? And third: what would a genuinely self-service experience look like for these engineers? These questions guided our interview protocol and our analysis.",
    timing: "~30s",
  },
  {
    slideNumber: 3,
    title: "Who We Talked To",
    section: "Introduction",
    slideContent:
      "Marcus Chen — Senior DevOps Engineer, 8 yrs experience, manages CI/CD infrastructure and supports 40+ engineers. Priya Kapoor — Senior Full-Stack Developer, 3 yrs at the company, runs microservices development. Sofia Andersen — Staff Engineer, Developer Experience, 5 yrs experience, builds internal tooling and platform improvements.",
    script:
      "Three participants, three very different vantage points. Marcus is a senior DevOps engineer — he's the person developers go to when pipelines break. He manages CI/CD infrastructure and supports over 40 engineers daily. Priya is a full-stack developer building microservices — she's a power user who hits system limitations constantly. And Sofia is a staff engineer focused on developer experience — she builds internal tooling and sees where the platform falls short. Together they give us visibility from infrastructure through to the daily development workflow itself.",
    timing: "~45s",
    flags: [
      "Dense slide with 3 bios — consider splitting or trimming to keep pacing tight.",
    ],
  },

  // --- Themes Overview (slide 4, ~1 min) ---
  {
    slideNumber: 4,
    title: "Themes That Emerged",
    section: "Themes Overview",
    slideContent:
      "Four themes: (1) CI/CD pipeline friction & flaky tests, (2) Documentation gaps & onboarding difficulty, (3) Tool fragmentation & monitoring chaos, (4) Developer burden & manual toil. All surfaced across every participant.",
    script:
      "From the interviews, four themes emerged with striking consistency. Every participant — regardless of role — raised these same issues independently. That tells us we're looking at structural problems, not individual complaints. The common thread: developers spend more time managing tools and infrastructure than building features. CI/CD friction dominates, but the compounding effect of fragmented tools, missing documentation, and manual workflows is what really drags productivity down.",
    timing: "~45s",
    notes:
      "Pause after 'managing tools than building features' — let it land.",
  },

  // --- Theme 1: CI/CD (slide 5, ~2 min) ---
  {
    slideNumber: 5,
    title: "CI/CD Pipeline Friction",
    section: "CI/CD Pipeline Friction",
    slideContent:
      "CI/CD friction is the #1 productivity blocker. Marcus: flaky tests normalized, constant retries. Priya: build caching unpredictable, 45-minute wait times. Sofia: deployments hang in 'pending' with no diagnostics.",
    script:
      "CI/CD friction is far and away the single largest pain point. Marcus described a culture where flaky tests are normalized — teams re-run CI workflows 3-5 times until they pass. The trust in automation is gone. Priya plans her work schedule around build times because they're so unpredictable — sometimes instant with cache hits, sometimes 45 minutes or more. And Sofia's experience adds another dimension: deployments hang in 'pending' state for hours with no clear error messages, forcing manual investigation and restarts. She estimated losing a full day per week to CI/CD issues alone.",
    timing: "~60s",
    notes:
      "Let the quotes on screen do the heavy lifting — you're adding narrative context.",
  },

  // --- Theme 2: Documentation (slide 6, ~1.5 min) ---
  {
    slideNumber: 6,
    title: "Documentation Gaps & Onboarding",
    section: "Documentation & Support",
    slideContent:
      "Priya: 3-week onboarding ramp, tribal knowledge required. Sofia: outdated and conflicting guides across wiki, README, and Slack threads. Marcus: 60% of support questions are self-serviceable if docs existed.",
    script:
      "Documentation gaps compound every other problem. Priya described a three-week onboarding period where she relied almost entirely on tribal knowledge — asking colleagues, searching old Slack threads, reverse-engineering config files. Sofia found the existing documentation actively misleading: guides in the wiki contradicted READMEs, which contradicted advice in Slack channels. She called it 'archaeology, not documentation.' And from Marcus's DevOps support perspective, he estimates 60 percent of the questions his team handles could be self-serviced if clear, current documentation existed. That's a massive support burden driven by a documentation gap.",
    timing: "~45s",
    flags: [
      "Leans heavily on Sofia and Priya — consider adding a Marcus quote about onboarding new team members to balance.",
    ],
  },

  // --- Key Quotes (slide 7, ~2 min) ---
  {
    slideNumber: 7,
    title: "In Their Own Words",
    section: "Key Quotes",
    slideContent:
      "Marcus: \"I get 300 alerts a day. After a while you just stop reading them — and then you miss the one that matters.\" Priya: \"I have five monitoring dashboards open at all times and none of them talk to each other.\" Sofia: \"It takes two full days to set up a working dev environment — and that's if you're lucky and nothing breaks.\"",
    script:
      "I want to let their words speak directly here. Marcus on alert fatigue: 300 alerts per day across fragmented monitoring tools — Datadog, Grafana, PagerDuty, and custom dashboards that don't integrate. He's built a mental filter, but that means real incidents get lost in the noise. Priya on tool fragmentation: five dashboards open at all times, each showing a partial picture, none connected. Basic tasks like checking whether a deployment succeeded require switching between tools and mentally stitching the state together. And Sofia on environment setup: two full days to get a working local dev environment because of dependency conflicts, Docker issues, and outdated setup guides. The manual overhead isn't just tedious — it blocks new hires from being productive for weeks.",
    timing: "~60s",
    notes:
      "These quotes are your strongest evidence. Read them slowly and let the audience absorb each one before adding context.",
  },

  // --- Recommendations (slide 8, ~1.5 min) ---
  {
    slideNumber: 8,
    title: "Recommendations",
    section: "Recommendations",
    slideContent:
      "Four recommendations: (1) Fix flaky tests and improve CI reliability, (2) Consolidate monitoring into a unified dashboard, (3) Invest in living documentation with automated validation, (4) Automate environment setup and standardize tooling.",
    script:
      "Based on what we heard, four recommendations. First: CI reliability. Flaky tests and unpredictable build times erode trust in automation. We need to invest in test stability, better caching, and deployment diagnostics. Second: consolidate monitoring. Five disconnected dashboards is five too many. A unified view of deployments, resource usage, and alerts would eliminate the constant context-switching Priya described. Third: living documentation. Not a one-time docs sprint — a system where docs are validated against actual systems and flagged when they drift. And fourth: developer environment automation. Standardized setup scripts, consistent tooling, and environment parity checks would directly address Sofia's biggest pain points and reduce onboarding time from weeks to days.",
    timing: "~60s",
    flags: [
      "Consider adding a 'quick wins vs. strategic investments' framing to help the audience prioritize.",
    ],
  },

  // --- Next Steps (slide 9, ~1 min) ---
  {
    slideNumber: 9,
    title: "Next Steps",
    section: "Next Steps",
    slideContent:
      "Next steps: (1) Share detailed findings with platform and eng teams, (2) Conduct follow-up sessions to validate recommendations, (3) Prioritize quick wins — docs audit, alert consolidation, (4) Define success metrics for each recommendation.",
    script:
      "So where do we go from here? We'll share the detailed findings with platform and engineering teams this week. We want to run follow-up validation sessions with Marcus, Priya, and Sofia to pressure-test our recommendations before we commit to a roadmap. In the near term, there are quick wins: a documentation audit and alert consolidation could meaningfully reduce friction within a quarter. Longer term, CI reliability improvements and environment automation need proper scoping and investment. We'll define success metrics for each recommendation so we can measure impact, not just output. The problems our developers face aren't inevitable — they're solvable. And the fact that three very different users independently described the same friction points gives us high confidence we're looking in the right places. Thank you — happy to take questions.",
    timing: "~60s",
    notes:
      "This is your closer. Land it with confidence. End on 'solvable' — it gives the audience forward momentum and a reason to invest.",
  },
];

// ============================================================
// Sections — groups for visual organization
// ============================================================
const sections = [
  { id: "introduction", label: "Introduction", slides: [1, 2, 3] },
  { id: "themes-overview", label: "Themes Overview", slides: [4] },
  { id: "cicd-friction", label: "CI/CD Friction", slides: [5] },
  { id: "documentation", label: "Documentation & Support", slides: [6] },
  { id: "key-quotes", label: "Key Quotes", slides: [7] },
  { id: "recommendations", label: "Recommendations", slides: [8] },
  { id: "next-steps", label: "Next Steps", slides: [9] },
];

function getSectionColor(sectionId: string): string {
  const colors: Record<string, string> = {
    introduction: "border-blue-400 bg-blue-50",
    "themes-overview": "border-purple-400 bg-purple-50",
    "cicd-friction": "border-red-400 bg-red-50",
    documentation: "border-orange-400 bg-orange-50",
    "key-quotes": "border-amber-400 bg-amber-50",
    recommendations: "border-indigo-400 bg-indigo-50",
    "next-steps": "border-green-400 bg-green-50",
  };
  return colors[sectionId] || "border-gray-300 bg-gray-50";
}

function getSectionBadgeColor(sectionId: string): string {
  const colors: Record<string, string> = {
    introduction: "bg-blue-100 text-blue-800",
    "themes-overview": "bg-purple-100 text-purple-800",
    "cicd-friction": "bg-red-100 text-red-800",
    documentation: "bg-orange-100 text-orange-800",
    "key-quotes": "bg-amber-100 text-amber-800",
    recommendations: "bg-indigo-100 text-indigo-800",
    "next-steps": "bg-green-100 text-green-800",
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
          Developer Experience Research — Findings Readout | Slides 1–9 |{" "}
          <span className="font-semibold">{totalTime}</span>
        </p>
        <p className="text-gray-500 text-xs mt-1">
          Audience: Eng & PMs (first exposure) · {slides.length} slides · 7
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
            <span className="font-medium">~3 min</span>
          </div>
          <div>
            <span className="text-gray-500">Themes Overview:</span>{" "}
            <span className="font-medium">~1 min</span>
          </div>
          <div>
            <span className="text-gray-500">CI/CD Friction:</span>{" "}
            <span className="font-medium">~2 min</span>
          </div>
          <div>
            <span className="text-gray-500">Documentation:</span>{" "}
            <span className="font-medium">~1.5 min</span>
          </div>
          <div>
            <span className="text-gray-500">Key Quotes:</span>{" "}
            <span className="font-medium">~2 min</span>
          </div>
          <div>
            <span className="text-gray-500">Recommendations:</span>{" "}
            <span className="font-medium">~1.5 min</span>
          </div>
          <div>
            <span className="text-gray-500">Next Steps:</span>{" "}
            <span className="font-medium">~1 min</span>
          </div>
          <div>
            <span className="text-gray-500">Buffer/Q&A:</span>{" "}
            <span className="font-medium">~3 min</span>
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
                        📌 {slide.notes}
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
          Developer Experience Research — Findings Readout · Slides 1–9 · Grounded in
          interview evidence from Marcus Chen, Priya Kapoor, and Sofia Andersen
        </p>
        <p className="text-xs text-gray-400 mt-1">
          ⚠️ Scripts based on interview analysis — review with research team
          before presenting.
        </p>
      </div>
    </div>
  );
}
