import { loadInterviews, extractThemes } from "@/lib/interviews";
import BigPictureCards from "./big-picture-cards";
const impactMap: Record<string, string> = {
  "GPU Reliability":
    "GPU hardware failures and cluster instability are a major productivity blocker. Researchers lose hours to node failures, evictions, and unreliable compute — extending timelines from days to weeks.",
  "GPU Allocation":
    "GPU allocation unpredictability disrupts experiment planning. Opaque queueing, missed allocation windows, and priority gaming mean researchers cannot reliably schedule work.",
  "Onboarding Friction":
    "New researchers take up to 6 months to become proficient. The onboarding path involves multiple access requests, hardware dependencies, and scattered documentation with no clear end-to-end guide.",
  "Tool Fragmentation":
    "Researchers context-switch across 5–8 separate tools daily (Dev Box, Peashooter, Lemon, Grafana, Humil, Go, WandB, OneDB). This fragmentation creates cognitive overhead and makes simple tasks feel complex.",
  "Documentation Gaps":
    "Documentation is too large, scattered, and difficult to navigate. Users cannot form a holistic mental model. Teams resort to ad-hoc knowledge sharing via chat.",
  "Job Management":
    "No clear queueing system, no visibility into job state, and failures are resolved by 'just rerunning' — indicating fragility rather than diagnosable issues.",
  "Monitoring & Observability":
    "The core monitoring UI (Lemon) is frequently down or slow. Researchers must manually check multiple dashboards to piece together system state.",
  "Manual Repetitive Steps":
    "Researchers perform daily manual rituals — checking GPU quota, configuring compute, syncing code, monitoring pods. These repetitive tasks consume significant time and attention.",
  "Cognitive Load":
    "Extremely complex configuration domains with dozens of parameters, model-specific settings, and architecture modifications that took weeks to get right.",
  "Support & Communication":
    "Existing community channels and office hours are unknown to users. The most effective support model cited was daily standups during a previous platform transition.",
  "Testing & Quality":
    "Researchers feel like 'testers' for new features. Features announced as functional fail in real workloads because they were only tested with sample scripts.",
};

const recMap: Record<string, string> = {
  "GPU Reliability":
    "Automated failover and checkpoint recovery for hardware failures. Proactive health monitoring with preemptive job migration when nodes show degradation signals.",
  "GPU Allocation":
    "Transparent queueing with estimated wait times, proactive availability notifications, and batch permission management.",
  "Onboarding Friction":
    'Guided "first successful job" onboarding path with progress tracking. Consolidate prerequisites into a single checklist.',
  "Tool Fragmentation":
    "Unified dashboard aggregating monitoring, logs, and metrics from 5+ tools into a single view.",
  "Documentation Gaps":
    "End-to-end workflow documentation (not reference docs) that walks through complete scenarios with a shared glossary.",
  "Job Management":
    "Visualize the job lifecycle from submission to completion. Add queue position indicators and actionable error messages.",
  "Monitoring & Observability":
    "Invest in Lemon reliability. Consider a lightweight fallback status page that works independently.",
  "Manual Repetitive Steps":
    "Automate the daily GPU quota check, compute setup, and code sync. Could save 30+ minutes per researcher per day.",
  "Cognitive Load":
    "Configuration templates for common scenarios (SFT, RL, evaluation). Smart defaults and pre-submission validation.",
  "Support & Communication":
    "Weekly touchpoints with research teams. Embed a support liaison who uses the platform daily.",
  "Testing & Quality":
    "Require real-workload testing before feature announcements. Involve research teams in beta testing.",
};

