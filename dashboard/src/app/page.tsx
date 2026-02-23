import { loadInterviews, extractThemes } from "@/lib/interviews";
import OverviewClient from "./overview-client";

export const dynamic = "force-dynamic";

// Theme keywords mirrored from interviews.ts for pain point matching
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

export default function OverviewPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const topThemes = themes.slice(0, 5);
  const totalPains = interviews.reduce((s, i) => s + i.painPoints.length, 0);
  const totalQuotes = interviews.reduce((s, i) => s + i.quotes.length, 0);

  // Build pain points per theme for the side panel
  const themePainPoints: Record<string, { text: string; participant: string }[]> = {};
  for (const theme of themes) {
    const keywords = themeKeywords[theme.theme] || [];
    const pains: { text: string; participant: string }[] = [];
    for (const interview of interviews) {
      if (!theme.participants.includes(interview.participant)) continue;
      for (const pain of interview.painPoints) {
        if (keywords.some((kw) => pain.toLowerCase().includes(kw))) {
          pains.push({ text: pain, participant: interview.participant });
        }
      }
    }
    themePainPoints[theme.theme] = pains;
  }

  // Serialize only what the client needs (no full content)
  const clientInterviews = interviews.map((i) => ({
    filename: i.filename,
    participant: i.participant,
    date: i.date,
    painPoints: i.painPoints,
    quotes: i.quotes,
    sourceType: i.sourceType,
  }));

  const interviewCount = interviews.filter((i) => i.sourceType === "interview").length;
  const teamsCount = interviews.filter((i) => i.sourceType === "teams-chat").length;

  return (
    <OverviewClient
      interviews={clientInterviews}
      themes={themes}
      topThemes={topThemes}
      totalPains={totalPains}
      totalQuotes={totalQuotes}
      themePainPoints={themePainPoints}
    />
  );
}
