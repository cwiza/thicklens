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
// DEMO: Developer Experience Research — Progress Checkpoint
// Mid-study update for engineering leadership
// Participants: Marcus Chen, Priya Kapoor, Sofia Andersen
// ============================================================

const slideScripts: SlideScript[] = [
  {
    slideNumber: 1,
    slideTitle: "Research Progress Overview",
    slideType: "content",
    script:
      "We're six weeks into the Developer Experience Research study and I want to give you a progress checkpoint. We've completed three in-depth interviews with engineers who build, deploy, and maintain our systems daily. The conversations have been rich — each one running well over an hour — and the patterns are converging faster than expected. Three distinct themes are emerging around CI/CD friction, documentation and onboarding gaps, and monitoring and observability challenges. All three participants surfaced these independently, which gives us confidence the signal is real. Today I'll walk you through where we are, what we're hearing, and where we go from here.",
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
      "Our research is organized around four questions. First: how does CI/CD unpredictability affect development velocity and team productivity? Second: where do documentation gaps create onboarding friction and ongoing support burden? Third: what does the monitoring and observability experience look like for people debugging production issues? And fourth: what workarounds have people built, and what do those workarounds tell us about unmet developer needs? These questions came from support ticket analysis and incident retrospectives — they're grounded in real operational pain, not hypotheticals.",
    supportNotes: [
      "Research questions were co-developed with the engineering lead and validated against 6 months of support ticket data.",
      "The workarounds question is the most revealing — every workaround is an unmet need we should own.",
      "CI/CD friction connects to all four questions: it affects velocity, creates support load, complicates debugging, and drives workarounds.",
      "We're tracking both frequency (how often something hurts) and severity (how much it hurts when it does).",
    ],
  },
  {
    slideNumber: 3,
    slideTitle: "Who We're Learning From",
    slideType: "content",
    script:
      "Let me introduce our three participants so far. Marcus Chen is a DevOps Engineer on the Platform team. He manages CI/CD infrastructure and is the first responder when pipelines break — he's the person absorbing the support burden we keep hearing about. Priya Kapoor is a Senior Full-Stack Developer who ships features daily. She represents our largest user persona and she's been at the company about three months, so her onboarding experience is still fresh. Sofia Andersen is a Staff Engineer focused on Developer Experience. She builds internal tooling and pushes our systems harder than almost anyone. Together they give us the infrastructure operator perspective, the everyday developer perspective, and the power user perspective.",
    notes:
      "Emphasize that these aren't three versions of the same viewpoint. Marcus builds and maintains the systems, Priya uses them for standard workflows, and Sofia stress-tests them at the edges. The overlap in their pain points is what makes the findings compelling.",
    supportNotes: [
      "Marcus: 4+ years on the platform team. Handles ~15 support requests/week. Deep systems knowledge.",
      "Priya: Joined 3 months ago from a startup. Fresh eyes on onboarding gaps. Ships 3-5 features/week.",
      "Sofia: 2 years on the DevEx team. Builds internal tooling and sees where platform falls short.",
      "Next participants will include a junior engineer, a team lead, and a site reliability engineer to broaden coverage.",
    ],
  },
  {
    slideNumber: 4,
    slideTitle: "Finding: CI/CD Pipeline Unpredictability",
    slideType: "content",
    script:
      "CI/CD friction is the strongest theme in the study so far — every participant raised it unprompted. Marcus described managing pipelines where flaky tests fail 30% of the time, forcing developers to re-run CI 3-5 times until they pass. His quote: 'We've stopped trusting the automated tests. Now we manually test everything before merging, which defeats the whole point.' He spends four to five hours every week debugging pipeline failures. Priya told us she can't plan her day because she never knows when builds will complete — sometimes instant with cache hits, sometimes 45 minutes or more. Sofia described deployments hanging in 'pending' state with no diagnostics, forcing manual investigation and restarts. The downstream effects cascade: wasted time, lost developer trust in automation, and a support burden that lands on Marcus.",
    supportNotes: [
      "Flaky tests are systemic — teams have rational incentives to just re-run until pass. This is a design problem, not a behavior problem.",
      "Marcus's 4–5 hrs/week debugging = ~12% of his work week. Quantifiable ROI for reliability investment.",
      "Priya's inability to plan affects feature velocity — she works around CI unpredictability instead of relying on it.",
      "Sofia's deployment hangs: estimated 2–4 hours per incident, happens ~2x/week.",
      "Key insight: CI reliability issues create a trust gap. Automation that's unreliable becomes manual.",
    ],
  },
  {
    slideNumber: 5,
    slideTitle: "Finding: Documentation & Onboarding Gaps",
    slideType: "content",
    script:
      "The second major theme is documentation and onboarding. Priya's experience is the clearest signal: it took her nearly three weeks to feel productive. Her first few weeks were spent piecing together setup instructions from Slack threads and asking colleagues — not from documentation. She described it as 'documentation archaeology,' digging through outdated wikis and hoping someone's old message was still accurate. Sofia independently used the same metaphor. Marcus sees the other side: he estimates 60 percent of his support requests are questions that could be self-service with better docs. The guides that do exist cover basic setup but not real workflows — the gap between 'hello world' and 'ship a feature' is where people get stuck.",
    supportNotes: [
      "3-week ramp to productivity is a significant cost. At current hiring rate, that's substantial lost capacity per quarter.",
      "Priya's 'documentation archaeology' — digging through Slack history, outdated wikis, tribal knowledge — was echoed by Sofia independently.",
      "Marcus's 60% self-serviceable estimate is a strong quantitative signal. Even if it's 40%, that's transformative.",
      "Guides exist for basic setup but not for production patterns: API integration, database migrations, deployment workflows.",
      "This theme is independent of CI/CD and can be addressed in parallel — potential quick win.",
    ],
  },
  {
    slideNumber: 6,
    slideTitle: "Finding: Monitoring & Observability Fragmentation",
    slideType: "content",
    script:
      "The third theme is monitoring and observability. Marcus described a fragmented monitoring landscape — Datadog for APM, Grafana for infrastructure, CloudWatch for AWS, and a custom dashboard for business metrics. When an incident happens, he has to manually correlate across all systems, which takes at least 20 minutes before he can even start debugging. He gets around 300 alerts per day and estimates maybe five actually matter. The alert fatigue is severe — he's started ignoring most notifications, which he acknowledges is risky. Sofia described a different facet of the same problem: when deployments fail, there's no self-service way to diagnose what went wrong. She can't see resource usage, pod logs, or deployment status without manually SSHing into systems — which takes time and breaks flow. Priya described losing track of feature flags and configuration because they live in different tools with no unified view.",
    supportNotes: [
      "300 alerts/day → ~5 actionable is a 1.7% signal-to-noise ratio. This is unsustainable.",
      "Marcus ignoring alerts is a risk signal — it only takes one missed critical alert to cause a serious incident.",
      "20-minute correlation time during incidents directly inflates mean-time-to-recovery.",
      "Sofia's lack of self-service diagnostics creates a dependency loop: every failed deploy becomes a support request for Marcus.",
      "Priya's config tracking fragmentation is a usability issue that compounds over time — harder to debug issues, harder to roll back.",
      "Unified observability is a longer investment but has multiplier effects across all three themes.",
    ],
  },
  {
    slideNumber: 7,
    slideTitle: "What's Next",
    slideType: "content",
    script:
      "Here's our plan for the second half of the study. We have four to five more interviews scheduled over the next three weeks — including a junior engineer, a team lead, and an SRE to broaden our coverage beyond our initial participants. After that, we'll run a short validation survey across the broader engineering team to check whether these three themes hold at scale or if they're specific to certain roles. In parallel, we're developing early design concepts for the highest-impact opportunities — specifically CI reliability improvements and a unified monitoring dashboard. We'll bring those concepts into later interviews for reaction testing. Final readout to this group is targeted for late Q3 with prioritized recommendations. The research dashboard is live now if anyone wants to explore the evidence base between now and then.",
    notes:
      "Close with an invitation to engage. The dashboard is the bridge between this summary and the full detail. Offer to do a deeper walkthrough with any team that wants one.",
    supportNotes: [
      "4–5 more interviews will bring total to 7–8, which is strong for qualitative research of this depth.",
      "Validation survey targets ~30–50 respondents across all engineering roles.",
      "Design concepts will be lightweight — wireframes and flows, not prototypes. Goal is to provoke reaction, not sell a solution.",
      "CI reliability and unified observability are early candidates because they're high-impact and relatively bounded in scope.",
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
          Demo: Developer Experience Research · Mid-study update for engineering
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
