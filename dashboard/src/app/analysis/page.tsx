import { loadInterviews, extractThemes, extractAllJTBDs } from "@/lib/interviews";
import AnalysisClient, { Hypothesis } from "./analysis-client";

// --- Evidence builder (from evidence/page.tsx) ---
function buildEvidence(
  themes: ReturnType<typeof extractThemes>,
  interviews: ReturnType<typeof loadInterviews>
) {
  return themes.map((theme) => {
    const painPoints: { text: string; participant: string }[] = [];
    for (const interview of interviews) {
      if (theme.participants.includes(interview.participant)) {
        for (const pain of interview.painPoints) {
          if (theme.keywords.some((kw) => pain.toLowerCase().includes(kw))) {
            painPoints.push({ text: pain, participant: interview.participant });
          }
        }
      }
    }
    return { theme: theme.theme, quotes: theme.quotes, painPoints };
  });
}

// --- Opportunities builder (from opportunities/page.tsx) ---
function categorize(
  theme: { count: number; severity: string; quotes: { text: string; participant: string }[] },
  total: number
): "quick-win" | "high-impact" | "long-term" {
  const ratio = theme.count / total;
  if (ratio >= 0.6 && theme.quotes.length > 0) return "quick-win";
  if (ratio >= 0.6) return "high-impact";
  if (ratio >= 0.3) return "high-impact";
  return "long-term";
}

function buildOpportunitySections(
  themes: ReturnType<typeof extractThemes>,
  interviews: ReturnType<typeof loadInterviews>
) {
  const opportunities = themes.map((theme) => {
    const painPoints: { text: string; participant: string }[] = [];
    for (const interview of interviews) {
      if (!theme.participants.includes(interview.participant)) continue;
      for (const pain of interview.painPoints) {
        if (theme.keywords.some((kw) => pain.toLowerCase().includes(kw))) {
          painPoints.push({ text: pain, participant: interview.participant });
        }
      }
    }
    return {
      title: theme.theme,
      theme: theme.theme,
      evidence: theme.count,
      severity: theme.severity,
      participants: theme.participants,
      quotes: theme.quotes,
      painPoints,
      category: categorize(theme, interviews.length),
    };
  });
  const quickWins = opportunities.filter((o) => o.category === "quick-win");
  const highImpact = opportunities.filter((o) => o.category === "high-impact");
  const longTerm = opportunities.filter((o) => o.category === "long-term");
  return [
    { label: "🟢 Quick Wins", desc: "High evidence, multiple participants — clear signal to act", items: quickWins },
    { label: "🔵 High-Impact Investments", desc: "Strong signal, may require more effort or coordination", items: highImpact },
    { label: "🟣 Long-Term Bets", desc: "Emerging signal — worth watching as more interviews come in", items: longTerm },
  ];
}

