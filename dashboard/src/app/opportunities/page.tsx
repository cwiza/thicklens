import { loadInterviews, extractThemes } from "@/lib/interviews";
import OpportunitiesClient from "./opportunities-client";

function categorize(
  theme: { count: number; severity: string; quotes: { text: string; participant: string }[] },
  total: number
): "quick-win" | "high-impact" | "long-term" {
  const ratio = theme.count / total;
  // Blockers with strong evidence are quick wins; other blockers are high-impact
  if (ratio >= 0.6 && theme.quotes.length > 0) return "quick-win";
  if (ratio >= 0.6) return "high-impact";
  if (ratio >= 0.3) return "high-impact";
  return "long-term";
}

export default function OpportunitiesPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);

  const opportunities = themes.map((theme) => {
    const keywords = theme.keywords;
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
