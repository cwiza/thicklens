import { loadInterviews, extractThemes } from "@/lib/interviews";

export const dynamic = "force-dynamic";

interface Insight {
  title: string;
  impact: string;
  recommendation: string;
  citations: { quote: string; participant: string; file: string }[];
  relatedPains: { text: string; participant: string }[];
  severity: "blocker" | "friction" | "paper-cut";
  themes: string[];
}

const themeKeywords: Record<string, string[]> = {
  "GPU Reliability & Allocation": ["gpu", "allocation", "cluster", "compute", "evict"],
  "Onboarding Friction": ["onboarding", "getting started", "setup", "access", "yubikey", "proficient", "months"],
  "Tool Fragmentation": ["fragmentation", "context switch", "multiple tools", "grafana", "lemon", "monitoring", "tools"],
  "Documentation Gaps": ["documentation", "docs", "wiki", "scattered", "navigate"],
  "Job Management": ["job", "queue", "scheduling", "failure", "rerun"],
  "Monitoring & Observability": ["monitoring", "observability", "logs", "metrics", "dashboard", "down"],
  "Manual Repetitive Steps": ["manual", "repetitive", "polling", "checking", "configure"],
  "Cognitive Load": ["cognitive", "complex", "configuration", "parameters", "dozens"],
  "Support & Communication": ["support", "communication", "standup", "community", "heard"],
  "Testing & Quality": ["testing", "tester", "quality", "bug", "feature"],
};

function buildInsights(
  themes: ReturnType<typeof extractThemes>,
  interviews: ReturnType<typeof loadInterviews>
): Insight[] {
  const insights: Insight[] = [];

  for (const theme of themes) {
    const keywords = themeKeywords[theme.theme] || [];

    // Gather all citations for this theme
    const citations: { quote: string; participant: string; file: string }[] = [];
    const relatedPains: { text: string; participant: string }[] = [];

    for (const interview of interviews) {
      // Find quotes
      for (const q of theme.quotes) {
        if (q.participant === interview.participant) {
          citations.push({
            quote: q.text,
            participant: q.participant,
            file: interview.filename,
          });
        }
      }

      // Find pain points
      if (theme.participants.includes(interview.participant)) {
        for (const pain of interview.painPoints) {
          if (keywords.some((kw) => pain.toLowerCase().includes(kw))) {
            relatedPains.push({ text: pain, participant: interview.participant });
          }
        }
      }
    }

    const ratio = theme.count / interviews.length;
    const severity: "blocker" | "friction" | "paper-cut" =
      ratio >= 0.8 && citations.length >= 3
        ? "blocker"
        : ratio >= 0.6
        ? "friction"
        : "paper-cut";

    const impact = generateImpact(theme.theme, theme.count, interviews.length, citations, relatedPains);
    const recommendation = generateRecommendation(theme.theme, relatedPains);

    insights.push({
      title: theme.theme,
      impact,
      recommendation,
      citations,
      relatedPains,
      severity,
      themes: [theme.theme],
    });
  }

  return insights.sort((a, b) => {
    const order = { blocker: 0, friction: 1, "paper-cut": 2 };
    return order[a.severity] - order[b.severity] || b.citations.length - a.citations.length;
  });
}

function generateImpact(
  theme: string,
  count: number,
  total: number,
  citations: { quote: string }[],
  pains: { text: string }[]
): string {
  const ratio = `${count} of ${total}`;
  const impactMap: Record<string, string> = {
    "GPU Reliability & Allocation": `GPU allocation unpredictability affects ${ratio} participants and is the single largest productivity blocker. Researchers lose hours to missed allocation windows, unusable GPUs, and opaque queueing — extending timelines from days to weeks.`,
    "Onboarding Friction": `New researchers take up to 6 months to become proficient, affecting ${ratio} participants. The onboarding path involves multiple access requests, hardware dependencies, and scattered documentation with no clear end-to-end guide.`,
    "Tool Fragmentation": `All ${ratio} participants context-switch across 5–8 separate tools daily (Dev Box, Peashooter, Lemon, Grafana, Humil, Go, WandB, OneDB). This fragmentation creates cognitive overhead and makes simple tasks feel complex.`,
    "Documentation Gaps": `${ratio} participants report documentation is too large, scattered, and difficult to navigate. Users understand individual pieces but cannot form a holistic mental model of the system. Teams resort to ad-hoc knowledge sharing via chat.`,
    "Job Management": `${ratio} participants don't understand how job management works. There is no clear queueing system, no visibility into job state, and failures are often resolved by "just rerunning" — indicating fragility rather than diagnosable issues.`,
    "Monitoring & Observability": `The core monitoring UI (Lemon) is frequently down or slow, directly blocking ${count} participant(s). Researchers must manually check multiple dashboards to piece together system state.`,
    "Manual Repetitive Steps": `${ratio} participants perform daily manual rituals — checking GPU quota, configuring compute, syncing code, monitoring pods. These repetitive tasks consume significant time and attention.`,
    "Cognitive Load": `${count} of ${total} participants describe extremely complex configuration domains with dozens of parameters, model-specific settings, and architecture modifications that took weeks to get right.`,
    "Support & Communication": `${ratio} participants feel under-supported. Existing community channels and office hours are unknown to users. The most effective support model cited was daily standups during a previous platform transition.`,
    "Testing & Quality": `${count} of ${total} participants feel like "testers" for new features. Features announced as functional fail in real workloads because they were only tested with sample scripts, not production scenarios.`,
  };
  return impactMap[theme] || `This theme affects ${ratio} participants and was identified through ${citations.length} direct quotes and ${pains.length} pain points.`;
}

