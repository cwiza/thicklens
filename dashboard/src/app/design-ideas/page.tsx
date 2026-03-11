"use client";

import { useState } from "react";

type Complexity = "Lightweight" | "Moderate" | "Significant";
type Audience = "IC Researcher" | "Lead & Manager" | "Both";

interface DesignIdea {
  id: number;
  title: string;
  problem: string;
  designDirection: string;
  evidence: {
    themes: string[];
    participantCount: string;
  };
  benefits: string;
  complexity: Complexity;
  audience: Audience;
  source?: "Research" | "PM/UXR Priority";
}

const designIdeas: DesignIdea[] = [
  {
    id: 1,
    title: "GPU Allocation Transparency Dashboard",
    problem:
      "Teams request GPUs blindly with no queue visibility or wait-time predictions. Forces defensive overrequest and dummy jobs to hold resources. A transparent queue view lets researchers make confident resource decisions.",
    designDirection:
      "A real-time queue visualization as the centerpiece — think airport departure board meets Vercel's deployment list. Top section shows a live animated queue with each request as a horizontal bar (color-coded by team), estimated wait time counting down, and position number. Below that, historical allocation charts using area/line graphs showing wait times over the past 7/30/90 days with team-level breakdowns via toggleable series. A sidebar panel shows per-team usage gauges (used/quota) similar to AWS billing dashboards. Key interaction: clicking any queue item expands to show request details, priority tier, and a 'notify me when ready' toggle.",
    evidence: {
      themes: ["GPU Scarcity"],
      participantCount: "8/8",
    },
    benefits: "All researchers",
    complexity: "Moderate",
    audience: "Both",
  },
  {
    id: 2,
    title: "Guided Onboarding Pathfinder",
    problem:
      "Docs branch into 4+ paths (BuildCLI vs CloudDev vs WSL vs VS Code) with no guidance. New researchers waste 2-6 weeks finding the right path. A guided wizard asks about use case and recommends a single sequential path.",
    designDirection:
      "A choose-your-own-adventure wizard with a vertical progress rail on the left (similar to Stripe's onboarding or TurboTax's step indicator). Each step asks one clear question ('What's your primary workflow?' → 'Which IDE do you use?') with large clickable option cards, not dropdowns. A persistent 'you are here' mini-map in the corner shows the full decision tree with only the user's path highlighted, grayed-out branches visible but de-emphasized. Final screen outputs a personalized setup checklist with copy-paste commands. Branching logic means the wizard is 4–6 steps, never 12. Include a 'start over' escape hatch and a 'this doesn't match my situation' feedback button on every step.",
    evidence: {
      themes: ["Documentation & Knowledge Gaps", "Onboarding Friction"],
      participantCount: "5/8",
    },
    benefits: "New hires, researchers switching environments",
    complexity: "Lightweight",
    audience: "IC Researcher",
  },
  {
    id: 3,
    title: "Tribal Knowledge Capture Tool",
    problem:
      "Critical workflows are learned from teammates (2-month discovery cycle), not docs. A searchable internal knowledge base lets teams post solutions once and reuse them.",
    designDirection:
      "A Stack Overflow-style Q&A interface scoped to internal knowledge. Main view is a searchable feed of questions sorted by recent activity or votes. Each question card shows title, tags (by team/tool/workflow), vote count, answer count, and a 'verified answer' badge (green checkmark, set by team leads). Posting flow: rich markdown editor with code block support, auto-suggested tags based on content. Answers support upvoting and a single 'accepted answer' pinned to the top. Side panel shows trending topics, unanswered questions, and top contributors. Tag taxonomy is flat but filterable: team tags (ML Infra, NLP), tool tags (Docker, K8s), workflow tags (training, eval). Similar to Stack Overflow for Teams or Notion Q&A databases.",
    evidence: {
      themes: ["Documentation & Knowledge Gaps"],
      participantCount: "5/8",
    },
    benefits: "Researchers onboarding to teams, team leads",
    complexity: "Lightweight",
    audience: "Both",
  },
  {
    id: 4,
    title: "Monitoring Integration Button (Embedded Observability)",
    problem:
      "Researchers hunt through 5+ tools to debug failed jobs. When monitoring tools are down, they're \"flying blind.\" An integrated observability surface aggregates logs, metrics, and errors in one place.",
    designDirection:
      "A unified log/metric/trace panel that embeds directly in the development workflow — not a separate tool, but a collapsible drawer or split-pane that appears contextually when a job fails or a build errors out. Similar to Datadog's trace waterfall or Grafana's Explore view, but scoped automatically to the user's active job/deployment. Three tabs: Logs (streaming, filterable, with search highlighting), Metrics (CPU/memory/GPU utilization sparklines for the job's timeframe), and Traces (waterfall diagram for distributed calls). A 'one-click correlate' button links a log error to the relevant metric spike and trace span. The key design principle: zero navigation to get from 'my job failed' to 'here's what went wrong.'",
    evidence: {
      themes: ["Observability Gaps"],
      participantCount: "4/8",
    },
    benefits: "All researchers",
    complexity: "Significant",
    audience: "IC Researcher",
  },
  {
    id: 5,
    title: "GPU Allocation SLA Tracker",
    problem:
      "Wait times range from 2 minutes to 60 days with zero predictability. No SLA visibility. A dashboard showing historical allocation times and failure patterns sets expectations and surfaces systemic issues.",
    designDirection:
      "A status-page-inspired SLA dashboard (think Atlassian Statuspage or GitHub Status). Top hero section shows current SLA performance as a large percentage with a color-coded ring (green >95%, yellow 90-95%, red <90%). Below, a 90-day uptime-style grid (one square per day, colored by SLA adherence) — immediately recognizable pattern. Expandable sections per team show their specific allocation history as line charts with trend lines indicating improvement or regression over time. A 'worst offenders' callout box highlights the longest wait times in the past 30 days. Footer section shows SLA targets vs. actuals in a simple table. The visual language should feel like an honest accountability tool, not a vanity dashboard.",
    evidence: {
      themes: ["GPU Scarcity", "Platform Instability"],
      participantCount: "8/8",
    },
    benefits: "Team leads, researchers, platform team",
    complexity: "Moderate",
    audience: "Both",
  },
  {
    id: 6,
    title: "Dependency Error Suggester",
    problem:
      "When setup breaks (undocumented dependency changes), researchers resort to trial-and-error or reading source code. A tool that analyzes errors and suggests fixes based on similar issues and changelogs.",
    designDirection:
      "Inline error annotations that appear directly in the terminal output or IDE, similar to GitHub Copilot's code suggestions but for environment and dependency errors. When an error is detected, a highlighted callout box appears below the error line showing: the likely cause (pulled from a 'known issues' database), a suggested fix with a copy-paste command, and a confidence score. Multiple suggestions are ranked by relevance. A 'this fixed it' / 'this didn't help' feedback button trains the system over time. The known issues database has a separate admin view — a simple table with error patterns, solutions, and hit counts, similar to Sentry's issue grouping. The experience should feel like having a senior engineer looking over your shoulder saying 'oh, I've seen this before — try this.'",
    evidence: {
      themes: ["Documentation & Knowledge Gaps", "Tools Friction"],
      participantCount: "5/8",
    },
    benefits: "Researchers troubleshooting, new users",
    complexity: "Moderate",
    audience: "IC Researcher",
  },
  {
    id: 7,
    title: "Environment Parity Debugger",
    problem:
      "Dev and prod environments diverge silently. Researchers lose hours to \"works on my machine\" bugs and restart laptops every other day for VPN issues. A tool comparing environment state highlights mismatches before jobs run.",
    designDirection:
      "A side-by-side diff view comparing local vs. remote environment state — visually identical to a git diff, but for environments instead of code. Left column: local state. Right column: remote/production state. Rows for each dimension: Python version, package versions, env vars, system configs, CUDA version, etc. Matching rows are collapsed/gray; mismatches are highlighted in red/green diff coloring with an explanation of why it matters. A 'sync' button per row offers to fix the mismatch. Top-level summary: '3 critical mismatches, 7 minor differences, 42 matched.' Runs as a pre-flight check before job submission — similar to how Terraform shows a plan before apply. Could also integrate as a VS Code extension panel.",
    evidence: {
      themes: ["Platform Instability", "Researcher Burden"],
      participantCount: "4/8",
    },
    benefits: "Researchers using dev boxes",
    complexity: "Moderate",
    audience: "IC Researcher",
  },
  {
    id: 8,
    title: "Workflow State Preservation on GPU Release",
    problem:
      "When GPUs deallocate (no warning, during sleep), researchers lose work and restart from scratch. Checkpoint/restore lets researchers resume from saved state.",
    designDirection:
      "A checkpoint timeline visualization similar to VS Code's Local History or macOS Time Machine. A vertical timeline on the right edge of the workspace shows save points as dots — auto-saves are small gray dots, manual checkpoints are larger blue dots with user-provided labels. Hovering a dot shows a preview tooltip (timestamp, file changes, memory footprint). One-click restore button on each checkpoint. An auto-save indicator in the status bar pulses subtly every N minutes ('Last checkpoint: 3 min ago'). When a GPU deallocation is detected, a modal appears: 'GPU released — your last checkpoint was 4 minutes ago. Restore now?' with a single button. The key emotion: 'I never have to worry about losing work.'",
    evidence: {
      themes: ["GPU Scarcity", "Researcher Burden"],
      participantCount: "8/8",
    },
    benefits: "Global teams, all researchers",
    complexity: "Significant",
    audience: "IC Researcher",
  },
  {
    id: 9,
    title: "OSB Performance & Metadata Upgrade",
    problem:
      "OSB evaluation tool is slow and lacks multimodal support. Researchers build custom workarounds. Performance upgrade + metadata support enables full evaluation pipeline.",
    designDirection:
      "A performance-first dashboard with three panels. Left panel: a real-time latency chart showing request duration over time (p50/p95/p99 lines), similar to Datadog APM's service view. Center panel: a metadata tagging UI where evaluation runs can be tagged with custom key-value pairs, filterable via a faceted search sidebar (like Elasticsearch/Kibana's discover view). Right panel: a bulk evaluation management table with sortable columns, batch select, and bulk actions (re-run, tag, export). The metadata UI should support both structured tags (model-version: v2.3) and free-text notes. Performance improvements should be visualized as before/after comparisons during rollout. Design should feel like a purpose-built internal tool — dense but not cluttered, optimized for power users who run hundreds of evaluations.",
    evidence: {
      themes: ["Tools & Workflow Friction"],
      participantCount: "2/8 (deep pain)",
    },
    benefits: "Evaluation teams",
    complexity: "Moderate",
    audience: "IC Researcher",
  },
  {
    id: 10,
    title: "Access Propagation Status Tracker",
    problem:
      "Approved access takes days to propagate through IdentitySync invisibly. Researchers wait blindly or post in Teams. A status tracker showing \"approved → syncing → active\" eliminates guessing.",
    designDirection:
      "A pipeline-style progress visualization showing each stage as a connected horizontal bar: Requested → Approved → Syncing → Active. Similar to CI/CD pipeline views in GitHub Actions or GitLab — each stage is a rounded pill, color-coded (gray=pending, blue=in-progress, green=complete, red=failed). The active stage pulses gently. Below the pipeline, a detail card shows: current stage description, estimated time to completion (based on historical averages), and when it entered this stage. A notification preferences section lets users choose: email, Slack, or in-app notification when propagation completes. If stuck, a 'flag for review' button escalates to the identity team. History tab shows past access requests with their total propagation time. The design should communicate 'we know this takes time and we're being transparent about it.'",
    evidence: {
      themes: ["Onboarding Friction", "Platform Instability"],
      participantCount: "Community HIGH volume",
    },
    benefits: "New hires, researchers accessing new clusters",
    complexity: "Lightweight",
    audience: "IC Researcher",
  },
  {
    id: 11,
    title: "Community Fix Agent / Contribution Pipeline",
    problem:
      "Research findings reveal platform pain (GPU scheduling, broken docs, tool friction) but there's no structured way to turn those findings into contributions back to the platform teams. Researchers suffer in silence or post one-off Teams messages. A contribution pipeline — an agent or tool that takes research evidence and generates well-formatted bug reports, feature requests, and doc PRs routed to the right platform team — would close the loop between research discovery and platform improvement.",
    designDirection:
      "A triage interface where research findings are presented as cards in a Kanban-style board: Identified → Draft → Routed → In Progress → Resolved. Each card auto-generates from research evidence — the system pre-fills a draft bug report or feature request using the finding's quotes, participant count, and theme tags. The card editor allows human refinement before routing. Drag-and-drop routing lets a research lead assign cards to the appropriate platform team (GPU Infra, DevEx, Docs, Identity). Each card shows an impact score (computed from participant count × severity × frequency). A leaderboard sidebar shows which teams are most responsive to research-driven fixes. Inspired by Linear's triage queue and GitHub's issue templates — structured enough to be actionable, flexible enough to capture nuance.",
    evidence: {
      themes: ["Tools & Workflow Friction", "Documentation & Knowledge Gaps", "GPU Scarcity", "Platform Instability"],
      participantCount: "7/8",
    },
    benefits: "Researchers (their pain gets acted on), platform teams (structured evidence instead of ad-hoc complaints), research leads (research drives real change)",
    complexity: "Moderate",
    audience: "Both",
  },
  {
    id: 12,
    title: "Onboarding Time-to-Productivity Redesign",
    problem:
      "New developers take 2–6 weeks to become productive, navigating scattered docs, delayed access propagation, and unclear tooling paths. A redesigned first-week experience with role-based setup automation, milestone tracking, and human checkpoints could cut ramp-up time significantly.",
    designDirection:
      "An interactive day-by-day checklist with progress rings — similar to Notion's onboarding or Linear's project tracker. The main view is a vertical timeline divided into Day 1, Week 1, Week 2, Month 1 milestones, each with a completion ring showing percentage done. Tasks within each milestone are checkboxes with contextual links (not just 'set up Docker' but 'set up Docker → click here for your team's Dockerfile'). Role-based branching paths: a dropdown at the top selects role (ML Engineer, DevOps, Full-Stack) and the checklist reshuffles to show role-specific tasks. A mentor matching interface pairs new hires with a buddy and shows the buddy's availability. The crown jewel metric: a 'time to first commit' tracker prominently displayed, gamifying the onboarding with a gentle countdown. Inspired by Stripe's developer onboarding and Notion's getting-started flow.",
    evidence: {
      themes: ["Onboarding Friction", "Documentation & Knowledge Gaps"],
      participantCount: "PM/UXR Priority",
    },
    benefits: "New hires, hiring managers, team leads",
    complexity: "Significant",
    audience: "Lead & Manager",
    source: "PM/UXR Priority",
  },
  {
    id: 13,
    title: "GPU Priority Queue & Scheduling",
    problem:
      "GPU allocation treats all requests equally regardless of urgency, deadline, or project impact. A priority-based scheduling system with clear escalation paths, project-level quotas, and urgency tiers would ensure critical workloads get resources faster while maintaining fairness across teams.",
    designDirection:
      "A Kanban-style priority board similar to Linear's issue board, but for GPU requests. Three or four swim lanes by urgency tier: Critical (red), High (orange), Normal (blue), Background (gray). Each request is a card showing: requester, team, estimated GPU-hours, deadline, and a drag handle for reprioritization within a lane. A capacity gauge per team runs along the top — horizontal bar charts showing allocated vs. quota, so you can see at a glance who's oversubscribed. Escalation flow: clicking 'escalate' on a card bumps it up a tier and notifies the relevant team lead for approval. A fairness score indicator (similar to a credit score visualization) shows each team's allocation balance over time. Admin view shows the full scheduling algorithm's output as a Gantt-style timeline. The experience should feel like a resource-aware project management tool, not a FIFO queue.",
    evidence: {
      themes: ["GPU Scarcity"],
      participantCount: "PM/UXR Priority",
    },
    benefits: "Researchers with deadlines, team leads, platform team",
    complexity: "Significant",
    audience: "Lead & Manager",
    source: "PM/UXR Priority",
  },
  {
    id: 14,
    title: "Code Repository Freshness Dashboard",
    problem:
      "Code repositories go stale with a 90-day update cycle — 3× longer than comparable platforms (e.g., OAI targets 30 days). A dashboard tracking last-commit age per repo, flagging those approaching staleness thresholds, and sending automated nudges could drive teams toward shorter update cycles and healthier codebases. This is a key KPI for engineering health.",
    designDirection:
      "A grid of repo cards — each card represents one repository and is color-coded by freshness: green (updated within 30 days), yellow (30–60 days), orange (60–90 days), red (90+ days). Each card shows: repo name, last commit date, days since update, owner team, and a tiny sparkline showing commit frequency over the past 6 months. The grid is sortable by any dimension (freshest first, stalest first, by team). Clicking a card expands to show commit history, recent contributors, and a 'nudge' button that sends an automated reminder to the owning team. A summary bar at the top shows distribution: '42% green, 28% yellow, 18% orange, 12% red.' Automated nudge configuration lives in a settings panel — set thresholds and message templates per team. Inspired by GitHub's dependency graph and Snyk's project dashboard. The vibe: a health dashboard that makes staleness visible and socially awkward to ignore.",
    evidence: {
      themes: ["Tools & Workflow Friction", "Researcher Burden"],
      participantCount: "PM Priority (KPI)",
    },
    benefits: "Team leads, engineering managers, platform team",
    complexity: "Moderate",
    audience: "Lead & Manager",
    source: "PM/UXR Priority",
  },
  {
    id: 15,
    title: "Unified Developer Experience Dashboard",
    problem:
      "Developers context-switch across 5+ disconnected tools to check builds, GPU queue position, access requests, repo health, and team activity. A single-pane view aggregating key developer metrics with personalized defaults reduces cognitive load and surfaces blockers early.",
    designDirection:
      "A customizable widget-based homepage similar to Notion's dashboard or Jira's project overview — but for developer infrastructure. Default layout: a 2×3 grid of widgets including Build Status (green/red indicators for recent CI runs), GPU Queue Position (your current spot with ETA), Access Requests (pending/approved pipeline), Repo Health (freshness sparklines for your team's repos), Recent Activity (timeline of your actions), and Alerts (filtered to your services). Each widget is draggable, resizable, and dismissible. A widget marketplace lets users add/remove widgets from a catalog. Quick-action buttons float in the top-right: 'New GPU Request', 'File a Bug', 'Check Build.' Personalized alerts appear as a notification bell with unread count. The first-time experience offers preset layouts by role (ML Engineer, DevOps, Manager). Inspired by Grafana's dashboard builder, Datadog's homepage, and macOS Dashboard widgets.",
    evidence: {
      themes: ["Observability Gaps", "Tools & Workflow Friction"],
      participantCount: "PM/UXR Priority",
    },
    benefits: "All developers, team leads",
    complexity: "Significant",
    audience: "Both",
    source: "PM/UXR Priority",
  },
  {
    id: 16,
    title: "Cross-Platform Data Migration Assistant",
    problem:
      "Teams migrating data from external platforms face manual, error-prone processes with no standard tooling or validation. A guided migration wizard with format detection, validation rules, progress tracking, and rollback support would reduce friction and data loss during platform transitions.",
    designDirection:
      "A multi-step wizard (4–5 steps) with a horizontal step indicator at the top — similar to Stripe's payment setup or AWS Migration Hub. Step 1: Source Selection — connect to external platform or upload files, with format auto-detection that displays the detected schema in a code-style preview. Step 2: Mapping — a side-by-side column mapper (source fields on left, target fields on right) with drag-to-connect lines, auto-mapping suggestions highlighted in blue. Step 3: Validation — a report card showing pass/fail/warning counts with expandable details per rule (like ESLint output). Step 4: Preview — a before/after diff view of a data sample showing exactly how records will transform. Step 5: Execute — a progress bar with live record count, estimated time remaining, and a prominent red 'Rollback' button that stays available for 24 hours post-migration. Error rows are captured in a downloadable exception report. The design should feel safe and reversible — migration anxiety is real, and the UI should communicate 'we've got your back.'",
    evidence: {
      themes: ["Tools & Workflow Friction", "Platform Instability"],
      participantCount: "PM Priority",
    },
    benefits: "Teams onboarding from external platforms, data engineers",
    complexity: "Moderate",
    audience: "Both",
    source: "PM/UXR Priority",
  },
];

