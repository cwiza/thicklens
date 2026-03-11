import { loadInterviews, extractThemes, getStudies } from "@/lib/interviews";
import { themeQuotes } from "@/data/theme-quotes";
import HeatmapClient from "./heatmap-client";
import { MarvinToggle } from "@/components/marvin-toggle";

// Stakeholder-readable theme definitions (from Mouse + Counter-Analyst)
const themeDefinitions: Record<string, string> = {
  "CI/CD Pipeline Friction":
    "Build and test pipelines are slow, flaky, and unpredictable — wait times range from minutes to hours, tests fail randomly, and deployments hang without clear diagnostics, forcing manual retries and eroding trust in automation.",
  "Documentation & Knowledge Gaps":
    "Critical developer knowledge is scattered across wikis, Slack threads, and tribal memory — docs are outdated or conflicting, forcing engineers into weeks-long discovery cycles and source-code reading just to get started.",
  "Developer Environment Setup":
    "Setting up local dev environments takes days, not hours — dependency conflicts, Docker issues, and 'works on my machine' problems create constant friction, with many developers abandoning local setup for remote dev boxes.",
  "Observability & Debugging":
    "Monitoring tools are fragmented across 5+ dashboards with no integration — alert fatigue is severe (300 alerts/day), logs are scattered and noisy, and engineers debug blind without self-service diagnostics.",
  "Tooling Fragmentation":
    "Teams use inconsistent tools for deployment, testing, and infrastructure — no standardization means constant context-switching, manual copy-paste between systems, and notification overload from disconnected tools.",
  "Cross-Team Collaboration Gaps":
    "Teams work in silos with no visibility into each other's work — leading to duplicated effort, blocked dependencies, unclear ownership during incidents, and integration failures discovered too late.",
  "Developer Burden & Toil":
    "Engineers spend more time on infrastructure and manual ops tasks than writing code — manual deployments, config file tweaking, and ops rotations kill productivity and cause burnout.",
  "Onboarding Friction":
    "New engineers face a 6-month ramp to productivity: scattered docs, sequential access provisioning, and overwhelming system complexity with no clear path from setup to first deploy.",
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
    name: "GitHub Actions Timeout Epidemic", 
    volume: "HIGH", 
    source: "Slack Channel", 
    overlapsWith: ["CI/CD Pipeline Friction"],
    description: "Developers cannot rely on CI builds completing — workflows timeout randomly, forcing constant manual retries.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "Multiple threads report 'workflow timed out after 6 hours' errors when running test suites. No clear pattern — sometimes builds pass, sometimes they hang indefinitely. Developers resort to canceling and re-running workflows 3-5 times until success. Known issue with build cache, but no fix timeline communicated. Teams are padding build timeouts and increasing runner resources, but problem persists.",
    volumeContext: "Discussed in 10-15 distinct threads over the past 2 months"
  },
  { 
    name: "Flaky Test Acceptance", 
    volume: "HIGH", 
    source: "Slack Channel", 
    overlapsWith: ["CI/CD Pipeline Friction"],
    description: "Test failures are expected — developers re-run CI until tests pass, normalizing unreliable automation.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "8-10 threads discuss specific flaky tests that fail 20-40% of the time. Database connection timeouts, race conditions, and timing issues dominate. Teams mark tests as 'skip on CI' or add retry logic. Engineers debate whether to fix flaky tests or just accept them as part of the process. Pattern emerging: manual re-runs are now the workflow.",
    volumeContext: "Discussed in 8-10 distinct threads over the past 2 months"
  },
  { 
    name: "Docker Compose Hangs", 
    volume: "MEDIUM", 
    source: "Slack Channel", 
    overlapsWith: ["Developer Environment Setup"],
    description: "Docker Compose randomly hangs requiring manual kill and restart — happens multiple times daily.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "5-6 threads report Docker Compose hanging on 'docker-compose up' or during normal operation. No clear trigger — happens on both Mac and Linux. Developers share workarounds: 'docker system prune', restarting Docker daemon, killing zombie processes. No root cause identified. Impacts daily dev workflow — forces context-switch and restart cycles.",
    volumeContext: "Mentioned in 5-6 distinct threads"
  },
  { 
    name: "Environment Parity Failures", 
    volume: "MEDIUM", 
    source: "Slack Channel", 
    overlapsWith: ["Developer Environment Setup"],
    description: "Code works locally but fails in staging/production — no environment consistency across dev, staging, prod.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "4-6 threads reveal 'works on my machine' production bugs. Differences in Node versions, environment variables, database configurations between environments. Teams discover production issues during deploy that were never caught locally. Manual environment config files maintained separately, increasing drift. No automated environment parity checks.",
    volumeContext: "Mentioned in 4-6 distinct threads"
  },
  { 
    name: "Deployment Pending Limbo", 
    volume: "MEDIUM", 
    source: "Slack Channel", 
    overlapsWith: ["CI/CD Pipeline Friction"],
    description: "Deployments sit in 'pending' state for hours with no status visibility — eventually someone manually triggers them.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "Pattern emerging where Kubernetes deployments get stuck in 'pending' state. No clear error message. Teams wait, check logs (which show nothing), and eventually delete and recreate the deployment. Suspected issue with resource contention or scheduler, but not confirmed. Blocks releases and forces manual intervention.",
    volumeContext: "Mentioned in 4-6 distinct threads"
  },
  { 
    name: "Alert Fatigue Crisis", 
    volume: "HIGH", 
    source: "Slack Channel", 
    overlapsWith: ["Observability & Debugging"],
    description: "Engineers receive 200-300 alerts per day — most false positives, causing real incidents to be missed.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "6-8 threads describe PagerDuty/Datadog alert overload. Alerts fire for transient issues that self-resolve, thresholds set too aggressively, no alert tuning in years. Engineers admit to ignoring most alerts or muting channels. One incident where critical outage alert was missed in the noise. Team acknowledges alert hygiene is broken but no time allocated to fix.",
    volumeContext: "Discussed in 6-8 distinct threads over the past 2 months"
  },
  { 
    name: "Scattered Documentation Hell", 
    volume: "HIGH", 
    source: "Slack Channel", 
    overlapsWith: ["Documentation & Knowledge Gaps"],
    description: "Docs exist in Confluence, GitHub wikis, Notion, and Slack pins — no single source of truth, most outdated.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "6-8 threads follow the pattern 'where is the doc for X?' with multiple answers pointing to different sources. Setup guides in README conflict with Confluence pages. Notion pages maintained by individual teams. Critical tribal knowledge lives in pinned Slack messages. Engineers report spending hours searching for docs only to find conflicting information. Onboarding docs explicitly marked 'may be outdated.'",
    volumeContext: "Discussed in 6-8 distinct threads over the past 2 months"
  },
  { 
    name: "Tribal Knowledge Dependency", 
    volume: "HIGH", 
    source: "Slack Channel", 
    overlapsWith: ["Documentation & Knowledge Gaps"],
    description: "Critical engineering knowledge exists only in Slack history and informal conversations — new hires can't self-serve.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "#engineering channel functions as de facto knowledge base. Questions like 'how do I deploy to staging?' answered via Slack, not docs. Engineers search channel history for answers. High cognitive load for new hires — success depends on who you know and whether you can find the right thread. Pattern: documentation promised but never created.",
    volumeContext: "Cross-cutting pattern across most threads"
  },
  { 
    name: "Dependency Hell", 
    volume: "MEDIUM", 
    source: "Slack Channel", 
    overlapsWith: ["Developer Environment Setup"],
    description: "Node/Python version conflicts constant — dependency upgrades break half the team's environments.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "Threads report 'npm install failed', 'python version mismatch', system library conflicts. Each engineer has slightly different local setup. Dependency upgrades avoided because they cause environment breakage. Teams maintain .nvmrc and .python-version files but they're often ignored or out of sync. No unified dependency management strategy.",
    volumeContext: "Mentioned in 5-8 distinct threads"
  },
  { 
    name: "Monitoring Dashboard Sprawl", 
    volume: "MEDIUM", 
    source: "Slack Channel", 
    overlapsWith: ["Observability & Debugging", "Tooling Fragmentation"],
    description: "Five monitoring tools with no integration — engineers manually correlate across Datadog, Grafana, CloudWatch, New Relic, and custom dashboards.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "3-5 threads ask 'where do I see X metric?' Different dashboards show different things. Datadog for APM, Grafana for infrastructure, CloudWatch for AWS, New Relic for legacy services, custom dashboard for business metrics. No unified view. During incidents, engineers open 5 tabs and mentally stitch together the picture. Expensive tool sprawl with fragmented coverage.",
    volumeContext: "Mentioned in 3-5 distinct threads"
  },
  { 
    name: "Six-Month Onboarding Ramp", 
    volume: "LOW", 
    source: "Slack Channel", 
    overlapsWith: ["Onboarding Friction"],
    description: "New engineers take 6 months to feel productive — overwhelming complexity, no clear path to first deploy.",
    channelContext: "#engineering — open forum for developers and platform users",
    discussionSummary: "A few threads mention new hires struggling for months. Environment setup takes days, access provisioning is sequential and slow, microservices architecture is undocumented. First production deploy happens 2-3 months in. Teams acknowledge onboarding is broken but lack time to fix systematically.",
    volumeContext: "Raised in 2-3 distinct threads"
  },
];

// Severity overrides — stakeholder-curated severity per theme
// Falls back to auto-calculated severity from participant ratio if not listed
const themeSeverityOverrides: Record<string, string> = {
  "CI/CD Pipeline Friction": "critical",
  "Documentation & Knowledge Gaps": "critical",
  "Developer Environment Setup": "high",
  "Observability & Debugging": "high",
  "Tooling Fragmentation": "high",
  "Cross-Team Collaboration Gaps": "high",
  "Developer Burden & Toil": "high",
  "Onboarding Friction": "high",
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
