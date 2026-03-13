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
    title: "Self-Service Developer Portal",
    problem:
      "DevOps engineers spend 60% of their time answering the same setup and troubleshooting questions in Slack with no ticketing or prioritization. Support is whoever pings loudest. A self-service portal with automated diagnostics and FAQ would eliminate repetitive requests and free platform engineers to work on systemic improvements.",
    designDirection:
      "A developer home page inspired by Backstage and Vercel's dashboard. Top section: a search bar with AI-assisted query understanding — type 'Docker networking issue' and get matched to known solutions, runbooks, and relevant Slack threads. Below: a categorized grid of self-service actions as large clickable cards — 'Spin Up Environment', 'Check Build Status', 'Troubleshoot Pipeline Failure', 'Request Access'. Each card opens a guided flow (not a docs page). A 'Top 10 This Week' sidebar shows the most-asked questions with one-click answers. For DevOps: an admin dashboard showing request volume, resolution time, and which questions keep recurring — the data to justify building automation. The experience should feel like having a senior engineer on call 24/7.",
    evidence: {
      themes: ["Developer Burden & Toil", "Documentation & Knowledge Gaps"],
      participantCount: "3/3",
    },
    benefits: "All developers, DevOps engineers",
    complexity: "Moderate",
    audience: "Both",
  },
  {
    id: 2,
    title: "Guided Onboarding Pathfinder",
    problem:
      "New engineers take 3 weeks to 3 months to become productive, navigating contradictory setup guides from 2024, cloning colleagues' dotfiles they don't understand, and piecing together tribal knowledge from Slack. There's no single onboarding path — every team has different instructions.",
    designDirection:
      "A choose-your-own-adventure wizard with a vertical progress rail on the left (similar to Stripe's onboarding or TurboTax's step indicator). Each step asks one clear question ('What team are you joining?' → 'What's your primary stack?') with large clickable option cards. Role-based branching: selecting 'DevOps' vs 'Full-Stack' vs 'Staff/Platform' produces a different setup checklist. A persistent 'you are here' mini-map shows the decision tree with only the user's path highlighted. Final screen outputs a personalized setup checklist with copy-paste commands and verification checks ('✅ Docker running', '✅ DB seeded'). A 'time to first commit' tracker gamifies onboarding. Include a 'this doesn't match my situation' feedback button on every step so the guide improves over time.",
    evidence: {
      themes: ["Documentation & Knowledge Gaps", "Developer Environment Setup"],
      participantCount: "3/3",
    },
    benefits: "New hires, team leads tracking onboarding health",
    complexity: "Lightweight",
    audience: "Both",
  },
  {
    id: 3,
    title: "CI/CD Pipeline Standardization Hub",
    problem:
      "Every team maintains custom 800-line pipeline YAML configs cargo-culted from other teams. Nobody understands them. When they break, one DevOps engineer debugs 15 different custom setups. There's no standardized pipeline — builds take 30-40 minutes and the org wastes 40+ engineering hours per week on flaky test retries.",
    designDirection:
      "A pipeline template marketplace inspired by GitHub Actions' starter workflows and Vercel's framework presets. Main view: a catalog of vetted pipeline templates organized by stack (React + Node, Python ML, Go microservice). Each template card shows: estimated build time, flake rate from orgs using it, and a one-click 'adopt' button. Adopting a template generates a PR replacing the team's custom YAML with the standardized version, showing a diff of what changes. A migration dashboard for platform leads shows adoption progress across teams — a horizontal bar chart per team showing 'custom' vs 'standardized' pipeline percentage. A 'pipeline health' leaderboard shows build times and flake rates per team, creating healthy competition. The design principle: make the right thing the easy thing.",
    evidence: {
      themes: ["CI/CD Pipeline Friction", "Tooling Fragmentation"],
      participantCount: "3/3",
    },
    benefits: "All engineering teams, DevOps engineers",
    complexity: "Significant",
    audience: "Both",
  },
  {
    id: 4,
    title: "Flaky Test Dashboard & Auto-Retry",
    problem:
      "Flaky tests cost ~40 engineering hours per week in manual retries across the org. Engineers push a PR, wait 25-30 minutes for CI, then discover a random unrelated test failed and have to re-run. One DevOps engineer wrote a retry script that breaks every time the test framework updates. There's no visibility into which tests are flaky or how much time they waste.",
    designDirection:
      "A test health dashboard with three views. Overview: a 'flake heatmap' — a grid where rows are test suites and columns are days, cells colored by flake frequency (green=stable, yellow=occasional, red=chronic). Clicking a cell drills into specific test runs. Detail view: per-test flake history showing a sparkline of pass/fail over the last 30 days, average retry count, and estimated engineering hours wasted (calculated from build time × retry count). Action panel: toggle auto-retry per test with configurable limits, quarantine chronically flaky tests (they run but don't block merges), and a 'fix bounty' system where flaky tests can be claimed by engineers. A weekly digest email shows the org's top 10 flakiest tests and their cost. Inspired by Buildkite's test analytics and Datadog's CI visibility.",
    evidence: {
      themes: ["CI/CD Pipeline Friction", "Developer Burden & Toil"],
      participantCount: "3/3",
    },
    benefits: "All developers, DevOps engineers, engineering managers",
    complexity: "Moderate",
    audience: "Both",
  },
  {
    id: 5,
    title: "Unified Observability Console",
    problem:
      "When something breaks, engineers check Datadog, CloudWatch, custom dashboards, GitHub Actions logs, and the service mesh UI — tab-switching across 4-5 tools trying to correlate timestamps. Diagnosing what's broken takes 20-30 minutes before anyone can start fixing it. Distributed tracing exists in theory but nobody uses it because the setup is painful and the UI is terrible.",
    designDirection:
      "A single-pane observability view that embeds contextually when a build fails, a deploy errors, or an alert fires — not a separate tool, but a drawer that appears in the developer's workflow. Similar to Datadog's trace waterfall meets Grafana's Explore, but scoped automatically to the relevant service and timeframe. Three tabs: Logs (streaming, filterable, with search highlighting and auto-linked request IDs), Metrics (CPU/memory/latency sparklines correlated to the incident timeframe), and Traces (waterfall diagram across microservices with automatic request ID correlation). A 'one-click correlate' button links a log error to the relevant metric spike and trace span. Key design principle: zero navigation from 'something broke' to 'here's what went wrong.'",
    evidence: {
      themes: ["Observability & Debugging", "Tooling Fragmentation"],
      participantCount: "2/3",
    },
    benefits: "All developers, on-call engineers, platform team",
    complexity: "Significant",
    audience: "IC Researcher",
  },
  {
    id: 6,
    title: "Intelligent Alert Management",
    problem:
      "Engineers receive 300-3,000 alerts per day across Slack channels, but only 5-20 are actually actionable. Alert fatigue is so severe that engineers mute channels entirely — which is dangerous but rational given the noise. There's no signal-to-noise filtering, no deduplication, and no way to distinguish a critical production outage from a transient blip.",
    designDirection:
      "An alert intelligence layer inspired by PagerDuty's intelligent grouping and Sentry's issue deduplication. Main view: a priority inbox showing only actionable alerts, with ML-based scoring that learns from which alerts engineers actually respond to. Alerts are grouped by incident (not individual event), with a severity badge (Critical/Warning/Info) and an 'affected services' tag. A noise dashboard shows suppressed alerts in a collapsible section — visible but not demanding attention. Configuration: per-channel threshold sliders ('alert me only if >3 occurrences in 5 minutes'), and a 'this alert is useless' feedback button that trains the filter. Weekly report: signal-to-noise ratio trend, most-ignored alerts, and suggested suppressions. For platform leads: an alert health score showing the ratio of actionable to total alerts. The goal: make alert channels trustworthy again.",
    evidence: {
      themes: ["Observability & Debugging", "Developer Burden & Toil"],
      participantCount: "2/3",
    },
    benefits: "On-call engineers, DevOps engineers, engineering managers",
    complexity: "Moderate",
    audience: "Both",
  },
  {
    id: 7,
    title: "Deployment Queue Intelligence",
    problem:
      "Everyone marks their deployment as urgent — 50 'urgent' deployments in the queue with no way to distinguish a critical security patch from a UI button color change. DevOps spends 4-5 hours per week manually reordering the queue. There are no business impact signals, no automated prioritization, and no governance.",
    designDirection:
      "A smart deployment queue inspired by Linear's priority board and airport departure boards. Main view: a real-time queue with each deployment as a horizontal card showing: team, requester, change description, stated priority, and a computed 'impact score' (based on files changed, services affected, and deployment history). Cards are color-coded: security patches in red, feature deploys in blue, config changes in gray. An AI-assisted priority suggestion reorders the queue by computed impact — DevOps can accept or override with one click. A 'priority abuse' indicator flags teams that mark >80% of deploys as urgent. Side panel: deployment analytics showing average wait time, throughput by team, and a 'fairness score' ensuring no team monopolizes the queue. The vibe: a transparent, data-driven queue that makes gaming pointless.",
    evidence: {
      themes: ["CI/CD Pipeline Friction", "Developer Burden & Toil"],
      participantCount: "1/3 (deep pain)",
    },
    benefits: "DevOps engineers, team leads, platform team",
    complexity: "Moderate",
    audience: "Lead & Manager",
  },
  {
    id: 8,
    title: "Service Catalog & API Registry",
    problem:
      "There's no catalog of what services exist, what they do, or who owns them. Teams regularly duplicate features — three teams built independent feature flagging systems, another duplicated a notification service after three weeks of work. API contracts change without notification, and consuming teams discover breakages only when production errors spike. It's like working in a library with no catalog system.",
    designDirection:
      "A searchable service catalog inspired by Backstage and Spotify's service directory. Main view: a card grid of all services, each showing: name, owning team, health status (green/yellow/red dot), API endpoint count, last deploy date, and a brief description. Full-text search with faceted filters by team, technology, and capability domain. Clicking a service opens its profile page: API specs (OpenAPI/Swagger rendered inline), SLOs, dependency graph (which services call it and what it calls), ownership and on-call info, and recent changes. API contract testing integration: a 'breaking change' badge appears when an endpoint contract changes, with automatic notification to all consuming services. A 'duplicate detection' feature suggests existing services when teams create new ones matching similar capability keywords.",
    evidence: {
      themes: ["Cross-Team Collaboration", "Documentation & Knowledge Gaps"],
      participantCount: "2/3",
    },
    benefits: "All developers, team leads, platform architects",
    complexity: "Significant",
    audience: "Both",
  },
  {
    id: 9,
    title: "Cross-Team Visibility Board",
    problem:
      "Teams work in silos with no visibility into each other's roadmaps or work in progress. Developers discover conflicts only after weeks of development — surprise API changes break integrations, and there's no shared roadmap or coordination mechanism. It feels like six different companies under one roof.",
    designDirection:
      "A lightweight cross-team activity feed inspired by Linear's project views and GitHub's organization activity. Main view: a filterable timeline of team-level activity — new features in development, upcoming API changes, recent deploys, and announced deprecations. Each entry is a card showing: team, title, status (planned/in-progress/shipped), affected services, and a 'subscribe' button for updates. A 'dependency radar' view shows a network graph of service dependencies with planned changes highlighted — if Team A is changing an API that Team B depends on, both teams see a visual connection with a warning badge. A weekly digest summarizes cross-team activity relevant to each team based on their service dependencies. For leads: a Gantt-style roadmap overlay showing how team timelines intersect. The principle: make silos transparent without adding process overhead.",
    evidence: {
      themes: ["Cross-Team Collaboration", "Tooling Fragmentation"],
      participantCount: "2/3",
    },
    benefits: "All developers, PMs, engineering leads",
    complexity: "Moderate",
    audience: "Lead & Manager",
  },
  {
    id: 10,
    title: "Environment Parity Manager",
    problem:
      "Local development requires 12 Docker containers and takes new hires 1-2 days to set up. Environment drift causes regular 'works on my machine' failures — one developer lost three hours because their local Postgres version silently differed from staging. There are no guardrails, no version checks, and no sync tooling.",
    designDirection:
      "A side-by-side diff view comparing local vs. staging environment state — visually identical to a git diff, but for environments. Left column: local state. Right column: staging/production state. Rows for each dimension: Node version, Postgres version, Docker image tags, env vars, service versions. Matching rows are collapsed/gray; mismatches highlighted in red/green diff coloring with an explanation of impact. A 'sync' button per row offers to fix the mismatch. Top-level summary: '3 critical mismatches, 7 minor differences, 42 matched.' Runs as a pre-flight check: a dev-check command before starting local development. A VS Code extension panel shows environment health as an ambient status bar icon (green/yellow/red). The feeling: confidence that your local environment matches what matters.",
    evidence: {
      themes: ["Developer Environment Setup", "Developer Burden & Toil"],
      participantCount: "1/3 (deep pain)",
    },
    benefits: "All developers, especially new hires",
    complexity: "Moderate",
    audience: "IC Researcher",
  },
  {
    id: 11,
    title: "Tribal Knowledge Capture Tool",
    problem:
      "Critical platform knowledge lives in personal runbooks, copy-pasted Slack answers, and individual docs folders that nobody else can find. One developer wrote her own setup guide but it sits in her personal docs folder unseen. When engineers need to understand how a service works, they ping five people and read three-year-old design docs that may not be accurate.",
    designDirection:
      "A Stack Overflow-style Q&A interface scoped to internal knowledge. Main view: a searchable feed of questions sorted by recent activity or votes. Each question card shows title, tags (by team/service/workflow), vote count, answer count, and a 'verified answer' badge (green checkmark, set by team leads). Posting flow: rich markdown editor with code block support, auto-suggested tags based on content, and a 'convert Slack thread' button that imports an answer directly from a Slack URL. Answers support upvoting and a single 'accepted answer' pinned to the top. Freshness indicators: each answer shows last-verified date, and answers older than 6 months get a yellow 'may be outdated' badge with a 'still accurate' confirmation button. Side panel: trending topics, unanswered questions, and top contributors. The goal: no more Slack archaeology.",
    evidence: {
      themes: ["Documentation & Knowledge Gaps"],
      participantCount: "3/3",
    },
    benefits: "All developers, especially new hires and on-call engineers",
    complexity: "Lightweight",
    audience: "Both",
  },
  {
    id: 12,
    title: "Support Request Triage & Routing",
    problem:
      "There's no ticket system, no priority, nothing for developer support. It's whoever pings loudest in #devops-help gets helped first — which means quiet developers who are stuck get overlooked. DevOps engineers play 'Slack whack-a-mole' answering the same ten questions every day with no way to track, deduplicate, or route requests.",
    designDirection:
      "A lightweight triage interface inspired by Linear's inbox and GitHub Issues' label-based routing. Main view: incoming requests as cards in a Kanban board — New → Triaged → In Progress → Resolved. Each card auto-captures from Slack (via bot integration): requester, timestamp, question text, and auto-suggested category tag (environment, pipeline, access, deployment). Auto-responses: when a request matches a known FAQ (fuzzy match against the knowledge base), the bot replies with the answer and marks the card as 'auto-resolved' — the requester can re-open if needed. Priority signals: requests from engineers blocked on shipping get a yellow 'blocking' badge. For DevOps leads: a weekly report showing request volume by category, average resolution time, and the top 10 questions — data to justify self-service investments. The vibe: structured support that doesn't feel like bureaucracy.",
    evidence: {
      themes: ["Developer Burden & Toil", "Documentation & Knowledge Gaps"],
      participantCount: "1/3 (deep pain)",
    },
    benefits: "DevOps engineers, blocked developers, engineering managers",
    complexity: "Lightweight",
    audience: "Both",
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
        12 research-backed opportunities for the design team. These are
        exploration starting points, not a roadmap — each idea is backed by
        evidence and participant signals. Items marked <span className="inline-block px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded text-xs font-medium align-middle">PM/UXR</span> were identified as priorities in recent PM &amp; UXR alignment.
      </p>

      {/* Summary Stats */}
      <div className="mb-8 p-4 bg-orange-50 border border-orange-200 rounded-lg space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900">
              {filteredIdeas.length === 12 ? "12" : `${filteredIdeas.length} of 12`} ideas across {allThemes.length} themes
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
