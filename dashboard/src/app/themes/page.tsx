import { loadInterviews, extractThemes, getStudies } from "@/lib/interviews";
import { themeQuotes } from "@/data/theme-quotes";
import HeatmapClient from "./heatmap-client";
import { MarvinToggle } from "@/components/marvin-toggle";

// Stakeholder-readable theme definitions (from Mouse + Counter-Analyst)
const themeDefinitions: Record<string, string> = {
  "GPU Scarcity & Allocation":
    "Teams compete for scarce GPUs with no transparency into scheduling — wait times range from 2 minutes to 60 days, forcing defensive hoarding, midnight monitoring, and dummy jobs to hold resources.",
  "Documentation & Knowledge Gaps":
    "Critical platform knowledge is scattered across wikis, Teams chats, and tribal memory — docs are outdated or misleading, forcing researchers into months-long discovery cycles and source-code reading.",
  "Onboarding Friction":
    "New researchers face a 6-month proficiency ramp: scattered docs, sequential access provisioning, and no guided path from environment setup to first successful job.",
  "Platform & Environment Instability":
    "Dev environments, VPN, and infrastructure break unpredictably — researchers lose work to outages, restart laptops every other day, and SSH directly to machines because UIs are too slow.",
  "Observability Gaps":
    "Monitoring tools are unreliable, fragmented across 5+ surfaces, and lack root-cause diagnostics — researchers debug blind and escalate everything.",
  "Tools & Workflow Friction":
    "Platform tools require workarounds, break without changelogs, and force multi-step manual processes — researchers spend more time fighting tooling than using it.",
  "Researcher Burden & Emotional Cost":
    "Scientists serve dual roles as infrastructure engineers, losing hours to debugging instead of research — creating frustration, burnout, and retention risk.",
  "Competitive Experience Gap":
    "Researchers with external experience describe better integrated tooling, automated debugging, and self-serve diagnostics — creating unfavorable comparisons with competitor platforms.",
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
    overlapsWith: ["GPU Scarcity & Allocation"],
    description: "Researchers cannot reprioritize GPU jobs via CLI due to outdated BuildCLI client — jobs remain blocked.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Multiple threads report 'unknown command change-priority for BuildCLI' errors when attempting to reprioritize allocated GPU jobs. Users resort to web CloudDev workarounds instead of standard CLI. Known issue acknowledged by platform team, but no upgrade timeline communicated. GPU jobs remain stuck without ability to adjust priority, forcing researchers to cancel and resubmit.",
    volumeContext: "Discussed in 8-12 distinct threads over the past 2 months"
  },
  { 
    name: "Access Propagation Delays", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["Onboarding Friction"],
    description: "Approved access takes days to propagate through IdentitySync — researchers cannot start work despite approval.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "6-8 threads describe researchers with approved access waiting days for clusters to appear in their config files. IdentitySync delays are invisible to users — they follow official docs, access shows as approved, but clusters remain inaccessible. Some users discover they were assigned Reader role instead of User role without notification, further delaying actual access.",
    volumeContext: "Discussed in 6-8 distinct threads over the past 2 months"
  },
  { 
    name: "Role Assignment Confusion", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Onboarding Friction"],
    description: "Users granted wrong roles (Reader vs User) without realizing, blocking basic operations.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Threads reveal confusion over Reader vs User roles and uncertainty about whether access-group membership is still required. Even experienced users and infra responders debate current access model. Role assignment is invisible to end users until they attempt operations and fail with cryptic errors.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "Environment Path Confusion (4-way)", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Documentation & Knowledge Gaps", "Tools & Workflow Friction"],
    description: "BuildCLI vs web CloudDev vs WSL vs VS Code — researchers unsure which environment is canonical.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "4-6 threads show confusion over which development environment to use. Each path has different auth, different UI, different capabilities (storage persistence, GPU access, CPU-only limitations). No official guidance on canonical workflow. Different environments behave differently for the same operations, forcing researchers to experiment or ask in channel.",
    volumeContext: "Mentioned in 4-6 distinct threads"
  },
  { 
    name: "CloudDev as Universal Workaround", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Researcher Burden & Emotional Cost"],
    description: "CloudDev increasingly used as catch-all fix regardless of original issue — workaround becomes the product.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Pattern emerging where CloudDev is recommended for GPU priority issues, access problems, CLI failures, and environment questions. Originally designed for development, now functions as universal escape hatch. Researchers default to CloudDev even when not appropriate, because it bypasses broken CLI workflows.",
    volumeContext: "Mentioned in 4-6 distinct threads"
  },
  { 
    name: "Documentation Actively Misleading", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["Documentation & Knowledge Gaps"],
    description: "Docs don't reflect fast-moving platform changes — following instructions leads to failures.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "6-8 threads follow the pattern 'followed the doc, still broken.' Getting Started guides have branching paths that confuse. Critical info (like BuildCLI version requirements, IdentitySync delays, access-group membership) discovered socially in Teams channel, not through documentation. Docs are not just incomplete — they're outdated and actively mislead users.",
    volumeContext: "Discussed in 6-8 distinct threads over the past 2 months"
  },
  { 
    name: "Platform Reliability & Infra Instability", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Platform & Environment Instability"],
    description: "RepoSync, CloudDev creation, and cluster health fail unpredictably — blocking daily workflows.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "5-8 threads report RepoSync stuck in creation loops for hours, CloudDev creation hanging indefinitely, CrashLoopBackOffs in logging components (LogCollector), clusters reporting unhealthy nodes unexpectedly. Resource exhaustion (CPUs) even when GPUs available surprises users. Reliability is now its own standalone theme, not just a subset of GPU issues.",
    volumeContext: "Mentioned in 5-8 distinct threads"
  },
  { 
    name: "Tribal Knowledge Over Docs", 
    volume: "HIGH", 
    source: "Teams Channel", 
    overlapsWith: ["Documentation & Knowledge Gaps"],
    description: "Critical platform knowledge exists only in Teams channel history and informal conversations.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Teams channel functions as de facto support, documentation, and knowledge base. Critical info not in official docs — BuildCLI upgrade workarounds, IdentitySync delay timelines, role assignment rules, CloudDev use cases. High cognitive load for researchers forced into infra debugging. Success depends on who you know and whether you can find the right Teams thread.",
    volumeContext: "Cross-cutting pattern across most threads"
  },
  { 
    name: "Unexpected Resource Exhaustion", 
    volume: "LOW", 
    source: "Teams Channel", 
    overlapsWith: ["GPU Scarcity & Allocation"],
    description: "CPUs exhausted even when GPUs available — surprises researchers planning experiments.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "A few threads report CPU exhaustion blocking job submission despite GPU quota remaining. Researchers don't expect CPU to be the bottleneck when requesting GPU resources. Lack of visibility into multi-dimensional resource limits (GPU + CPU + memory) makes capacity planning impossible.",
    volumeContext: "Raised in 2-3 distinct threads"
  },
  { 
    name: "RepoSync Creation Failures", 
    volume: "MEDIUM", 
    source: "Teams Channel", 
    overlapsWith: ["Platform & Environment Instability", "Tools & Workflow Friction"],
    description: "RepoSync repositories stuck in creation loops for hours, blocking development workflows.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Threads report RepoSync failing to complete creation, stuck in loops, or timing out. Blocks daily development — researchers cannot clone repos or sync changes. Requires manual intervention or waiting for eventual success. No clear troubleshooting path or status visibility.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "Logging Infrastructure Failures", 
    volume: "LOW", 
    source: "Teams Channel", 
    overlapsWith: ["Observability Gaps"],
    description: "LogCollector CrashLoopBackOffs and logging infrastructure issues reduce observability.",
    channelContext: "Acme Platform Community Channel — open forum for ML researchers and platform users",
    discussionSummary: "Threads mention LogCollector components in CrashLoopBackOff state, reducing logging coverage and observability. Researchers attempting to debug other issues discover logging infrastructure itself is failing, compounding 'flying blind' problem.",
    volumeContext: "Raised in 1-2 distinct threads"
  },
];

