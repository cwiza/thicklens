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

const slideScripts: SlideScript[] = [
  {
    slideNumber: 35,
    slideTitle: "Orange Research Progress – Early Insights + Validation Plan",
    slideType: "content",
    script:
      "We're six weeks into a structured research phase with internal teams across GitHub Platform, Copilot, Data & AI, and M365 Core. Eight interviews so far—power users and team leads, folks who've been on Orange for months. We're studying how researchers and ML engineers actually work with Orange, where the friction is, and what's driving workarounds. The patterns are clear already. Today I want to walk you through what we're seeing and how we plan to validate it over the next three weeks.",
    supportNotes: [
      "8 participants interviewed across 6 internal teams—not a small sample.",
      "Participants are NOT casual users; they're power users with months of hands-on experience. This means pain points = real production friction, not 'first-week confusion.'",
      "Key quotes to reference if asked: Elsie (GitHub Platform lead) described GPU allocation as 'just broken.' Shubham (MT65 training engineer, onsite at OpenAI) said without observability tools 'you're flying blind.'",
      "If they ask 'Is this just external perception?' — No. These are internal teams who chose Orange for their workflows. They want it to work.",
    ],
  },
  {
    slideNumber: 36,
    slideTitle: "What We're Trying to Learn",
    slideType: "content",
    script:
      "Four core questions drive our interviews. First: GPU allocation—how's the unpredictability actually affecting daily work? Second: does platform documentation match what teams need to actually get productive? Third: when infrastructure breaks, can researchers self-diagnose or are they forced to escalate? Fourth: what's the real onboarding ramp—is six months to proficiency the norm, or an outlier? These aren't theoretical. Every question came from early signals. We're validating them now with structured follow-ups.",
    supportNotes: [
      "GPU unpredictability is mentioned FIRST by every participant we've asked. Elsie: 'GPUs get allocated at midnight, I wake up at 6 AM and miss the window completely.'",
      "Documentation gaps surface in every interview: Avi (GPU access took a week due to lack of onboarding docs); Shengji (no guidance on which training method branch to use); Yufan (config changes undocumented, forced trial-and-error).",
      "Observability is critical: Shubham said 'if monitoring services are down, you're flying blind.' CAS logs are too noisy to troubleshoot. No direct root-cause path—teams escalate.",
      "Onboarding ramp: Elsie quantified it as 'up to six months to feel proficient, and even then we're discovering things we should have known day one.' Team lead corroboration makes this pattern-level, not anecdote.",
    ],
  },
  {
    slideNumber: 37,
    slideTitle: "Who we're learning from",
    slideType: "content",
    script:
      "We're talking to eight power users and team leads across six internal teams: GitHub Platform, Copilot (including VS coding model work), MT65 (frontier model training), Data & AI, M365 Core, and Cog Services. These are experienced operators. Elsie leads a research team and measures her impact on product outcomes. Shubham works on models that ship in M365 Copilot and brings direct OpenAI comparison. Avi set up Orange from scratch and hit the onboarding wall. Yufan is pushing advanced workflows that the platform doesn't support yet. These aren't hypothetical users—they're the people we need to retain.",
    supportNotes: [
      "Elsie Nallipogu — GitHub Platform research lead; team measures impact on product decisions. Described 6-month onboarding ramp and team morale impact ('we feel like testers, not researchers').",
      "Shubham Tripathi — ML engineer on MT65 (M365 Copilot training); onsite engineer at OpenAI. Only participant with direct competitive comparison. Emphasized observability and automation gap.",
      "Avi Arora — Early adopter, GPU access bottleneck in week 1; dependency/branch-switching friction; strong signal on dev box UX debt.",
      "Yufan — Advanced researcher, agentic training customization blocker; represents strategic churn risk for next-gen workflows.",
      "If they ask 'Are these representative?' — Yes, they're internal customers who chose Orange for real work. Churn risk is immediate.",
    ],
  },
  {
    slideNumber: 38,
    slideTitle: "Participant Insight",
    slideType: "content",
    script:
      "One thing that came up constantly: ease of use is the biggest issue. Teams are looking at Orange as a product, but they're getting research platform. On average, it takes six months for someone to feel proficient. That's not smooth onboarding—that's a serious barrier. Imagine you're a new researcher joining GitHub Platform and being told 'you'll be effective in half a year.' That changes hiring and retention conversations.",
  },
  {
    slideNumber: 39,
    slideTitle: "PLACEHOLDER — Needs Content",
    slideType: "placeholder",
    script:
      "This slide needs real content. Based on the research, this should be a 'snapshot' or 'headline finding' about one of the major blockers. Suggested: A visceral quote about GPU unpredictability or a stat about onboarding time that lands emotionally with product leadership. Something like: 'We miss six-hour GPU windows while we sleep, and lose access entirely.'",
    notes:
      "🚩 Placeholder from extraction. Recommend using a high-impact quote or stat about either GPU allocation (from Elsie, Avi) or onboarding time (from Wen, Avi). Keep it punchy—one sentence max.",
  },
  {
    slideNumber: 40,
    slideTitle: "Early Picture",
    slideType: "content",
    script:
      "Let me walk you through what we're seeing. We're calling this the 'early picture' because we're only six interviews in, but the patterns are already clear. Every single person we've talked to has mentioned GPU issues. Infrastructure is taking up way more researcher time than it should. And when we asked 'what would make this better,' the answer is almost never 'a new feature'—it's 'give us visibility and control.'",
    notes:
      "Note from extraction suggests rewording to 'what we've learned' early insights. Adjust framing if needed.",
  },
  {
    slideNumber: 41,
    slideTitle: "Early Picture",
    slideType: "content",
    script:
      "Here's what the data shows. GPU scarcity is causing constant delays. The tools—like Lemon, OSB, AML—are unstable and undocumented. There's significant complexity in the infrastructure layer that no one really understands. And here's the real kicker: researchers are spending way more time managing infrastructure than actually doing research. Elsie's team jokes that they feel like testers, not researchers. Avi told us it took him a full week just to get access to GPUs during onboarding.",
  },
  {
    slideNumber: 42,
    slideTitle: "GPU Allocation",
    slideType: "section-divider",
    script:
      "Let's dig into the first big blocker: GPU allocation. This is the thing people mention first, and they mention it with real frustration.",
  },
  {
    slideNumber: 43,
    slideTitle: "GPU Allocation",
    slideType: "content",
    script:
      "GPU unpredictability is the single largest productivity blocker we're hearing about. Here's the pattern: researchers request GPUs, they get allocated at random times—sometimes midnight, sometimes 2 AM—and they have a narrow window to use them before they're deallocated. If you miss that window, you lose access completely. No notification. No second chance. Elsie's team calls it 'just broken.' Avi told us the queueing system is opaque—you don't know where you are in the queue or why your allocation is stuck. That creates constant uncertainty and forces workarounds.",
  },
  {
    slideNumber: 44,
    slideTitle: "GPU Allocation (continued)",
    slideType: "content",
    script:
      "The timezone problem is real. If GPUs get allocated at midnight your local time, you either stay up, wake up at 2 AM, or you lose the window entirely. That's not a technical problem—that's a scheduling crisis. Teams are losing productive hours to this cycle every single week. Some folks told us they just stopped relying on Orange GPUs and started using Fireworks instead. That's a signal we can't ignore.",
  },
  {
    slideNumber: 45,
    slideTitle: "GPU Allocation Impact",
    slideType: "content",
    script:
      "Here's what this means for the business. Every week a researcher misses GPU windows, we're not getting the experiments we planned for. Every week someone gives up on Orange and uses an external service, we're losing adoption. This isn't a nice-to-have fix—it's blocking active research and creating real frustration. The solutions are hard (scheduling, queueing, capacity), but ignoring this means we're watching research productivity get drained.",
  },
  {
    slideNumber: 46,
    slideTitle: "GPU Allocation Context",
    slideType: "content",
    script:
      "One more thing: teams are measured on GPU utilization, so when GPUs are allocated unpredictably, it creates a perverse incentive. Researchers over-request GPUs just to make sure they actually get what they need. That makes the scarcity worse. It's a vicious cycle. We need to break that cycle with reliable allocation and visibility into the queue.",
  },
  {
    slideNumber: 47,
    slideTitle: "PLACEHOLDER — Needs Content",
    slideType: "placeholder",
    script:
      "This slide is incomplete. Based on slide order, this should be about a solution or next validation step for GPU allocation. Suggested: Show what 'GPU visibility' or 'reliable queueing' might look like, or outline a hypothesis we're testing with future interviews.",
    notes:
      "🚩 Placeholder. Recommend either: (1) a mockup of improved GPU dashboard/visibility, (2) a statement of what 'good' allocation looks like, or (3) a validation hypothesis we're testing.",
  },
  {
    slideNumber: 48,
    slideTitle: "Onboarding Friction",
    slideType: "section-divider",
    script:
      "The second major blocker: onboarding. New researchers are losing weeks to access requests and scattered documentation. Let's talk about what that actually looks like.",
  },
  {
    slideNumber: 49,
    slideTitle: "Onboarding Friction",
    slideType: "content",
    script:
      "New researchers take up to six months to feel proficient on Orange. That's not because Orange is complex—well, it is, but that's not the main reason. It's because onboarding requires multiple sequential access requests, hardware dependencies that nobody documents, and documentation scattered across wikis, Teams channels, and tribal knowledge. Avi's first week was spent getting GPU access. Wen spent a week waiting for a UB key, then had to manually add herself to systems. Nothing was automated. Nothing was in one place.",
  },
  {
    slideNumber: 50,
    slideTitle: "Onboarding Friction (continued)",
    slideType: "placeholder",
    script:
      "This slide needs real content about constant onboarding or retention patterns. The research mentions 'Constant onboarding' as a theme. Suggested: A statement about how even experienced researchers keep discovering things they should have known on day one, or how we're losing junior talent because ramp is too long.",
    notes:
      "🚩 WORKING NOTES from extraction. Recommend text about either: (1) discovery lag (people learning critical workflows months into role), (2) junior talent churn (new researchers giving up), or (3) ongoing learning curve even for experienced users.",
  },
  {
    slideNumber: 51,
    slideTitle: "Manual Repetitive Steps",
    slideType: "section-divider",
    script:
      "The third area: manual repetitive steps. Every day, researchers are doing the same tedious tasks over and over. Let's see what's eating their time.",
  },
  {
    slideNumber: 52,
    slideTitle: "Manual Repetitive Steps",
    slideType: "content",
    script:
      "Here are the daily rituals: checking GPU quota, configuring compute environments, syncing code across branches, restarting systems when auth breaks. Wen described it as 'tedious.' Avi told us branch-switching requires deleting and recreating your entire dev box—that's not a five-minute task, that's infrastructure toil. Researchers are becoming part-time ops engineers. That's not why we hired them. Shubham said it clearly: without automated visibility, he's 'flying blind' trying to debug infrastructure instead of running experiments.",
  },
  {
    slideNumber: 53,
    slideTitle: "What We Could Do",
    slideType: "content",
    script:
      "We're seeing three things that could move the needle here. First: a single entry point for code assessments so you're not bouncing between tools. Second: automated update plans—when dependencies change or environments drift, the system tells you and helps you fix it. Third: real visibility and control. Researchers want to see what's happening and have buttons to fix it themselves instead of waiting for escalations. Public Preview features are starting to touch on these, but they're not fully there yet.",
  },
  {
    slideNumber: 54,
    slideTitle: "What is next",
    slideType: "section-divider",
    script:
      "We're not done. We've got five more interviews scheduled, and we're building out a full validation plan. Here's what's coming.",
  },
  {
    slideNumber: 55,
    slideTitle: "What is next",
    slideType: "content",
    script:
      "Research continues with five more interviews scheduled across different teams. We're adding Teams channels to the research loop so people can share findings in real time and spot patterns faster. We're building out formal hypotheses—testable statements about what's really blocking adoption. And we're starting design artifacts and workflow mocks so we can iterate on solutions with researchers in the room. This is just the beginning.",
  },
];

