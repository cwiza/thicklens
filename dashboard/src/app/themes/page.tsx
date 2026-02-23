import { loadInterviews, extractThemes } from "@/lib/interviews";
import HeatmapClient from "./heatmap-client";

export const dynamic = "force-dynamic";

export default function ThemesPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const participants = interviews.map((i) => i.participant);
  const participantSourceTypes = Object.fromEntries(
    interviews.map((i) => [i.participant, i.sourceType])
  );

  // Build pain points lookup: theme -> participant -> pains[]
  const themeKeywords: Record<string, string[]> = {
    "GPU Reliability & Allocation": ["gpu", "allocation", "cluster"],
    "Onboarding Friction": ["onboarding", "setup", "access"],
    "Tool Fragmentation": ["fragmentation", "tools", "switch"],
    "Documentation Gaps": ["documentation", "docs", "wiki"],
    "Job Management": ["job", "queue", "scheduling"],
    "Monitoring & Observability": ["monitoring", "logs", "metrics"],
    "Manual Repetitive Steps": ["manual", "repetitive", "polling"],
    "Cognitive Load": ["cognitive", "complex", "config"],
    "Support & Communication": ["support", "communication"],
    "Testing & Quality": ["testing", "quality", "bug"],
  };

  const painsByThemeAndParticipant: Record<
    string,
    Record<string, { text: string; participant: string }[]>
  > = {};

  for (const theme of themes) {
    painsByThemeAndParticipant[theme.theme] = {};
    const keywords = themeKeywords[theme.theme] || [];
    for (const interview of interviews) {
      if (!theme.participants.includes(interview.participant)) continue;
      const matched = interview.painPoints.filter((pain) =>
        keywords.some((kw) => pain.toLowerCase().includes(kw))
      );
      if (matched.length > 0) {
        painsByThemeAndParticipant[theme.theme][interview.participant] =
          matched.map((text) => ({ text, participant: interview.participant }));
      }
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Theme Heatmap</h1>
      <p className="text-gray-600 mb-8">
        Pain points across participants. Click any colored square to see quotes
        and evidence.
      </p>

      <HeatmapClient
        themes={themes}
        participants={participants}
        participantSourceTypes={participantSourceTypes}
        painsByThemeAndParticipant={painsByThemeAndParticipant}
        totalInterviews={interviews.length}
      />
    </div>
  );
}
