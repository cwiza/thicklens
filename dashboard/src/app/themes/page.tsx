import { loadInterviews, extractThemes } from "@/lib/interviews";
import { themeQuotes } from "@/data/theme-quotes";
import HeatmapClient from "./heatmap-client";
import { MarvinToggle } from "@/components/marvin-toggle";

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
// query of the Acme Platform community Teams channel (11 distinct themes).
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
    name: "GPU Priority Management Tool Broken", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["GPU Resource Contention", "GPU Allocation Anxiety"],
    description: "Researchers cannot reprioritize GPU jobs via CLI due to outdated BuildCLI client — jobs remain blocked.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Multiple threads report 'unknown command change-priority for BuildCLI' errors when attempting to reprioritize allocated GPU jobs. Users resort to web CloudDev workarounds instead of standard CLI. Known issue acknowledged by platform team, but no upgrade timeline communicated. GPU jobs remain stuck without ability to adjust priority, forcing researchers to cancel and resubmit.",
    volumeContext: "Discussed in 8-12 distinct threads over the past 2 months"
  },
  { 
    name: "Access Propagation Delays", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["Onboarding Overwhelm"],
    description: "Approved access takes days to propagate through IdentitySync — researchers cannot start work despite approval.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "6-8 threads describe researchers with approved access waiting days for clusters to appear in their config files. IdentitySync delays are invisible to users — they follow official docs, access shows as approved, but clusters remain inaccessible. Some users discover they were assigned Reader role instead of User role without notification, further delaying actual access.",
    volumeContext: "Discussed in 6-8 distinct threads over the past 2 months"
  },
  { 
    name: "Role Assignment Confusion", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Onboarding Overwhelm"],
    description: "Users granted wrong roles (Reader vs User) without realizing, blocking basic operations.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Threads reveal confusion over Reader vs User roles and uncertainty about whether access-group membership is still required. Even experienced users and infra responders debate current access model. Role assignment is invisible to end users until they attempt operations and fail with cryptic errors.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "Environment Path Confusion (4-way)", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Undocumented Complexity", "Tool Fragmentation & Context Switching"],
    description: "BuildCLI vs web CloudDev vs WSL vs VS Code — researchers unsure which environment is canonical.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "4-6 threads show confusion over which development environment to use. Each path has different auth, different UI, different capabilities (storage persistence, GPU access, CPU-only limitations). No official guidance on canonical workflow. Different environments behave differently for the same operations, forcing researchers to experiment or ask in channel.",
    volumeContext: "Mentioned in 4-6 distinct threads"
  },
  { 
    name: "CloudDev as Universal Workaround", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Forced Role Expansion"],
    description: "CloudDev increasingly used as catch-all fix regardless of original issue — workaround becomes the product.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Pattern emerging where CloudDev is recommended for GPU priority issues, access problems, CLI failures, and environment questions. Originally designed for development, now functions as universal escape hatch. Researchers default to CloudDev even when not appropriate, because it bypasses broken CLI workflows.",
    volumeContext: "Mentioned in 4-6 distinct threads"
  },
  { 
    name: "Documentation Actively Misleading", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["Documentation Gaps"],
    description: "Docs don't reflect fast-moving platform changes — following instructions leads to failures.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "6-8 threads follow the pattern 'followed the doc, still broken.' Getting Started guides have branching paths that confuse. Critical info (like BuildCLI version requirements, IdentitySync delays, access-group membership) discovered socially in Teams channel, not through documentation. Docs are not just incomplete — they're outdated and actively mislead users.",
    volumeContext: "Discussed in 6-8 distinct threads over the past 2 months"
  },
  { 
    name: "Platform Reliability & Infra Instability", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Environment Instability"],
    description: "RepoSync, CloudDev creation, and cluster health fail unpredictably — blocking daily workflows.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "5-8 threads report RepoSync stuck in creation loops for hours, CloudDev creation hanging indefinitely, CrashLoopBackOffs in logging components (LogCollector), clusters reporting unhealthy nodes unexpectedly. Resource exhaustion (CPUs) even when GPUs available surprises users. Reliability is now its own standalone theme, not just a subset of GPU issues.",
    volumeContext: "Mentioned in 5-8 distinct threads"
  },
  { 
    name: "Tribal Knowledge Over Docs", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["Informal Knowledge Networks", "Ad-hoc Knowledge Sharing"],
    description: "Critical platform knowledge exists only in Teams channel history and informal conversations.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Teams channel functions as de facto support, documentation, and knowledge base. Critical info not in official docs — BuildCLI upgrade workarounds, IdentitySync delay timelines, role assignment rules, CloudDev use cases. High cognitive load for researchers forced into infra debugging. Success depends on who you know and whether you can find the right Teams thread.",
    volumeContext: "Cross-cutting pattern across most threads"
  },
  { 
    name: "Unexpected Resource Exhaustion", 
    volume: "LOW", 
    source: "Teams Channel", 
    overlapsWith: ["GPU Resource Contention"],
    description: "CPUs exhausted even when GPUs available — surprises researchers planning experiments.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "A few threads report CPU exhaustion blocking job submission despite GPU quota remaining. Researchers don't expect CPU to be the bottleneck when requesting GPU resources. Lack of visibility into multi-dimensional resource limits (GPU + CPU + memory) makes capacity planning impossible.",
    volumeContext: "Raised in 2-3 distinct threads"
  },
  { 
    name: "RepoSync Creation Failures", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Environment Instability"],
    description: "RepoSync repositories stuck in creation loops for hours, blocking development workflows.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Threads report RepoSync failing to complete creation, stuck in loops, or timing out. Blocks daily development — researchers cannot clone repos or sync changes. Requires manual intervention or waiting for eventual success. No clear troubleshooting path or status visibility.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "Logging Infrastructure Failures", 
    volume: "LOW", 
    source: "Teams Channel", 
    overlapsWith: ["Flying Blind Without Observability"],
    description: "LogCollector CrashLoopBackOffs and logging infrastructure issues reduce observability.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Threads mention LogCollector components in CrashLoopBackOff state, reducing logging coverage and observability. Researchers attempting to debug other issues discover logging infrastructure itself is failing, compounding 'flying blind' problem.",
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
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-2 text-gray-900">Theme Heatmap</h1>
          <p className="text-gray-600">
            Pain points across participants. Click any colored square to see quotes
            and evidence.
          </p>
        </div>
        <MarvinToggle />
      </div>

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