// --- UX Insights builder (from ux-insights/page.tsx) ---
function buildInsights(
  themes: ReturnType<typeof extractThemes>,
  interviews: ReturnType<typeof loadInterviews>
) {
  const impactMap: Record<string, string> = {
    "GPU Reliability": `GPU hardware failures and cluster instability are a major productivity blocker.`,
    "GPU Allocation": `GPU allocation unpredictability disrupts experiment planning.`,
    "Onboarding Friction": `New researchers take up to 6 months to become proficient.`,
    "Tool Fragmentation": `Researchers context-switch across 5–8 separate tools daily.`,
    "Documentation Gaps": `Documentation is too large, scattered, and difficult to navigate.`,
    "Monitoring & Observability": `The core monitoring UI (MetricsHub) is frequently down or slow.`,
  };

  const recMap: Record<string, string> = {
    "GPU Reliability": "Implement automated failover and checkpoint recovery for hardware failures.",
    "GPU Allocation": "Implement proactive GPU availability notifications and transparent queueing.",
    "Onboarding Friction": "Create a guided 'first successful job' onboarding path with progress tracking.",
    "Tool Fragmentation": "Build a unified dashboard that aggregates monitoring, logs, and metrics.",
    "Documentation Gaps": "Create end-to-end workflow documentation that walks through complete scenarios.",
    "Monitoring & Observability": "Invest in reliability for the core monitoring UI.",
  };

  const insights = [];
  for (const theme of themes) {
    const citations: { quote: string; participant: string; file: string }[] = [];
    const relatedPains: { text: string; participant: string }[] = [];
    for (const interview of interviews) {
      for (const q of theme.quotes) {
        if (q.participant === interview.participant) {
          citations.push({ quote: q.text, participant: q.participant, file: interview.filename });
        }
      }
      if (theme.participants.includes(interview.participant)) {
        for (const pain of interview.painPoints) {
          if (theme.keywords.some((kw) => pain.toLowerCase().includes(kw))) {
            relatedPains.push({ text: pain, participant: interview.participant });
          }
        }
      }
    }
    const ratio = theme.count / interviews.length;
    const severity: "blocker" | "friction" | "paper-cut" =
      ratio >= 0.8 && citations.length >= 3 ? "blocker" : ratio >= 0.6 ? "friction" : "paper-cut";

    insights.push({
      title: theme.theme,
      impact:
        impactMap[theme.theme] ||
        `Affects ${theme.count} of ${interviews.length} participants with ${citations.length} quotes.`,
      recommendation:
        recMap[theme.theme] || "Further investigation recommended to determine specific UX interventions.",
      citations,
      relatedPains,
      severity,
    });
  }
  return insights.sort((a, b) => {
    const order = { blocker: 0, friction: 1, "paper-cut": 2 };
    return order[a.severity] - order[b.severity] || b.citations.length - a.citations.length;
  });
}

