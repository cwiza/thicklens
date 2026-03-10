import { loadInterviews, extractThemes, getStudies } from "@/lib/interviews";
import OverviewClient from "./overview-client";

export default function OverviewPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const topThemes = themes.slice(0, 5);
  const totalPains = interviews.reduce((s, i) => s + i.painPoints.length, 0);
  const totalQuotes = interviews.reduce((s, i) => s + i.quotes.length, 0);
  const studies = getStudies();

  // Build pain points per theme for the side panel
  const themePainPoints: Record<string, { text: string; participant: string }[]> = {};
  for (const theme of themes) {
    const keywords = theme.keywords;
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
    study: i.study,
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
      studies={studies}
    />
  );
}