export default function SlideScriptsPage() {
  const contentSlides = slideScripts.filter((s) => s.slideType === "content");
  const dividerSlides = slideScripts.filter((s) => s.slideType === "section-divider");
  const placeholders = slideScripts.filter((s) => s.slideType === "placeholder");

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Research Progress March</h1>
        <p className="text-lg text-gray-600 mt-2">Speaker scripts for slides 35–55</p>
        <p className="text-sm text-gray-500 mt-2">
          {slideScripts.length} total slides ({contentSlides.length} content, {dividerSlides.length} dividers,{" "}
          {placeholders.length} placeholders needing review)
        </p>
      </div>

      {placeholders.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
          <h2 className="text-sm font-semibold text-yellow-900 flex items-center gap-2">
            <span className="text-lg">⚠️</span>
            {placeholders.length} Placeholder Slide{placeholders.length !== 1 ? "s" : ""} Needs Review
          </h2>
          <ul className="text-sm text-yellow-800 mt-2 list-disc list-inside gap-1">
            {placeholders.map((p) => (
              <li key={p.slideNumber}>
                Slide {p.slideNumber}: {p.slideTitle}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-8">
        {slideScripts.map((slide) => (
          <div
            key={slide.slideNumber}
            className={`border rounded-lg p-6 ${
              slide.slideType === "placeholder"
                ? "bg-yellow-50 border-yellow-200"
                : slide.slideType === "section-divider"
                  ? "bg-blue-50 border-blue-200"
                  : "bg-white border-gray-200"
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Slide {slide.slideNumber}
                  </span>
                  {slide.slideType === "placeholder" && (
                    <span className="text-lg">⚠️</span>
                  )}
                  {slide.slideType === "section-divider" && (
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                      Section Divider
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-gray-900">{slide.slideTitle}</h2>
              </div>
            </div>

            {/* Script */}
            <div className="mb-4">
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {slide.script}
              </div>
            </div>

            {/* Support Notes */}
            {slide.supportNotes && slide.supportNotes.length > 0 && (
              <div className="mb-4 bg-blue-50 border border-blue-200 rounded p-4">
                <div className="text-sm font-semibold text-blue-900 mb-2">💡 Support Notes (if asked):</div>
                <ul className="text-sm text-blue-800 space-y-2">
                  {slide.supportNotes.map((note, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="font-semibold min-w-fit">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Notes (if any) */}
            {slide.notes && (
              <div className="bg-gray-50 border border-gray-200 rounded p-3 text-sm text-gray-600 font-mono">
                <div className="font-semibold text-gray-700 mb-1">Notes:</div>
                {slide.notes}
              </div>
            )}

            {/* Type indicator */}
            <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
              {slide.slideType === "placeholder"
                ? "🚩 Needs content before presentation"
                : slide.slideType === "section-divider"
                  ? "→ Transition slide"
                  : "✓ Ready to present"}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-3">Presentation Tips</h3>
        <ul className="text-sm text-gray-700 space-y-2">
          <li>
            • <strong>Conversational tone:</strong> Read the script as a guide, not verbatim. Make eye contact and adapt
            to audience questions.
          </li>
          <li>
            • <strong>Timing:</strong> Plan ~2 minutes per content slide, ~30 seconds per divider, ~5-10 minutes for Q&A.
          </li>
          <li>
            • <strong>Use names:</strong> When you mention Elsie, Avi, or Wen, pause—it makes findings feel real.
          </li>
          <li>
            • <strong>Placeholders:</strong> Before presenting, fill in slides 39, 47, 50 with real content or mocks.
          </li>
          <li>
            • <strong>Audience context:</strong> This is first exposure for many devs and PMs. Assume they haven't read
            the research yet.
          </li>
        </ul>
      </div>
    </div>
  );
}