const complexityBadge = (complexity: Complexity) => {
  switch (complexity) {
    case "Lightweight":
      return "🟢";
    case "Moderate":
      return "🟡";
    case "Significant":
      return "🔴";
  }
};

const audienceBadge = (audience: Audience) => {
  switch (audience) {
    case "IC Researcher":
      return { label: "👩‍💻 IC", classes: "bg-blue-100 text-blue-700" };
    case "Lead & Manager":
      return { label: "📊 Lead", classes: "bg-amber-100 text-amber-700" };
    case "Both":
      return { label: "👥 All", classes: "bg-green-100 text-green-700" };
  }
};

export default function DesignIdeasPage() {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [selectedAudience, setSelectedAudience] = useState<Audience | null>(null);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());
  const [inProgressIds, setInProgressIds] = useState<Set<number>>(new Set());
  const [sortMode, setSortMode] = useState<"default" | "complexity-desc" | "complexity-asc" | "theme">("default");

  const toggleCard = (id: number) => {
    setExpandedCards((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleInProgress = (id: number) => {
    setInProgressIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const isExpanded = (id: number) => expandedCards.has(id);

  // Extract all unique themes
  const allThemes = Array.from(
    new Set(designIdeas.flatMap((idea) => idea.evidence.themes))
  );

  // Filter ideas by selected theme and audience
  const filteredByTheme =
    selectedTheme === null
      ? designIdeas
      : designIdeas.filter((idea) =>
          idea.evidence.themes.includes(selectedTheme)
        );

  const filteredByThemeAndAudience =
    selectedAudience === null
      ? filteredByTheme
      : filteredByTheme.filter((idea) =>
          selectedAudience === "Both"
            ? true
            : idea.audience === selectedAudience || idea.audience === "Both"
        );

  // Sort filtered ideas
  const complexityWeight: Record<string, number> = { "Significant": 3, "Moderate": 2, "Lightweight": 1 };
  const filteredIdeas = [...filteredByThemeAndAudience].sort((a, b) => {
    if (sortMode === "theme") {
      return (a.evidence.themes[0] || "").localeCompare(b.evidence.themes[0] || "");
    }
    if (sortMode === "complexity-desc") {
      return (complexityWeight[b.complexity] ?? 0) - (complexityWeight[a.complexity] ?? 0);
    }
    if (sortMode === "complexity-asc") {
      return (complexityWeight[a.complexity] ?? 0) - (complexityWeight[b.complexity] ?? 0);
    }
    return a.id - b.id;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">
        Design Exploration Ideas
      </h1>
      <p className="text-gray-600 mb-6">
        16 research-backed opportunities for the design team. These are
        exploration starting points, not a roadmap — each idea is backed by
        evidence and participant signals. Items marked <span className="inline-block px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded text-xs font-medium align-middle">PM/UXR</span> were identified as priorities in recent PM &amp; UXR alignment.
      </p>

      {/* Summary Stats */}
      <div className="mb-8 p-4 bg-orange-50 border border-orange-200 rounded-lg space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900">
              {filteredIdeas.length === 16 ? "16" : `${filteredIdeas.length} of 16`} ideas across {allThemes.length} themes
              {selectedAudience && (
                <span className="ml-1 text-gray-500">
                  · filtered to {selectedAudience === "Both" ? "all audiences" : selectedAudience}
                </span>
              )}
              {inProgressIds.size > 0 && (
                <span className="ml-2 text-orange-600">
                  · {inProgressIds.size} in progress
                </span>
              )}
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Hover over theme chips to see related ideas
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {allThemes.map((theme) => (
              <button
                key={theme}
                onClick={() =>
                  setSelectedTheme(selectedTheme === theme ? null : theme)
                }
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  selectedTheme === theme
                    ? "bg-orange-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>
        {/* Audience Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500">Audience:</span>
          {([null, "IC Researcher", "Lead & Manager"] as (Audience | null)[]).map((aud) => {
            const isActive = selectedAudience === aud;
            return (
              <button
                key={aud ?? "all"}
                onClick={() => setSelectedAudience(aud)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-orange-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {aud === null ? "All Audiences" : aud === "IC Researcher" ? "👩‍💻 IC Researcher" : "📊 Lead & Manager"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sort Controls */}
      <div className="mb-4 flex items-center gap-3">
        <span className="text-xs font-medium text-gray-500">Sort:</span>
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => setSortMode("default")}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
              sortMode === "default"
                ? "bg-orange-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Default
          </button>
          <button
            onClick={() =>
              setSortMode(
                sortMode === "complexity-desc" ? "complexity-asc" : "complexity-desc"
              )
            }
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
              sortMode === "complexity-desc" || sortMode === "complexity-asc"
                ? "bg-orange-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Complexity{" "}
            {sortMode === "complexity-desc"
              ? "🔴→🟢"
              : sortMode === "complexity-asc"
                ? "🟢→🔴"
                : "↕"}
          </button>
          <button
            onClick={() => setSortMode("theme")}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
              sortMode === "theme"
                ? "bg-orange-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Group by Theme
          </button>
        </div>
      </div>
      {selectedTheme && (
        <div className="mb-4 flex items-center gap-2">
          <span className="text-sm text-gray-600">
            Showing {filteredIdeas.length} ideas for:
          </span>
          <span className="px-2 py-1 bg-orange-600 text-white rounded text-sm font-medium">
            {selectedTheme}
          </span>
          <button
            onClick={() => setSelectedTheme(null)}
            className="text-sm text-orange-600 hover:text-orange-700 underline"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* Ideas Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredIdeas.map((idea) => (
          <div
            key={idea.id}
            className={`bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-orange-300 hover:shadow-sm transition-all ${
              inProgressIds.has(idea.id) ? "border-l-4 border-l-orange-400" : ""
            }`}
          >
            {/* Card Header - Always Visible, Clickable */}
            <div
              className="p-6 cursor-pointer flex items-start justify-between"
              onClick={() => toggleCard(idea.id)}
            >
              <div className="flex items-start gap-2 flex-1 pr-2">
                <input
                  type="checkbox"
                  checked={inProgressIds.has(idea.id)}
                  onChange={() => toggleInProgress(idea.id)}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-orange-500 accent-orange-500 cursor-pointer flex-shrink-0"
                  title="Mark as being worked on"
                />
                <h3 className="font-semibold text-base text-gray-900">
                  {idea.title}
                </h3>
                {inProgressIds.has(idea.id) && (
                  <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs font-medium whitespace-nowrap flex-shrink-0">
                    In Progress
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${audienceBadge(idea.audience).classes}`}>
                  {audienceBadge(idea.audience).label}
                </span>
                {idea.source === "PM/UXR Priority" && (
                  <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                    PM/UXR
                  </span>
                )}
                <span
                  className="text-xl"
                  title={`Complexity: ${idea.complexity}`}
                >
                  {complexityBadge(idea.complexity)}
                </span>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                    isExpanded(idea.id) ? "rotate-90" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>

            {/* Expandable Content */}
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isExpanded(idea.id)
                  ? "max-h-[1000px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-6 pb-6 space-y-4">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {idea.problem}
                </p>

                {/* Design Direction */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-xs font-semibold text-amber-800 mb-1.5 flex items-center gap-1.5">
                    <span>🎨</span> Design Direction
                  </p>
                  <p className="text-sm text-amber-900 leading-relaxed">
                    {idea.designDirection}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-500">
                      Evidence:
                    </span>
                    <div className="flex gap-1 flex-wrap">
                      {idea.evidence.themes.map((theme) => (
                        <span
                          key={theme}
                          className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
                        >
                          {theme}
                        </span>
                      ))}
                    </div>
                    <span className="ml-auto text-xs font-semibold text-orange-600">
                      {idea.evidence.participantCount} participants
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-500">
                      Benefits:
                    </span>
                    <span className="text-xs text-gray-700">
                      {idea.benefits}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-500">
                      Complexity:
                    </span>
                    <span className="text-xs text-gray-700">
                      {complexityBadge(idea.complexity)} {idea.complexity}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredIdeas.length === 0 && (
        <p className="text-center text-gray-400 py-12 italic">
          No ideas match the selected filters.
        </p>
      )}
    </div>
  );
}
