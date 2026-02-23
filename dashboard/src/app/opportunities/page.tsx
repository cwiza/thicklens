import { loadInterviews, extractThemes } from "@/lib/interviews";
import OpportunitiesClient from "./opportunities-client";

export const dynamic = "force-dynamic";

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

function categorize(
  theme: { count: number; severity: string; quotes: { text: string; participant: string }[] },
  total: number
): "quick-win" | "high-impact" | "long-term" {
  const ratio = theme.count / total;
  if (ratio >= 0.6 && theme.quotes.length > 0) return "quick-win";
  if (ratio >= 0.3) return "high-impact";
  return "long-term";
}

export default function OpportunitiesPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);

  const opportunities = themes.map((theme) => {
    const keywords = themeKeywords[theme.theme] || [];
    const painPoints: { text: string; participant: string }[] = [];
    for (const interview of interviews) {
      if (!theme.participants.includes(interview.participant)) continue;
      for (const pain of interview.painPoints) {
        if (keywords.some((kw) => pain.toLowerCase().includes(kw))) {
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

  const sections = [
    {
      label: "🟢 Quick Wins",
      desc: "High evidence, multiple participants — clear signal to act",
      items: quickWins,
    },
    {
      label: "🔵 High-Impact Investments",
      desc: "Strong signal, may require more effort or coordination",
      items: highImpact,
    },
    {
      label: "🟣 Long-Term Bets",
      desc: "Emerging signal — worth watching as more interviews come in",
      items: longTerm,
    },
  ];

  return (
    <OpportunitiesClient
      sections={sections}
      totalInterviews={interviews.length}
    />
  );
}