// --- Hypotheses builder (from hypotheses/page.tsx) ---
function buildHypotheses(
  themes: ReturnType<typeof extractThemes>,
  jtbds: ReturnType<typeof extractAllJTBDs>
): Hypothesis[] {
  const hypotheses: Hypothesis[] = [
    {
      id: "auto-start-gpu",
      title: "Auto-Start Will Recover Lost GPU Windows",
      statement:
        "We believe that providing automated job start when GPUs become available will eliminate missed allocation windows and reduce the emotional burden — particularly for teams crossing midnight timezone boundaries.",
      status: "supported",
      themes: ["GPU Scarcity & Unpredictability", "GPU Allocation Anxiety", "GPU Resource Contention"],
      jtbds: jtbds.filter(
        (j) => j.job.toLowerCase().includes("auto") || j.job.toLowerCase().includes("gpu") || j.job.toLowerCase().includes("allocation")
      ),
      participants: [],
    },
    {
      id: "streamlined-onboarding",
      title: "Guided Onboarding Will Accelerate Time-to-Productivity",
      statement:
        "We believe that replacing wiki-based onboarding with a guided, automated flow will reduce ramp-up time from months to days.",
      status: "supported",
      themes: ["Onboarding Overwhelm", "Documentation Gaps"],
      jtbds: jtbds.filter(
        (j) => j.job.toLowerCase().includes("onboarding") || j.job.toLowerCase().includes("documentation") || j.job.toLowerCase().includes("ramp")
      ),
      participants: [],
    },
    {
      id: "non-destructive-env",
      title: "Non-Destructive Environments Will Unblock Iteration",
      statement:
        "We believe that decoupling dependencies from dev box provisioning will let engineers switch branches without destroying their environment.",
      status: "partially-supported",
      themes: ["Environment Instability", "Forced Role Expansion"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("branch") || j.job.toLowerCase().includes("dev environment") || j.job.toLowerCase().includes("environment")
      ),
      participants: [],
    },
    {
      id: "reliable-tooling",
      title: "Stable Tooling Will Remove Daily Blockers",
      statement:
        "We believe that improving platform stability and monitoring tool availability will eliminate daily workflow interruptions.",
      status: "supported",
      themes: ["Environment Instability", "Flying Blind Without Observability", "Emotional Cost of Tooling"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("reliable") || j.job.toLowerCase().includes("monitoring") || j.job.toLowerCase().includes("tooling") || j.job.toLowerCase().includes("observ")
      ),
      participants: [],
    },
    {
      id: "production-testing",
      title: "Real-World Testing Will Prevent Multi-Month Delays",
      statement:
        "We believe that testing new features against production training scenarios before release will prevent teams from being blocked by broken features. ⚠️ Evidence strongest from Morgan.",
      status: "partially-supported",
      themes: ["Feeling Like Unpaid Testers", "Mismatch Between Claims and Reality"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("feature") || j.job.toLowerCase().includes("work as advertised") || j.job.toLowerCase().includes("test")
      ),
      participants: [],
    },
    {
      id: "actionable-support",
      title: "Contextual Docs & Self-Serve Support Will Reduce Escalations",
      statement:
        "We believe that replacing scattered wikis with contextual documentation and self-serve diagnostic tools will let teams resolve issues independently.",
      status: "partially-supported",
      themes: ["Documentation Gaps", "Ad-hoc Knowledge Sharing", "Informal Knowledge Networks"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("support") || j.job.toLowerCase().includes("documentation") || j.job.toLowerCase().includes("knowledge")
      ),
      participants: [],
    },
    {
      id: "reduce-orchestration",
      title: "Reduced Manual Orchestration Will Free Up Research Time",
      statement:
        "We believe that automating experiment queuing, scheduling, and GPU lifecycle management will let researchers focus on science instead of infrastructure.",
      status: "untested",
      themes: ["Forced Role Expansion", "Slowness during execution and monitoring", "Undocumented Complexity"],
      jtbds: jtbds.filter(
        (j) => j.job.toLowerCase().includes("orchestration") || j.job.toLowerCase().includes("manual") || j.job.toLowerCase().includes("automat")
      ),
      participants: [],
    },
    {
      id: "close-openai-gap",
      title: "Closing the OpenAI Tooling Gap Will Retain Talent",
      statement:
        "We believe that matching key OpenAI developer experience patterns — integrated notifications, chatbot debugging, and self-serve diagnostics — will improve retention.",
      status: "supported",
      themes: ["OpenAI vs Microsoft Experience Gap", "Chatbots as Force Multipliers"],
      jtbds: jtbds.filter(
        (j) => j.job.toLowerCase().includes("openai") || j.job.toLowerCase().includes("chatbot") || j.job.toLowerCase().includes("self-serve")
      ),
      participants: [],
    },
    {
      id: "framework-customization",
      title: "Framework Customization Will Prevent Strategic Churn",
      statement:
        "We believe that supporting custom training frameworks will retain advanced teams building agentic training workflows. ⚠️ N=1 evidence (Quinn).",
      status: "partially-supported",
      themes: ["Undocumented Complexity"],
      jtbds: jtbds.filter(
        (j) => j.job.toLowerCase().includes("framework") || j.job.toLowerCase().includes("custom") || j.job.toLowerCase().includes("agentic")
      ),
      participants: [],
    },
  ];

  for (const h of hypotheses) {
    const participants = new Set<string>();
    for (const j of h.jtbds) participants.add(j.participant);
    for (const themeName of h.themes) {
      const theme = themes.find((t) => t.theme === themeName);
      if (theme) for (const p of theme.participants) participants.add(p);
    }
    h.participants = [...participants];
  }
  hypotheses.sort((a, b) => b.participants.length - a.participants.length);
  return hypotheses;
}

export default function AnalysisPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const jtbds = extractAllJTBDs(interviews);

  const evidence = buildEvidence(themes, interviews);
  const hypotheses = buildHypotheses(themes, jtbds);
  const opportunitySections = buildOpportunitySections(themes, interviews);
  const insights = buildInsights(themes, interviews);

  const sourceTypeMap: Record<string, string> = {};
  for (const interview of interviews) {
    sourceTypeMap[interview.participant] = interview.sourceType;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Deep Analysis</h1>
      <p className="text-gray-600 mb-8">
        Evidence, hypotheses, opportunities, and UX insights from{" "}
        {interviews.length} interviews — all in one view.
      </p>
      <AnalysisClient
        evidence={evidence}
        hypotheses={hypotheses}
        opportunitySections={opportunitySections}
        insights={insights}
        totalInterviews={interviews.length}
        sourceTypeMap={sourceTypeMap}
      />
    </div>
  );
}
