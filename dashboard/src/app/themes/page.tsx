import { loadInterviews, extractThemes } from "@/lib/interviews";
import HeatmapClient from "./heatmap-client";

// Stakeholder-readable theme definitions (from Mouse + Counter-Analyst)
const themeDefinitions: Record<string, string> = {
  "Documentation Gaps":
    "Critical platform knowledge is scattered across wikis, Teams chats, and tribal memory — new researchers spend months assembling a mental model that should take days.",
  "GPU Resource Contention":
    "Teams compete for scarce GPU resources with no transparency into allocation, scheduling, or priority — forcing defensive behaviors like dummy jobs and priority inflation.",
  "GPU Scarcity & Unpredictability":
    "GPU availability ranges from 2 minutes to 60 days for the same request type, making experiment planning impossible and forcing midnight monitoring.",
  "GPU Allocation Anxiety":
    "The uncertainty of GPU availability creates chronic stress — 5 of 8 participants describe monitoring queues obsessively and gaming priority systems to secure compute. Should be blocker-level.",
  "Flying Blind Without Observability":
    "Monitoring tools are unreliable, fragmented across 5+ surfaces, and lack root-cause diagnostics — researchers debug blind.",
  "Environment Instability":
    "Dev environments, services, and infrastructure break unpredictably — researchers lose work to outages, config drift, and platform changes.",
  "Forced Role Expansion":
    "Researchers must become infrastructure engineers, debuggers, and ops specialists — spending more time managing platform concerns than doing science.",
  "Emotional Cost of Tooling":
    "The daily experience of fighting unreliable tools creates frustration, anxiety, and burnout — a direct retention risk for talent who compare to competitors.",
  "Onboarding Overwhelm":
    "New researchers face scattered docs, manual access requests, and no guided path — Elsie measured a 6-month proficiency ramp instead of days.",
  "OSB as Primary Bottleneck":
    "Vu encounters OSB (orchestration/scheduling) as a bottleneck in evaluation workflows. Evidence from 1 of 8 participants — important for Vu but not representative of broader usage.",
  "Ad-hoc Knowledge Sharing":
    "Critical knowledge lives in Teams chats and informal conversations with no structured capture — creating fragile oral traditions that break when key people are unavailable.",
  "Informal Knowledge Networks":
    "Researchers rely on personal networks to learn how the platform works — knowledge transfer depends on who you know, not what's documented.",
  "Undocumented Complexity":
    "The platform has hidden complexity — undocumented configs, implicit dependencies, and agentic training workflows requiring deep customization. Yufan's team left because of this.",
  "OpenAI vs Microsoft Experience Gap":
    "Researchers with OpenAI experience describe better integrated tooling, notifications, and chatbot-driven debugging — creating unfavorable comparisons and talent retention risk.",
  "Slowness during execution and monitoring":
    "Execution and monitoring workflows are sluggish — long job waits, slow dashboards, and compounding delays across the research cycle.",
};

// --- Community Signal: static data from Teams channel analysis ---
// These are NOT extracted from interview markdown — they come from a separate
// query of the Project Orange community Teams channel (12 distinct themes).
export interface CommunityTheme {
  name: string;
  volume: "HIGH" | "MEDIUM" | "LOW";
  source: string;
  overlapsWith: string[]; // interview theme names this correlates with
}

