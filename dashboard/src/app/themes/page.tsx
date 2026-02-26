import { loadInterviews, extractThemes } from "@/lib/interviews";
import HeatmapClient from "./heatmap-client";
export default function ThemesPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const participants = interviews.map((i) => i.participant);
  const participantSourceTypes = Object.fromEntries(
    interviews.map((i) => [i.participant, i.sourceType])
  );

  // Build pain points lookup: theme -> participant -> pains[]

  const painsByThemeAndParticipant: Record<
    string,
    Record<string, { text: string; participant: string }[]>
  > = {};

  for (const theme of themes) {
    painsByThemeAndParticipant[theme.theme] = {};
    const keywords = theme.keywords;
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

  // Build keyword match evidence: theme -> participant -> matched keywords + context lines
  const inferenceEvidence: Record<string, Record<string, { keyword: string; line: string }[]>> = {};

  for (const theme of themes) {
    inferenceEvidence[theme.theme] = {};
    const keywords = theme.keywords;
    for (const interview of interviews) {
      if (!theme.participants.includes(interview.participant)) continue;
      // Only build evidence for inferred cells (no direct quotes)
      const hasQuotes = theme.quotes.some((q) => q.participant === interview.participant);
      if (hasQuotes) continue;

      const matches: { keyword: string; line: string }[] = [];
      const lines = interview.content.split("\n");
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#") || trimmed.length < 20) continue;
        for (const kw of keywords) {
          if (new RegExp(`\\b${kw}`, "i").test(trimmed)) {
            // Keep only substantive lines, skip metadata/labels
            if (/^\*\*\w+[:\s]/.test(trimmed)) continue;
            if (/^\|/.test(trimmed)) continue;
            matches.push({ keyword: kw, line: trimmed.replace(/^[-*]\s+/, "").slice(0, 200) });
            break;
          }
        }
      }
      if (matches.length > 0) {
        // Deduplicate and limit to 5
        const seen = new Set<string>();
        inferenceEvidence[theme.theme][interview.participant] = matches.filter((m) => {
          if (seen.has(m.line)) return false;
          seen.add(m.line);
          return true;
        }).slice(0, 5);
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
        inferenceEvidence={inferenceEvidence}
        totalInterviews={interviews.length}
      />
    </div>
  );
}
