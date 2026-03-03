import { loadInterviews, extractThemes } from "@/lib/interviews";
import { themeQuotes } from "@/data/theme-quotes";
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
    "New researchers face scattered docs, manual access requests, and no guided path — Morgan measured a 6-month proficiency ramp instead of days.",
  "EvalBench as Primary Bottleneck":
    "Alex encounters EvalBench (orchestration/scheduling) as a bottleneck in evaluation workflows. Evidence from 1 of 8 participants — important for Alex but not representative of broader usage.",
  "Ad-hoc Knowledge Sharing":
    "Critical knowledge lives in Teams chats and informal conversations with no structured capture — creating fragile oral traditions that break when key people are unavailable.",
  "Informal Knowledge Networks":
    "Researchers rely on personal networks to learn how the platform works — knowledge transfer depends on who you know, not what's documented.",
  "Undocumented Complexity":
    "The platform has hidden complexity — undocumented configs, implicit dependencies, and agentic training workflows requiring deep customization. Quinn's team left because of this.",
  "OpenAI vs Microsoft Experience Gap":
    "Researchers with OpenAI experience describe better integrated tooling, notifications, and chatbot-driven debugging — creating unfavorable comparisons and talent retention risk.",
  "Slowness during execution and monitoring":
    "Execution and monitoring workflows are sluggish — long job waits, slow dashboards, and compounding delays across the research cycle.",
};

// --- Community Signal: static data from Teams channel analysis ---
// These are NOT extracted from interview markdown — they come from a separate
// query of the Acme Platform community Teams channel (12 distinct themes).
export interface CommunityTheme {
  name: string;
  volume: "HIGH" | "MEDIUM" | "LOW";
  source: string;
  overlapsWith: string[]; // interview theme names this correlates with
  description: string;
  channelContext: string;
  discussionSummary: string;
  volumeContext: string;
}

