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
// DEMO: ML Platform UX Research — Progress Checkpoint
// Mid-study update for engineering leadership
// Participants: Marcus Chen, Priya Kapoor, Sofia Andersen
// ============================================================

const slideScripts: SlideScript[] = [
  {
    slideNumber: 1,
    slideTitle: "Research Progress Overview",
    slideType: "content",
    script:
      "We're six weeks into the ML Platform UX Research study and I want to give you a progress checkpoint. We've completed three in-depth interviews with engineers and scientists who use the platform daily. The conversations have been rich — each one running well over an hour — and the patterns are converging faster than expected. Three distinct themes are emerging around GPU allocation, documentation and onboarding, and monitoring and observability. All three participants surfaced these independently, which gives us confidence the signal is real. Today I'll walk you through where we are, what we're hearing, and where we go from here.",
    supportNotes: [
      "Study timeline: 6 of ~12 weeks complete. On track for final readout in late Q3.",
      "3 of 8–10 planned interviews complete. Recruiting pipeline has 4 additional candidates confirmed.",
      "Early convergence is notable — themes were not prompted or led. Participants raised them organically.",
      "This checkpoint is intentionally high-level. Full evidence base is in the research dashboard.",
    ],
  },
  {
    slideNumber: 2,
    slideTitle: "What We're Investigating",
    slideType: "content",
    script:
      "Our research is organized around four questions. First: how does GPU allocation unpredictability affect experiment planning and team productivity? Second: where do documentation gaps create onboarding friction and ongoing support burden? Third: what does the monitoring and observability experience look like for people debugging production issues? And fourth: what workarounds have people built, and what do those workarounds tell us about unmet platform needs? These questions came from support ticket analysis and incident retrospectives — they're grounded in real operational pain, not hypotheticals.",
    supportNotes: [
      "Research questions were co-developed with the platform team lead and validated against 6 months of support ticket data.",
      "The workarounds question is the most revealing — every workaround is an unmet need the platform should own.",
      "GPU allocation connects to all four questions: it affects planning, creates support load, complicates debugging, and drives workarounds.",
      "We're tracking both frequency (how often something hurts) and severity (how much it hurts when it does).",
    ],
  },
  {
    slideNumber: 3,
    slideTitle: "Who We're Learning From",
    slideType: "content",
    script:
      "Let me introduce our three participants so far. Marcus Chen is a Platform Engineer on the ML Tools team. He manages GPU cluster infrastructure and is the first responder when things break — he's the person absorbing the support burden we keep hearing about. Priya Kapoor is a Senior Data Scientist who runs experiments daily. She represents our largest user persona and she's been on the platform about three months, so her onboarding experience is still fresh. Sofia Andersen is a Research Engineer working on large-scale model training. She pushes the platform harder than almost anyone — multi-day training runs, large GPU allocations, complex experiment configurations. Together they give us the infrastructure operator perspective, the everyday experimenter perspective, and the power user perspective.",
    notes:
      "Emphasize that these aren't three versions of the same viewpoint. Marcus builds and maintains the platform, Priya uses it for standard workflows, and Sofia stress-tests it at scale. The overlap in their pain points is what makes the findings compelling.",
    supportNotes: [
      "Marcus: 4+ years on the platform team. Handles ~15 support requests/week. Deep systems knowledge.",
      "Priya: Joined 3 months ago from a startup. Fresh eyes on onboarding gaps. Runs 10–15 experiments/week.",
      "Sofia: 2 years on the research team. Runs multi-day training jobs on 8–16 GPUs. Builds her own tooling when the platform falls short.",
      "Next participants will include a junior data scientist, a team lead, and an ML ops engineer to broaden coverage.",
    ],
  },
  {
    slideNumber: 4,
    slideTitle: "Finding: GPU Allocation Unpredictability",
    slideType: "content",
    script:
      "GPU allocation is the strongest theme in the study so far — every participant raised it unprompted. Marcus described managing a queue where 200 jobs are marked 'critical' at any given time because teams have learned to game the priority system. His quote: 'When everything is critical, nothing is critical.' He spends four to five hours every week manually rebalancing the queue. Priya told us she can't plan her experiment timelines because she never knows when resources will actually be available — she submits jobs and hopes. Sofia described losing entire training runs when her jobs get preempted mid-checkpoint because there's no graceful preemption or automatic checkpointing. The downstream effects cascade: wasted compute, lost researcher time, and a support burden that lands on Marcus.",
    supportNotes: [
      "Priority gaming is systemic — teams have rational incentives to mark everything critical. This is a design problem, not a behavior problem.",
      "Marcus's 4–5 hrs/week manual rebalancing = ~12% of his work week. Quantifiable ROI for automation.",
      "Priya's inability to plan affects experiment design — she runs smaller, safer experiments because she can't count on resources.",
      "Sofia's preemption losses: estimated 6–8 hours of wasted compute per incident, happens ~2x/month.",
      "Key insight: the allocation system creates a tragedy of the commons. Individual rational behavior produces collective dysfunction.",
    ],
  },
  {
    slideNumber: 5,
    slideTitle: "Finding: Documentation & Onboarding Gaps",
    slideType: "content",
    script:
      "The second major theme is documentation and onboarding. Priya's experience is the clearest signal: it took her nearly three months to feel productive on the platform. Her first three weeks were spent piecing together experiment configuration from Slack threads and asking colleagues — not from documentation. She described it as 'documentation archaeology,' digging through outdated wikis and hoping someone's old message was still accurate. Sofia independently used the same metaphor. Marcus sees the other side: he estimates 60 percent of his support requests are questions that could be self-service with better docs. The guides that do exist cover basic setup but not real production workflows — the gap between 'hello world' and 'run a real experiment' is where people get stuck.",
    supportNotes: [
      "3-month ramp to productivity is a significant cost. At current hiring rate, that's substantial lost capacity per quarter.",
      "Priya's 'documentation archaeology' — digging through Slack history, outdated wikis, tribal knowledge — was echoed by Sofia independently.",
      "Marcus's 60% self-serviceable estimate is a strong quantitative signal. Even if it's 40%, that's transformative.",
      "Guides exist for basic setup but not for production patterns: experiment config, data pipeline integration, model registry workflows.",
      "This theme is independent of GPU allocation and can be addressed in parallel — potential quick win.",
    ],
  },
  {
    slideNumber: 6,
    slideTitle: "Finding: Monitoring & Observability Fragmentation",
    slideType: "content",
    script:
      "The third theme is monitoring and observability. Marcus described a fragmented monitoring landscape — Grafana for cluster metrics, Azure Monitor for infrastructure health, and a custom internal dashboard for job status. When an incident happens, he has to manually correlate across all three systems, which takes at least 20 minutes before he can even start debugging. He gets around 300 alerts per day and estimates maybe five actually matter. The alert fatigue is severe — he's started ignoring most notifications, which he acknowledges is risky. Sofia described a different facet of the same problem: when her training jobs fail, there's no self-service way to diagnose what went wrong. She can't see GPU memory utilization, kernel logs, or checkpoint status without filing a support ticket — which goes to Marcus. Priya described losing track of experiment lineage because metrics, parameters, and results live in different tools with no unified view.",
    supportNotes: [
      "300 alerts/day → ~5 actionable is a 1.7% signal-to-noise ratio. This is unsustainable.",
      "Marcus ignoring alerts is a risk signal — it only takes one missed critical alert to cause a serious incident.",
      "20-minute correlation time during incidents directly inflates mean-time-to-recovery.",
      "Sofia's lack of self-service diagnostics creates a dependency loop: every failed job becomes a support ticket for Marcus.",
      "Priya's experiment tracking fragmentation is a usability issue that compounds over time — harder to reproduce results, harder to compare runs.",
      "Unified observability is a longer investment but has multiplier effects across all three themes.",
    ],
  },
  {
    slideNumber: 7,
    slideTitle: "What's Next",
    slideType: "content",
    script:
      "Here's our plan for the second half of the study. We have four to five more interviews scheduled over the next three weeks — including a junior data scientist, a team lead, and an ML ops engineer to broaden our coverage beyond power users. After that, we'll run a short validation survey across the broader platform user base to check whether these three themes hold at scale or if they're specific to certain roles. In parallel, we're developing early design concepts for the highest-impact opportunities — specifically GPU queue transparency and a self-service diagnostics view. We'll bring those concepts into later interviews for reaction testing. Final readout to this group is targeted for late Q3 with prioritized recommendations. The research dashboard is live now if anyone wants to explore the evidence base between now and then.",
    notes:
      "Close with an invitation to engage. The dashboard is the bridge between this summary and the full detail. Offer to do a deeper walkthrough with any team that wants one.",
    supportNotes: [
      "4–5 more interviews will bring total to 7–8, which is strong for qualitative research of this depth.",
      "Validation survey targets ~30–50 respondents across all platform user roles.",
      "Design concepts will be lightweight — wireframes and flows, not prototypes. Goal is to provoke reaction, not sell a solution.",
      "GPU queue transparency and self-service diagnostics are early candidates because they're high-impact and relatively bounded in scope.",
      "Final readout will include prioritized recommendations with effort estimates and suggested sequencing.",
    ],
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
          Slide Scripts — Research Progress Checkpoint
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Demo: ML Platform UX Research · Mid-study update for engineering
          leadership | {slideScripts.length} slides
        </p>
        <div className="flex gap-2 mt-3">
          <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
            🟢 3 interviews complete
          </span>
          <span className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded">
            🟡 4–5 remaining
          </span>
          <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
            📊 Week 6 of ~12
          </span>
        </div>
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
                  {slide.slideType === "placeholder" && (
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
                      Placeholder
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