export default function ExecSummaryPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const totalPains = interviews.reduce((s, i) => s + i.painPoints.length, 0);
  const totalQuotes = interviews.reduce((s, i) => s + i.quotes.length, 0);

  const blockers = themes.filter((t) => t.severity === "blocker");
  const friction = themes.filter((t) => t.severity === "friction");
  const paperCuts = themes.filter((t) => t.severity === "paper-cut");

  const topFindings = themes.slice(0, 5).map((t) => ({
    theme: t.theme,
    participants: t.count,
    severity: t.severity,
    impact: impactMap[t.theme] || `Affects ${t.count} of ${interviews.length} participants.`,
    recommendation: recMap[t.theme] || "Further investigation recommended.",
    quote: t.quotes[0] || null,
  }));

  return (
    <div className="max-w-4xl">
      {/* SLIDE 1: Title */}
      <div className="mb-16 pb-10 border-b-2 border-orange-200">
        <p className="text-xs font-medium text-orange-600 uppercase tracking-widest mb-3">
          Executive Summary
        </p>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          ThickLens UX Research
        </h1>
        <p className="text-lg text-gray-600">
          Findings from {interviews.length} researcher interviews · {totalPains}{" "}
          pain points · {totalQuotes} direct quotes · {themes.length} themes
          identified
        </p>
        <div className="mt-4">
          <a
            href="/interviews"
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-700 text-sm font-medium rounded-lg hover:bg-orange-100 transition-colors"
          >
            📝 View all {interviews.length} sources →
          </a>
        </div>
      </div>

      {/* SLIDE 2: The Big Picture */}
      <div className="mb-16 pb-10 border-b-2 border-gray-100">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
          Slide 1
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">The Big Picture</h2>
        <BigPictureCards
          blockers={blockers}
          friction={friction}
          paperCuts={paperCuts}
          totalInterviews={interviews.length}
        />
        <p className="text-gray-700 leading-relaxed">
          Across {interviews.length} interviews, researchers described a
          workflow dominated by <strong>GPU resource uncertainty</strong>,{" "}
          <strong>tool fragmentation</strong>, and{" "}
          <strong>manual repetitive tasks</strong>. The platform works, but
          researchers spend significant time managing infrastructure instead of
          running experiments. The biggest opportunity is reducing the gap
          between &ldquo;I have an idea&rdquo; and &ldquo;I&rsquo;m seeing
          results.&rdquo;
        </p>
      </div>

      {/* SLIDE 3–7: Top Findings */}
      {topFindings.map((finding, idx) => (
        <div
          key={finding.theme}
          className="mb-16 pb-10 border-b-2 border-gray-100"
        >
          <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
            Slide {idx + 2}
          </p>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {finding.theme}
            </h2>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                finding.severity === "blocker"
                  ? "bg-red-100 text-red-700"
                  : finding.severity === "friction"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {finding.severity}
            </span>
            <span className="text-sm text-gray-500">
              {finding.participants}/{interviews.length} participants
            </span>
          </div>

          {/* Impact */}
          <div className="mb-6">
            <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Impact
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              {finding.impact}
            </p>
          </div>

          {/* Key Quote */}
          {finding.quote && (
            <div className="bg-gray-50 border-l-4 border-orange-400 rounded-r-lg px-6 py-4 mb-6">
              <p className="text-gray-800 italic text-lg leading-relaxed">
                &ldquo;{finding.quote.text}&rdquo;
              </p>
              <p className="text-sm text-gray-500 mt-2">
                — {finding.quote.participant}
              </p>
            </div>
          )}

          {/* Recommendation */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-6 py-4">
            <h3 className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-2">
              Recommendation
            </h3>
            <p className="text-blue-900 leading-relaxed">
              {finding.recommendation}
            </p>
          </div>
        </div>
      ))}

      {/* SLIDE: What's Next */}
      <div className="mb-16 pb-10 border-b-2 border-gray-100">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
          Slide {topFindings.length + 2}
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          What&rsquo;s Next
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
              1
            </span>
            <div>
              <h3 className="font-semibold text-gray-900">
                Address blockers first
              </h3>
              <p className="text-gray-600 text-sm">
                {blockers.map((b) => b.theme).join(", ")} — these affect the
                majority of researchers and should be prioritized.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
              2
            </span>
            <div>
              <h3 className="font-semibold text-gray-900">
                Reduce daily friction
              </h3>
              <p className="text-gray-600 text-sm">
                Automation of repetitive tasks and tool consolidation can
                recover 30+ minutes per researcher per day.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
              3
            </span>
            <div>
              <h3 className="font-semibold text-gray-900">
                Continue research
              </h3>
              <p className="text-gray-600 text-sm">
                {interviews.length} interviews conducted so far. Additional
                interviews will strengthen evidence and may surface new themes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Methodology note */}
      <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600">
        <h3 className="font-semibold text-gray-800 mb-2">Methodology</h3>
        <p>
          {interviews.length} semi-structured interviews with ML researchers
          using ThickLens. Interviews were transcribed, analyzed for pain
          points and workflow friction, then synthesized into {themes.length}{" "}
          themes using keyword-based thematic analysis. Severity is based on
          participant frequency: <strong>Blocker</strong> (60%+),{" "}
          <strong>Friction</strong> (30–60%),{" "}
          <strong>Paper-cut</strong> (&lt;30%).{" "}
          {totalQuotes} direct quotes and {totalPains} pain points were
          extracted as supporting evidence.
        </p>
      </div>
    </div>
  );
}