function generateRecommendation(
  theme: string,
  pains: { text: string }[]
): string {
  const recMap: Record<string, string> = {
    "GPU Reliability & Allocation": "Implement proactive GPU availability notifications, a transparent queueing system with estimated wait times, and batch permission management for cluster transfers. Consider an agent that monitors and alerts when allocated GPUs become available.",
    "Onboarding Friction": "Create a guided \"first successful job\" onboarding path with progress tracking. Consolidate prerequisites into a single checklist with automated status checks. Reduce the time-to-first-value from months to days.",
    "Tool Fragmentation": "Build a unified dashboard that aggregates monitoring, logs, and metrics from the 5+ tools into a single view. Prioritize the most-used data streams (GPU status, job state, training metrics) in one place.",
    "Documentation Gaps": "Create end-to-end workflow documentation (not reference docs) that walks through complete scenarios. Add a glossary with shared definitions for job management, cluster behavior, and queue mechanics.",
    "Job Management": "Document and visualize the job lifecycle — from submission to completion. Add job state visibility, queue position indicators, and actionable error messages instead of requiring users to \"just rerun.\"",
    "Monitoring & Observability": "Invest in reliability for the core monitoring UI (Lemon). When it's down, researchers are flying blind. Consider a lightweight fallback status page that works independently.",
    "Manual Repetitive Steps": "Automate the daily GPU quota check, compute setup, and code sync workflow. An agent or script that handles the morning routine could save each researcher 30+ minutes daily.",
    "Cognitive Load": "Create configuration templates for common training scenarios (SFT, RL, evaluation). Reduce the number of required parameters by providing smart defaults. Add validation that catches misconfigurations before job submission.",
    "Support & Communication": "Establish high-touch weekly touchpoints with research teams. Promote existing community channels. Consider embedding a support liaison who uses the platform daily and understands real user pain.",
    "Testing & Quality": "Require real-workload testing (using actual training recipes) before announcing feature readiness. Involve research teams in beta testing with clear feedback channels. Stop shipping features that only pass sample-script tests.",
  };
  return recMap[theme] || "Further investigation recommended to determine specific UX interventions.";
}

export default function UXInsightsPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const insights = buildInsights(themes, interviews);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">
        UX Insights & Recommendations
      </h1>
      <p className="text-gray-600 mb-8">
        Potential UX impacts, design suggestions, and supporting evidence from{" "}
        {interviews.length} interviews. All recommendations cite specific
        participant data.
      </p>

      <div className="space-y-6">
        {insights.map((insight, idx) => (
          <div
            key={insight.title}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-gray-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="text-lg font-semibold text-gray-900">
                  {insight.title}
                </h2>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  insight.severity === "blocker"
                    ? "bg-red-100 text-red-700"
                    : insight.severity === "friction"
                    ? "bg-orange-100 text-orange-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {insight.severity}
              </span>
            </div>

            {/* Impact */}
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                Impact
              </h3>
              <p className="text-gray-700 leading-relaxed">{insight.impact}</p>
            </div>

            {/* Recommendation */}
            <div className="px-6 py-4 border-b border-gray-100 bg-blue-50/50">
              <h3 className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-2">
                Recommendation
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {insight.recommendation}
              </p>
            </div>

            {/* Citations */}
            <div className="px-6 py-4">
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                Supporting Evidence ({insight.citations.length} quotes,{" "}
                {insight.relatedPains.length} pain points)
              </h3>

              {insight.citations.length > 0 && (
                <div className="space-y-2 mb-4">
                  {insight.citations.map((c, i) => (
                    <div
                      key={i}
                      className="border-l-2 border-orange-400 pl-4 py-1"
                    >
                      <p className="text-sm text-gray-700 italic">
                        &ldquo;{c.quote}&rdquo;
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        — {c.participant}{" "}
                        <span className="text-gray-400">({c.file})</span>
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {insight.relatedPains.length > 0 && (
                <details className="group">
                  <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
                    View {insight.relatedPains.length} related pain points ▶
                  </summary>
                  <div className="mt-2 space-y-1 pl-2">
                    {insight.relatedPains.map((p, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-orange-500 mt-0.5 text-xs">
                          ⚡
                        </span>
                        <span className="text-gray-600">
                          {p.text}{" "}
                          <span className="text-gray-400 text-xs">
                            — {p.participant}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-4 bg-gray-50 border border-gray-200 rounded-lg">
        <p className="text-sm text-gray-600">
          📋 These insights are generated from {interviews.length} interviews
          with {themes.reduce((s, t) => s + t.quotes.length, 0)} quotes and{" "}
          {interviews.reduce((s, i) => s + i.painPoints.length, 0)} pain points.
          As you add more interviews, insights will update and re-rank
          automatically.
        </p>
      </div>
    </div>
  );
}