const communityThemes: CommunityTheme[] = [
  { name: "GPU Allocation & Job Window Visibility", volume: "HIGH", source: "Teams Channel", overlapsWith: ["GPU Scarcity & Unpredictability", "GPU Allocation Anxiety"] },
  { name: "GPU Reliability vs Allocation Confusion", volume: "MEDIUM", source: "Teams Channel", overlapsWith: ["GPU Scarcity & Unpredictability"] },
  { name: "Job Management & Lost Work", volume: "MEDIUM", source: "Teams Channel", overlapsWith: ["GPU Resource Contention"] },
  { name: "Onboarding Friction", volume: "HIGH", source: "Teams Channel", overlapsWith: ["Onboarding Overwhelm"] },
  { name: "Documentation Gaps & Discoverability", volume: "HIGH", source: "Teams Channel", overlapsWith: ["Documentation Gaps"] },
  { name: "Tool Fragmentation & Context Switching", volume: "MEDIUM", source: "Teams Channel", overlapsWith: ["Undocumented Complexity"] },
  { name: "Community Channel as \"Black Hole\"", volume: "LOW", source: "Teams Channel", overlapsWith: ["Informal Knowledge Networks"] },
  { name: "brix-git & Repo Sync", volume: "MEDIUM", source: "Teams Channel", overlapsWith: [] },
  { name: "Cluster Availability & Upgrades", volume: "MEDIUM", source: "Teams Channel", overlapsWith: ["GPU Resource Contention"] },
  { name: "CaaS Usage & Limits", volume: "LOW", source: "Teams Channel", overlapsWith: [] },
  { name: "Model Deployment & Encryption", volume: "LOW", source: "Teams Channel", overlapsWith: [] },
  { name: "Governance & Naming", volume: "LOW", source: "Teams Channel", overlapsWith: [] },
];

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

  // --- Classify themes by evidence basis ---
  // "direct" = at least 1 direct quote from any participant (main table)
  // "inferred" = 0 direct quotes across ALL participants (accordion)
  const directThemes = themes.filter(t => t.quotes.length > 0);
  const inferredThemes = themes.filter(t => t.quotes.length === 0);

  // --- Signal quality + noise detection ---
  const GENERIC_KEYWORDS = new Set([
    'complexity', 'complex', 'complicated', 'convoluted',
    'process', 'system', 'issues', 'problems', 'time', 'work',
    'simple', 'difficult', 'hard',
  ]);

  const themeSignals: Record<string, {
    quality: 'strong' | 'moderate' | 'none';
    directQuoteParticipants: number;
    isNoisy: boolean;
    noiseReason?: string;
  }> = {};

  for (const theme of themes) {
    const uniqueQuoteParticipants = new Set(theme.quotes.map(q => q.participant)).size;
    const isDirect = theme.quotes.length > 0;
    const quality: 'strong' | 'moderate' | 'none' = !isDirect
      ? 'none'
      : uniqueQuoteParticipants >= 3 ? 'strong' : 'moderate';

    let isNoisy = false;
    let noiseReason: string | undefined;

    // 1. Generic keyword ratio: >50% generic → noisy
    const genericCount = theme.keywords.filter(kw => GENERIC_KEYWORDS.has(kw)).length;
    if (theme.keywords.length > 0 && genericCount / theme.keywords.length > 0.5) {
      isNoisy = true;
      noiseReason = 'Mostly generic keywords';
    }

    // 2. High keyword overlap with another theme (>50% of shorter keyword list)
    if (!isNoisy) {
      const keywordSet = new Set(theme.keywords);
      for (const other of themes) {
        if (other.theme === theme.theme) continue;
        const overlap = other.keywords.filter(kw => keywordSet.has(kw)).length;
        const minLen = Math.min(theme.keywords.length, other.keywords.length);
        if (minLen > 0 && overlap / minLen > 0.5) {
          isNoisy = true;
          noiseReason = `High keyword overlap with "${other.theme}"`;
          break;
        }
      }
    }

    // 3. Inferred themes matching many participants = likely noise
    if (!isNoisy && !isDirect && theme.count >= 5) {
      isNoisy = true;
      noiseReason = 'Matches many participants but no direct evidence';
    }

    themeSignals[theme.theme] = {
      quality,
      directQuoteParticipants: uniqueQuoteParticipants,
      isNoisy,
      noiseReason,
    };
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Theme Heatmap</h1>
      <p className="text-gray-600 mb-8">
        Pain points across participants. Click any colored square to see quotes
        and evidence.
      </p>

      <HeatmapClient
        directThemes={directThemes}
        inferredThemes={inferredThemes}
        themeSignals={themeSignals}
        participants={participants}
        participantSourceTypes={participantSourceTypes}
        painsByThemeAndParticipant={painsByThemeAndParticipant}
        inferenceEvidence={inferenceEvidence}
        totalInterviews={interviews.length}
        themeDefinitions={themeDefinitions}
        communityThemes={communityThemes}
      />
    </div>
  );
}
