"use client";

import React from "react";

interface SlideScript {
  slideNumber: number;
  slideTitle: string;
  slideType: "content" | "section-divider" | "placeholder";
  script: string;
  notes?: string;
  supportNotes?: string[];
}

// ============================================================
// DEMO: Research Progress Checkpoint — Speaker Scripts
// Based on demo interviews: Marcus Chen, Priya Kapoor, Sofia Andersen
// ============================================================

const slideScripts: SlideScript[] = [
  {
    slideNumber: 1,
    slideTitle: "ML Platform Research — Progress Update",
    slideType: "content",
    script:
      "We're four weeks into a structured research phase interviewing platform engineers, data scientists, and research engineers. Three in-depth interviews so far — power users who work with the platform daily. We're studying where the friction is, what workarounds people have built, and what's driving the support burden. The patterns are clear already. Today I want to walk you through what we're seeing.",
    supportNotes: [
      "3 participants interviewed across infrastructure, experimentation, and research roles.",
      "These are NOT casual users — they're daily power users. Pain points represent real production friction.",
      "Key signal: all 3 participants independently surfaced the same top themes without prompting.",
    ],
  },
  {
    slideNumber: 2,
    slideTitle: "Research Questions",
    slideType: "content",
    script:
      "We designed this study around four core questions. Where do people lose time in daily workflows? What workarounds have they built and what do those reveal? How much support burden is systemic versus incidental? And how does GPU allocation affect everything downstream? These questions came from patterns in support channels and incident data.",
    supportNotes: [
      "Research questions were validated against support ticket data before fieldwork began.",
      "The 'workarounds' question is particularly powerful — it reveals unmet needs the platform should own.",
      "GPU allocation emerged as a thread connecting all four questions.",
    ],
  },
  {
    slideNumber: 3,
    slideTitle: "Participant Overview",
    slideType: "content",
    script:
      "Our three participants represent different roles in the platform ecosystem. Marcus Chen is a senior platform engineer managing infrastructure and GPU allocation — he's the person who keeps the lights on. Priya Kapoor is a senior data scientist running experiments daily — she represents the primary user persona. Sofia Andersen is a research engineer focused on large-scale training — she pushes the platform to its limits. Together they give us infrastructure, experimentation, and research perspectives.",
    notes:
      "Emphasize role diversity. This isn't three people with the same view — it's three complementary perspectives on the same platform.",
  },
  {
    slideNumber: 4,
    slideTitle: "Theme 1: GPU Allocation & Priority Gaming",
    slideType: "content",
    script:
      "The number one theme across all participants. Marcus manages 200 'critical' jobs in the queue at any time because everyone games the priority system. He spends four to five hours a week manually rebalancing. Priya can't plan experiment timelines because resource availability is unpredictable. Sofia loses hours when experiments fail mid-run because checkpoint recovery is manual. This isn't a perception problem — it's a systemic design issue.",
    supportNotes: [
      "All 3 participants raised GPU allocation independently — this is the strongest signal in the study.",
      "Marcus's quote: 'When everything is critical, nothing is critical.' — captures the priority gaming problem perfectly.",
      "Priya and Sofia experience the downstream effects: they can't plan and they lose work when things fail.",
      "The manual rebalancing (4-5 hrs/week) is quantifiable ROI for automation.",
    ],
  },
  {
    slideNumber: 5,
    slideTitle: "Theme 2: Documentation & Onboarding Gaps",
    slideType: "content",
    script:
      "Documentation gaps appeared in every interview. Marcus estimated 60% of his support requests could be self-service with better docs. Priya spent her first three weeks figuring out experiment configuration through Slack conversations rather than documentation. There's no single source of truth — new users depend on tribal knowledge and whoever happens to be in the channel.",
    supportNotes: [
      "60% self-serviceable is a strong quantitative signal from Marcus.",
      "Priya's 3-week onboarding friction is typical of what we hear in support channels.",
      "This theme is independent of GPU allocation — can be addressed in parallel.",
      "Quick win: a getting-started guide for real production workflows (not just basics).",
    ],
  },
  {
    slideNumber: 6,
    slideTitle: "Theme 3: Monitoring Fragmentation",
    slideType: "content",
    script:
      "Marcus described monitoring data split across three systems — Grafana for cluster metrics, Azure Monitor for infrastructure, and a custom dashboard for job status. When something goes down, correlating across systems takes 20 minutes minimum. He gets 300 alerts a day, maybe five matter. The alert fatigue is real and he's started ignoring most notifications, which he acknowledges is dangerous.",
    supportNotes: [
      "The 300 alerts/day → 5 actionable is a compelling signal-to-noise metric.",
      "20-minute correlation time during incidents directly impacts mean-time-to-recovery.",
      "Marcus's coping strategy (ignoring alerts) is a risk signal — one missed critical alert could be costly.",
      "Unified monitoring is a longer investment but high leverage.",
    ],
  },
  {
    slideNumber: 7,
    slideTitle: "Recommendations & Priority",
    slideType: "content",
    script:
      "Three recommendations, ordered by impact-to-effort ratio. First: self-service portal and documentation overhaul. Fastest path to reducing support burden and onboarding friction — Marcus estimated it would give him back half his week. Second: GPU queue transparency. Let users see position, estimated wait, and actual priority. This is visibility, not algorithm change. Third: unified monitoring stack. Longer investment, but directly impacts incident response and engineer wellbeing.",
    supportNotes: [
      "Priority ordering is based on effort-to-impact, not just impact alone.",
      "Self-service portal: estimated 3-4 weeks to build MVP, eliminates 60% of support volume.",
      "GPU transparency: can start with read-only dashboard; doesn't require allocation algorithm changes.",
      "Monitoring unification: 6-8 week investment, but multiplier effect on all incident workflows.",
    ],
  },
  {
    slideNumber: 8,
    slideTitle: "Next Steps & Validation Plan",
    slideType: "content",
    script:
      "We're planning five to seven more interviews to strengthen these patterns. We'll also run a short validation survey to check if themes hold across a broader population. The research dashboard is available now for anyone who wants to explore the data in depth. We'd love to walk through the detailed findings with the platform team. Questions?",
    notes:
      "End with the offer to go deeper. This presentation is the summary — the dashboard has the full evidence base.",
  },
];