// Severity overrides — stakeholder-curated severity per theme
// Falls back to auto-calculated severity from participant ratio if not listed
const themeSeverityOverrides: Record<string, string> = {
  "GPU Scarcity & Allocation": "critical",
  "Documentation & Knowledge Gaps": "critical",
  "Onboarding Friction": "high",
  "Platform & Environment Instability": "high",
  "Observability Gaps": "high",
  "Tools & Workflow Friction": "high",
  "Researcher Burden & Emotional Cost": "high",
  "Competitive Experience Gap": "moderate",
};

export default function ThemesPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const participants = interviews.map((i) => i.participant);
  const participantSourceTypes = Object.fromEntries(
    interviews.map((i) => [i.participant, i.sourceType])
  );
  const participantStudies = Object.fromEntries(
    interviews.map((i) => [i.participant, i.study])
  );
  const studies = getStudies();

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

  // Ensure curated themes that weren't extracted still appear in the heatmap
  for (const [themeName, curatedQuotes] of Object.entries(themeQuotes)) {
    if (curatedQuotes.length === 0) continue;
    if (themes.some((t) => t.theme === themeName)) continue;
    const uniqueParticipants = [
      ...new Set(curatedQuotes.map((cq) => cq.participant)),
    ];
    themes.push({
      theme: themeName,
      keywords: themeName
        .toLowerCase()
        .replace(/[&/\\#+()$~%.'"!:*?,<>{}[\]—–-]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length >= 3),
      participants: uniqueParticipants,
      quotes: curatedQuotes.map((cq) => ({
        text: cq.quote,
        participant: cq.participant,
      })),
      severity: (themeSeverityOverrides[themeName] as "blocker" | "friction" | "paper-cut") || "paper-cut",
      count: uniqueParticipants.length,
    });
  }

  // Only show themes with direct quote evidence
  const directThemes = themes.filter(t => t.quotes.length > 0);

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
        themes={directThemes}
        participants={participants}
        participantSourceTypes={participantSourceTypes}
        participantStudies={participantStudies}
        painsByThemeAndParticipant={painsByThemeAndParticipant}
        totalInterviews={interviews.length}
        themeDefinitions={themeDefinitions}
        communityThemes={communityThemes}
        themeSeverityOverrides={themeSeverityOverrides}
        studies={studies}
      />
    </div>
  );
}
