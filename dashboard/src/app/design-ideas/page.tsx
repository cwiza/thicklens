"use client";

import { useState } from "react";

type Complexity = "Lightweight" | "Moderate" | "Significant";

interface DesignIdea {
  id: number;
  title: string;
  problem: string;
  evidence: {
    themes: string[];
    participantCount: string;
  };
  benefits: string;
  complexity: Complexity;
  source?: "Research" | "PM/UXR Priority";
}

const designIdeas: DesignIdea[] = [
  {
    id: 1,
    title: "GPU Allocation Transparency Dashboard",
    problem:
      "Teams request GPUs blindly with no queue visibility or wait-time predictions. Forces defensive overrequest and dummy jobs to hold resources. A transparent queue view lets researchers make confident resource decisions.",
    evidence: {
      themes: ["GPU Scarcity"],
      participantCount: "8/8",
    },
    benefits: "All researchers",
    complexity: "Moderate",
  },
  {
    id: 2,
    title: "Guided Onboarding Pathfinder",
    problem:
      "Docs branch into 4+ paths (BuildCLI vs CloudDev vs WSL vs VS Code) with no guidance. New researchers waste 2-6 weeks finding the right path. A guided wizard asks about use case and recommends a single sequential path.",
    evidence: {
      themes: ["Documentation & Knowledge Gaps", "Onboarding Friction"],
      participantCount: "5/8",
    },
    benefits: "New hires, researchers switching environments",
    complexity: "Lightweight",
  },
  {
    id: 3,
    title: "Tribal Knowledge Capture Tool",
    problem:
      "Critical workflows are learned from teammates (2-month discovery cycle), not docs. A searchable internal knowledge base lets teams post solutions once and reuse them.",
    evidence: {
      themes: ["Documentation & Knowledge Gaps"],
      participantCount: "5/8",
    },
    benefits: "Researchers onboarding to teams, team leads",
    complexity: "Lightweight",
  },
  {
    id: 4,
    title: "Monitoring Integration Button (Embedded Observability)",
    problem:
      "Researchers hunt through 5+ tools to debug failed jobs. When monitoring tools are down, they're \"flying blind.\" An integrated observability surface aggregates logs, metrics, and errors in one place.",
    evidence: {
      themes: ["Observability Gaps"],
      participantCount: "4/8",
    },
    benefits: "All researchers",
    complexity: "Significant",
  },
  {
    id: 5,
    title: "GPU Allocation SLA Tracker",
    problem:
      "Wait times range from 2 minutes to 60 days with zero predictability. No SLA visibility. A dashboard showing historical allocation times and failure patterns sets expectations and surfaces systemic issues.",
    evidence: {
      themes: ["GPU Scarcity", "Platform Instability"],
      participantCount: "8/8",
    },
    benefits: "Team leads, researchers, platform team",
    complexity: "Moderate",
  },
  {
    id: 6,
    title: "Dependency Error Suggester",
    problem:
      "When setup breaks (undocumented dependency changes), researchers resort to trial-and-error or reading source code. A tool that analyzes errors and suggests fixes based on similar issues and changelogs.",
    evidence: {
      themes: ["Documentation & Knowledge Gaps", "Tools Friction"],
      participantCount: "5/8",
    },
    benefits: "Researchers troubleshooting, new users",
    complexity: "Moderate",
  },
  {
    id: 7,
    title: "Environment Parity Debugger",
    problem:
      "Dev and prod environments diverge silently. Researchers lose hours to \"works on my machine\" bugs and restart laptops every other day for VPN issues. A tool comparing environment state highlights mismatches before jobs run.",
    evidence: {
      themes: ["Platform Instability", "Researcher Burden"],
      participantCount: "4/8",
    },
    benefits: "Researchers using dev boxes",
    complexity: "Moderate",
  },
  {
    id: 8,
    title: "Workflow State Preservation on GPU Release",
    problem:
      "When GPUs deallocate (no warning, during sleep), researchers lose work and restart from scratch. Checkpoint/restore lets researchers resume from saved state.",
    evidence: {
      themes: ["GPU Scarcity", "Researcher Burden"],
      participantCount: "8/8",
    },
    benefits: "Global teams, all researchers",
    complexity: "Significant",
  },
  {
    id: 9,
    title: "OSB Performance & Metadata Upgrade",
    problem:
      "OSB evaluation tool is slow and lacks multimodal support. Researchers build custom workarounds. Performance upgrade + metadata support enables full evaluation pipeline.",
    evidence: {
      themes: ["Tools & Workflow Friction"],
      participantCount: "2/8 (deep pain)",
    },
    benefits: "Evaluation teams",
    complexity: "Moderate",
  },
  {
    id: 10,
    title: "Access Propagation Status Tracker",
    problem:
      "Approved access takes days to propagate through IdentitySync invisibly. Researchers wait blindly or post in Teams. A status tracker showing \"approved → syncing → active\" eliminates guessing.",
    evidence: {
      themes: ["Onboarding Friction", "Platform Instability"],
      participantCount: "Community HIGH volume",
    },
    benefits: "New hires, researchers accessing new clusters",
    complexity: "Lightweight",
  },
  {
    id: 11,
    title: "Community Fix Agent / Contribution Pipeline",
    problem:
      "Research findings reveal platform pain (GPU scheduling, broken docs, tool friction) but there's no structured way to turn those findings into contributions back to the platform teams. Researchers suffer in silence or post one-off Teams messages. A contribution pipeline — an agent or tool that takes research evidence and generates well-formatted bug reports, feature requests, and doc PRs routed to the right platform team — would close the loop between research discovery and platform improvement.",
    evidence: {
      themes: ["Tools & Workflow Friction", "Documentation & Knowledge Gaps", "GPU Scarcity", "Platform Instability"],
      participantCount: "7/8",
    },
    benefits: "Researchers (their pain gets acted on), platform teams (structured evidence instead of ad-hoc complaints), research leads (research drives real change)",
    complexity: "Moderate",
  },
  {
    id: 12,
    title: "Onboarding Time-to-Productivity Redesign",
    problem:
      "New developers take 2–6 weeks to become productive, navigating scattered docs, delayed access propagation, and unclear tooling paths. A redesigned first-week experience with role-based setup automation, milestone tracking, and human checkpoints could cut ramp-up time significantly.",
    evidence: {
      themes: ["Onboarding Friction", "Documentation & Knowledge Gaps"],
      participantCount: "PM/UXR Priority",
    },
    benefits: "New hires, hiring managers, team leads",
    complexity: "Significant",
    source: "PM/UXR Priority",
  },
  {
    id: 13,
    title: "GPU Priority Queue & Scheduling",
    problem:
      "GPU allocation treats all requests equally regardless of urgency, deadline, or project impact. A priority-based scheduling system with clear escalation paths, project-level quotas, and urgency tiers would ensure critical workloads get resources faster while maintaining fairness across teams.",
    evidence: {
      themes: ["GPU Scarcity"],
      participantCount: "PM/UXR Priority",
    },
    benefits: "Researchers with deadlines, team leads, platform team",
    complexity: "Significant",
    source: "PM/UXR Priority",
  },
  {
    id: 14,
    title: "Code Repository Freshness Dashboard",
    problem:
      "Code repositories go stale with a 90-day update cycle — 3× longer than comparable platforms (e.g., OAI targets 30 days). A dashboard tracking last-commit age per repo, flagging those approaching staleness thresholds, and sending automated nudges could drive teams toward shorter update cycles and healthier codebases. This is a key KPI for engineering health.",
    evidence: {
      themes: ["Tools & Workflow Friction", "Researcher Burden"],
      participantCount: "PM Priority (KPI)",
    },
    benefits: "Team leads, engineering managers, platform team",
    complexity: "Moderate",
    source: "PM/UXR Priority",
  },
  {
    id: 15,
    title: "Unified Developer Experience Dashboard",
    problem:
      "Developers context-switch across 5+ disconnected tools to check builds, GPU queue position, access requests, repo health, and team activity. A single-pane view aggregating key developer metrics with personalized defaults reduces cognitive load and surfaces blockers early.",
    evidence: {
      themes: ["Observability Gaps", "Tools & Workflow Friction"],
      participantCount: "PM/UXR Priority",
    },
    benefits: "All developers, team leads",
    complexity: "Significant",
    source: "PM/UXR Priority",
  },
  {
    id: 16,
    title: "Cross-Platform Data Migration Assistant",
    problem:
      "Teams migrating data from external platforms face manual, error-prone processes with no standard tooling or validation. A guided migration wizard with format detection, validation rules, progress tracking, and rollback support would reduce friction and data loss during platform transitions.",
    evidence: {
      themes: ["Tools & Workflow Friction", "Platform Instability"],
      participantCount: "PM Priority",
    },
    benefits: "Teams onboarding from external platforms, data engineers",
    complexity: "Moderate",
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

export default function DesignIdeasPage() {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());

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

  const isExpanded = (id: number) => expandedCards.has(id);

  // Extract all unique themes
  const allThemes = Array.from(
    new Set(designIdeas.flatMap((idea) => idea.evidence.themes))
  );

  // Filter ideas by selected theme
  const filteredIdeas =
    selectedTheme === null
      ? designIdeas
      : designIdeas.filter((idea) =>
          idea.evidence.themes.includes(selectedTheme)
        );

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
      <div className="mb-8 p-4 bg-orange-50 border border-orange-200 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900">
              16 ideas across {allThemes.length} themes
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
      </div>

      {/* Filter Status */}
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
            className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-orange-300 hover:shadow-sm transition-all"
          >
            {/* Card Header - Always Visible, Clickable */}
            <div
              className="p-6 cursor-pointer flex items-start justify-between"
              onClick={() => toggleCard(idea.id)}
            >
              <h3 className="font-semibold text-base text-gray-900 flex-1 pr-2">
                {idea.title}
              </h3>
              <div className="flex items-center gap-2 flex-shrink-0">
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
          No ideas match the selected theme.
        </p>
      )}
    </div>
  );
}