// ============================================================
// Component
// ============================================================

export default function SlideScriptsPage() {
  const [activeSlide, setActiveSlide] = React.useState<number | null>(null);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Slide Scripts — Research Progress
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Demo: Speaker notes for research checkpoint presentation |{" "}
          {slideScripts.length} slides
        </p>
      </div>

      <div className="space-y-3">
        {slideScripts.map((slide) => {
          const isActive = activeSlide === slide.slideNumber;
          return (
            <div
              key={slide.slideNumber}
              className={`border rounded-lg transition-all cursor-pointer ${
                isActive
                  ? "border-blue-300 shadow-md"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              onClick={() =>
                setActiveSlide(isActive ? null : slide.slideNumber)
              }
            >
              <div
                className={`px-4 py-3 flex items-center justify-between ${
                  isActive ? "bg-blue-50" : "bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      isActive
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {slide.slideNumber}
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    {slide.slideTitle}
                  </span>
                  {slide.slideType === "section-divider" && (
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
                      Section
                    </span>
                  )}
                </div>
              </div>

              {isActive && (
                <div className="px-4 pb-4 border-t border-blue-100">
                  <div className="bg-gray-50 rounded-lg p-4 mt-3">
                    <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
                      {slide.script}
                    </p>
                  </div>

                  {slide.notes && (
                    <div className="mt-3 px-4 py-2 bg-amber-50 border border-amber-100 rounded-md">
                      <p className="text-xs text-amber-800">
                        <span className="font-semibold">📝 Note:</span>{" "}
                        {slide.notes}
                      </p>
                    </div>
                  )}

                  {slide.supportNotes && slide.supportNotes.length > 0 && (
                    <div className="mt-3 px-4 py-3 bg-blue-50 border border-blue-100 rounded-md">
                      <p className="text-xs font-semibold text-blue-700 mb-2">
                        💡 Support Notes
                      </p>
                      <ul className="space-y-1">
                        {slide.supportNotes.map((note, i) => (
                          <li
                            key={i}
                            className="text-xs text-blue-700 flex items-start gap-2"
                          >
                            <span className="text-blue-400 mt-0.5">•</span>
                            {note}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