const communityThemes: CommunityTheme[] = [
  { 
    name: "GPU Allocation & Job Window Visibility", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["GPU Scarcity & Unpredictability", "GPU Allocation Anxiety"],
    description: "Researchers cannot predict when their GPU jobs will run or their position in the queue.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Multiple researchers reported GPU allocation confusion during peak hours. Threads describe uncertainty about job window estimates, no visibility into queue position, and inability to plan work around unpredictable wait times ranging from minutes to days for similar requests.",
    volumeContext: "Discussed in 8+ distinct threads over the past month"
  },
  { 
    name: "GPU Reliability vs Allocation Confusion", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["GPU Scarcity & Unpredictability"],
    description: "Users conflate GPU hardware reliability issues with allocation and availability problems.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Several threads show confusion between broken/faulty GPUs versus unavailable GPUs. Researchers unsure whether failures are hardware issues or simply no capacity, leading to unclear escalation paths and wasted debugging time.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "Job Management & Lost Work", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["GPU Resource Contention"],
    description: "Jobs fail silently or are preempted without warning, causing researchers to lose work in progress.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Threads report jobs disappearing from queues without notification, experiments terminated mid-run with no checkpoint recovery, and work lost due to preemption policies that aren't communicated clearly to users.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "Onboarding Friction", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["Onboarding Overwhelm"],
    description: "New team members spend weeks figuring out basic workflows due to scattered documentation and manual access requests.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "New researchers repeatedly ask foundational questions about setup, access, and basic workflows. Threads show onboarding taking weeks instead of days, with multiple manual steps, unclear prerequisites, and no guided path through the platform's capabilities.",
    volumeContext: "Discussed in 8+ distinct threads over the past month"
  },
  { 
    name: "Documentation Gaps & Discoverability", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["Documentation Gaps"],
    description: "Critical how-tos are buried in old wiki pages, Teams threads, or exist only as tribal knowledge.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Researchers frequently ask questions that have answers somewhere but are impossible to find. Threads reveal documentation spread across wikis, archived Teams messages, and informal knowledge networks. Even experienced users struggle to locate up-to-date instructions.",
    volumeContext: "Discussed in 8+ distinct threads over the past month"
  },
  { 
    name: "Tool Fragmentation & Context Switching", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Undocumented Complexity"],
    description: "Researchers must juggle 5+ separate tools and dashboards with no unified workflow.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Multiple complaints about switching between portals, CLIs, web dashboards, and custom scripts to accomplish basic tasks. No single pane of glass for monitoring, job submission, or environment management. Each tool requires separate auth and has different UI patterns.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "Community Channel as \"Black Hole\"", 
    volume: "LOW", 
    source: "Teams Channel", 
    overlapsWith: ["Informal Knowledge Networks"],
    description: "Questions posted to the community channel go unanswered for days, and signal gets lost in noise.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "A few threads mention questions going unanswered or taking days for a response. Researchers unclear on who monitors the channel or whether it's the right escalation path for their issues.",
    volumeContext: "Raised in 1-2 distinct threads"
  },
  { 
    name: "brix-git & Repo Sync", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: [],
    description: "Performance issues and sync failures with internal git tooling disrupt development workflows.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Threads report slow clones, failed syncs, and timeouts when working with large repositories using the internal brix-git tool. These issues block daily development and force workarounds or manual interventions.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "Cluster Availability & Upgrades", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["GPU Resource Contention"],
    description: "Unannounced cluster maintenance windows cause unexpected downtime and job failures.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Several threads report surprise downtime during cluster upgrades or maintenance. Researchers lose running jobs with no advance warning or migration path. Lack of maintenance schedule visibility makes planning impossible.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "CaaS Usage & Limits", 
    volume: "LOW", 
    source: "Teams Channel", 
    overlapsWith: [],
    description: "Confusion about compute-as-a-service quotas, limits, and authentication failures.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "A couple of threads mention hitting unexplained CaaS quota limits or auth errors when trying to access compute services. Documentation on quotas and troubleshooting is unclear or outdated.",
    volumeContext: "Raised in 1-2 distinct threads"
  },
  { 
    name: "Model Deployment & Encryption", 
    volume: "LOW", 
    source: "Teams Channel", 
    overlapsWith: [],
    description: "Unclear requirements around model encryption and deployment pipelines create compliance uncertainty.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "One or two threads ask about model encryption requirements for deployment and whether certain deployment paths are compliant with security policies. No clear documentation or examples provided.",
    volumeContext: "Raised in 1-2 distinct threads"
  },
  { 
    name: "Governance & Naming", 
    volume: "LOW", 
    source: "Teams Channel", 
    overlapsWith: [],
    description: "Inconsistent naming conventions and governance processes create confusion around resource management.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "A few mentions of confusion over naming standards for projects, resources, or permissions. Governance process unclear when requesting new resources or changing team structures.",
    volumeContext: "Raised in 1-2 distinct threads"
  },
];

// Severity overrides — stakeholder-curated severity per theme
// Falls back to auto-calculated severity from participant ratio if not listed
const themeSeverityOverrides: Record<string, string> = {
  "Documentation Gaps": "critical",
  "GPU Resource Contention": "high",
  "GPU Scarcity & Unpredictability": "critical",
  "GPU Allocation Anxiety": "critical",
  "Flying Blind Without Observability": "high",
  "Environment Instability": "high",
  "Forced Role Expansion": "critical",
  "Emotional Cost of Tooling": "high",
  "Onboarding Overwhelm": "high",
  "EvalBench as Primary Bottleneck": "low",
  "Ad-hoc Knowledge Sharing": "moderate",
  "Informal Knowledge Networks": "moderate",
  "Undocumented Complexity": "high",
  "OpenAI vs Microsoft Experience Gap": "moderate",
  "Slowness during execution and monitoring": "moderate",
};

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

  // Merge curated quotes from Apoc's mining into pipeline-extracted themes
  for (const theme of themes) {
    const curated = themeQuotes[theme.theme];
    if (!curated) continue;
    for (const cq of curated) {
      const isDuplicate = theme.quotes.some(
        (q) =>
          q.text === cq.quote ||
          (q.participant === cq.participant &&
            q.text.length > 20 &&
            cq.quote.includes(q.text.slice(0, 40)))
      );
      if (!isDuplicate) {
        theme.quotes.push({ text: cq.quote, participant: cq.participant });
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
        themeSeverityOverrides={themeSeverityOverrides}
      />
    </div>
  );
}
