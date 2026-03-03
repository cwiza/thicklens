"use client";

import { useState } from "react";

// --- Data Model ---
interface TimelineEvent {
  time: string;
  action: string;
  tool: string;
  toolCategory: "compute" | "monitoring" | "storage" | "collaboration" | "development";
  contextSwitch: boolean;
  costMinutes: number;
}

interface TimelineScenario {
  participant: string;
  role: string;
  workflowType: string;
  description: string;
  events: TimelineEvent[];
  totalSwitches: number;
  totalCostMinutes: number;
  keyQuote: { text: string; context: string };
}

// --- Scenario Data (extracted from interviews) ---
const scenarios: TimelineScenario[] = [
  {
    participant: "Alex",
    role: "ML Researcher & Platform Support Lead",
    workflowType: "Model Evaluation Cycle",
    description:
      "A typical morning evaluation cycle requires jumping across 5 different tools. Alex spends 60% of their time on infrastructure instead of science — forced to serve \"like 2 roles.\"",
    events: [
      { time: "08:00", action: "Check overnight job status", tool: "MetricsHub", toolCategory: "monitoring", contextSwitch: false, costMinutes: 0 },
      { time: "08:05", action: "Review job execution logs", tool: "ComputeGrid", toolCategory: "compute", contextSwitch: true, costMinutes: 3 },
      { time: "08:12", action: "Check evaluation metrics", tool: "Custom Dashboard", toolCategory: "monitoring", contextSwitch: true, costMinutes: 2 },
      { time: "08:20", action: "Process evaluation results", tool: "Python Scripts", toolCategory: "development", contextSwitch: true, costMinutes: 3 },
      { time: "08:35", action: "Share results with team", tool: "Slack", toolCategory: "collaboration", contextSwitch: true, costMinutes: 2 },
      { time: "08:40", action: "Check next job queue", tool: "MetricsHub", toolCategory: "monitoring", contextSwitch: true, costMinutes: 2 },
      { time: "08:45", action: "Launch new evaluation job", tool: "ComputeGrid", toolCategory: "compute", contextSwitch: true, costMinutes: 3 },
      { time: "08:55", action: "Look up parameter configs", tool: "Wiki", toolCategory: "development", contextSwitch: true, costMinutes: 4 },
      { time: "09:05", action: "Update eval configuration", tool: "Python Scripts", toolCategory: "development", contextSwitch: true, costMinutes: 2 },
      { time: "09:15", action: "Coordinate with science team", tool: "Slack", toolCategory: "collaboration", contextSwitch: true, costMinutes: 2 },
      { time: "09:20", action: "Verify job submitted", tool: "MetricsHub", toolCategory: "monitoring", contextSwitch: true, costMinutes: 2 },
    ],
    totalSwitches: 10,
    totalCostMinutes: 25,
    keyQuote: { text: "Every data scientist here ends up playing two roles — their actual job and part-time infrastructure engineer", context: "on being forced into infrastructure work" },
  },
  {
    participant: "Taylor",
    role: "ML Researcher, Frontier Models",
    workflowType: "Job Failure Troubleshooting",
    description:
      "When a training job fails, Taylor must navigate 3–5 tool switches just to diagnose the problem. 65% of their time goes to observability. When MetricsHub is down, they're \"flying blind.\"",
    events: [
      { time: "09:00", action: "Receive job failure alert", tool: "Slack", toolCategory: "collaboration", contextSwitch: false, costMinutes: 0 },
      { time: "09:02", action: "Check system status — MetricsHub is DOWN", tool: "MetricsHub", toolCategory: "monitoring", contextSwitch: true, costMinutes: 3 },
      { time: "09:05", action: "Search for job logs", tool: "ComputeGrid", toolCategory: "compute", contextSwitch: true, costMinutes: 4 },
      { time: "09:12", action: "Check cluster status", tool: "JobScheduler Portal", toolCategory: "compute", contextSwitch: true, costMinutes: 3 },
      { time: "09:20", action: "Query historical metrics", tool: "DataWarehouse", toolCategory: "storage", contextSwitch: true, costMinutes: 5 },
      { time: "09:30", action: "Try different log path", tool: "ComputeGrid", toolCategory: "compute", contextSwitch: true, costMinutes: 3 },
      { time: "09:38", action: "Manual pod inspection", tool: "kubectl CLI", toolCategory: "compute", contextSwitch: true, costMinutes: 4 },
      { time: "09:45", action: "Ask team for help", tool: "Slack", toolCategory: "collaboration", contextSwitch: true, costMinutes: 2 },
      { time: "09:50", action: "Re-check monitoring — still down", tool: "MetricsHub", toolCategory: "monitoring", contextSwitch: true, costMinutes: 2 },
      { time: "09:55", action: "Try backup monitoring", tool: "Alt Dashboard", toolCategory: "monitoring", contextSwitch: true, costMinutes: 3 },
      { time: "10:05", action: "Found issue — restart job", tool: "JobScheduler Portal", toolCategory: "compute", contextSwitch: true, costMinutes: 3 },
      { time: "10:15", action: "Report resolution to team", tool: "Slack", toolCategory: "collaboration", contextSwitch: true, costMinutes: 2 },
    ],
    totalSwitches: 11,
    totalCostMinutes: 34,
    keyQuote: { text: "When the monitoring systems are down, you're basically flying blind. You have no idea what's happening", context: "on monitoring tool reliability" },
  },
  {
    participant: "Morgan",
    role: "ML Researcher & Team Lead",
    workflowType: "Feature Testing & Workaround",
    description:
      "Morgan's team absorbs the organizational cost of broken features. 70% of their time goes to platform testing instead of research. A single feature delay cost the team 3 months.",
    events: [
      { time: "08:30", action: "Open dev environment", tool: "Dev Box", toolCategory: "development", contextSwitch: false, costMinutes: 0 },
      { time: "08:40", action: "Environment broken — config drift", tool: "Dev Box", toolCategory: "development", contextSwitch: false, costMinutes: 0 },
      { time: "08:55", action: "Debug environment manually", tool: "Terminal", toolCategory: "development", contextSwitch: true, costMinutes: 5 },
      { time: "09:10", action: "Check platform status", tool: "MetricsHub", toolCategory: "monitoring", contextSwitch: true, costMinutes: 2 },
      { time: "09:15", action: "Search for feature docs", tool: "Wiki", toolCategory: "development", contextSwitch: true, costMinutes: 4 },
      { time: "09:25", action: "Try new training config", tool: "Dev Box", toolCategory: "development", contextSwitch: true, costMinutes: 2 },
      { time: "09:35", action: "Feature fails in production scenario", tool: "Dev Box", toolCategory: "development", contextSwitch: false, costMinutes: 0 },
      { time: "09:45", action: "Report bug to platform team", tool: "Teams", toolCategory: "collaboration", contextSwitch: true, costMinutes: 3 },
      { time: "09:55", action: "Check if others hit same issue", tool: "Slack", toolCategory: "collaboration", contextSwitch: true, costMinutes: 2 },
      { time: "10:05", action: "Start building workaround", tool: "Dev Box", toolCategory: "development", contextSwitch: true, costMinutes: 3 },
      { time: "10:20", action: "Search for alternative approach", tool: "Wiki", toolCategory: "development", contextSwitch: true, costMinutes: 4 },
      { time: "10:30", action: "Implement workaround manually", tool: "Dev Box", toolCategory: "development", contextSwitch: true, costMinutes: 2 },
    ],
    totalSwitches: 9,
    totalCostMinutes: 27,
    keyQuote: { text: "At some point we feel like we're the testers of the platform", context: "on being first to hit broken features" },
  },
];

// --- Color mapping ---
const categoryColors: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  compute: { bg: "bg-blue-50", border: "border-blue-300", text: "text-blue-700", dot: "bg-blue-500" },
  monitoring: { bg: "bg-amber-50", border: "border-amber-300", text: "text-amber-700", dot: "bg-amber-500" },
  storage: { bg: "bg-purple-50", border: "border-purple-300", text: "text-purple-700", dot: "bg-purple-500" },
  collaboration: { bg: "bg-green-50", border: "border-green-300", text: "text-green-700", dot: "bg-green-500" },
  development: { bg: "bg-gray-50", border: "border-gray-300", text: "text-gray-700", dot: "bg-gray-500" },
};

const categoryLabels: Record<string, string> = {
  compute: "Compute",
  monitoring: "Monitoring",
  storage: "Storage",
  collaboration: "Collaboration",
  development: "Development",
};

export default function FragmentationTimelineClient() {
  const [activeScenario, setActiveScenario] = useState(0);
  const [hoveredEvent, setHoveredEvent] = useState<number | null>(null);
  const scenario = scenarios[activeScenario];

  const aggregateSwitches = scenarios.reduce((s, sc) => s + sc.totalSwitches, 0);
  const aggregateCost = scenarios.reduce((s, sc) => s + sc.totalCostMinutes, 0);

  return (
    <div>
      {/* Hero stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-red-700">7.1</div>
          <div className="text-sm text-red-600 font-medium mt-1">Tools per person</div>
          <p className="text-xs text-red-500 mt-1">Average across researchers</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-orange-700">22</div>
          <div className="text-sm text-orange-600 font-medium mt-1">Context switches/week</div>
          <p className="text-xs text-orange-500 mt-1">Heaviest users (Alex, Taylor)</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-amber-700">1.5 FTE</div>
          <div className="text-sm text-amber-600 font-medium mt-1">Lost per week</div>
          <p className="text-xs text-amber-500 mt-1">To tool fragmentation overhead</p>
        </div>
      </div>

      {/* The question this answers */}
      <div className="bg-gray-900 text-white rounded-xl p-6 mb-10">
        <p className="text-sm text-gray-400 uppercase tracking-widest mb-2">
          The question for leadership
        </p>
        <h2 className="text-xl font-bold mb-3">
          What does a single morning look like for your researchers?
        </h2>
        <p className="text-gray-300 text-sm leading-relaxed">
          Below are 3 real workflow scenarios reconstructed from interviews.
          Each colored block is a tool. Each ⚡ is a context switch that costs
          time — not because the tools are slow, but because no two tools share
          context. Across {scenarios.length} scenarios: <strong>{aggregateSwitches} context switches</strong> costing{" "}
          <strong>{aggregateCost} minutes</strong> of overhead.
        </p>
      </div>

      {/* Scenario selector */}
      <div className="flex gap-2 mb-6">
        {scenarios.map((sc, i) => (
          <button
            key={sc.participant}
            onClick={() => { setActiveScenario(i); setHoveredEvent(null); }}
            className={`flex-1 px-4 py-3 rounded-lg text-left transition-all ${
              activeScenario === i
                ? "bg-orange-500 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <div className="font-semibold text-sm">{sc.participant}</div>
            <div className={`text-xs mt-0.5 ${activeScenario === i ? "text-orange-100" : "text-gray-500"}`}>
              {sc.workflowType}
            </div>
          </button>
        ))}
      </div>

      {/* Scenario header */}
      <div className="mb-6">
        <div className="flex items-baseline gap-3 mb-2">
          <h3 className="text-lg font-bold text-gray-900">
            {scenario.participant}&apos;s {scenario.workflowType}
          </h3>
          <span className="text-sm text-gray-500">{scenario.role}</span>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed">{scenario.description}</p>
      </div>

      {/* Mini stats for this scenario */}
      <div className="flex gap-4 mb-6">
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          <span className="text-red-600 font-bold text-lg">{scenario.totalSwitches}</span>
          <span className="text-red-600 text-xs">context switches</span>
        </div>
        <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-lg px-3 py-2">
          <span className="text-orange-600 font-bold text-lg">{scenario.totalCostMinutes}m</span>
          <span className="text-orange-600 text-xs">overhead lost</span>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
          <span className="text-gray-700 font-bold text-lg">{scenario.events.length}</span>
          <span className="text-gray-600 text-xs">actions in ~2 hours</span>
        </div>
      </div>

      {/* Timeline visualization */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        {/* Tool category lane headers */}
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex gap-3 flex-wrap">
          {Object.entries(categoryLabels).map(([key, label]) => {
            const colors = categoryColors[key];
            const count = scenario.events.filter((e) => e.toolCategory === key).length;
            if (count === 0) return null;
            return (
              <div key={key} className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${colors.dot}`} />
                <span className="text-xs text-gray-600">{label} ({count})</span>
              </div>
            );
          })}
        </div>

        {/* Events */}
        <div className="divide-y divide-gray-100">
          {scenario.events.map((event, i) => {
            const colors = categoryColors[event.toolCategory];
            const isHovered = hoveredEvent === i;
            return (
              <div
                key={i}
                className={`flex items-stretch transition-colors ${isHovered ? "bg-orange-50" : ""}`}
                onMouseEnter={() => setHoveredEvent(i)}
                onMouseLeave={() => setHoveredEvent(null)}
              >
                {/* Time */}
                <div className="w-16 flex-shrink-0 px-3 py-3 flex items-center">
                  <span className="text-xs font-mono text-gray-500">{event.time}</span>
                </div>

                {/* Context switch indicator */}
                <div className="w-8 flex-shrink-0 flex items-center justify-center">
                  {event.contextSwitch ? (
                    <span className="text-orange-500 text-sm" title={`+${event.costMinutes}min overhead`}>⚡</span>
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  )}
                </div>

                {/* Tool chip + action */}
                <div className="flex-1 px-3 py-3 flex items-center gap-3 min-w-0">
                  <span
                    className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap border ${colors.bg} ${colors.border} ${colors.text}`}
                  >
                    {event.tool}
                  </span>
                  <span className="text-sm text-gray-700 truncate">{event.action}</span>
                </div>

                {/* Cost */}
                <div className="w-20 flex-shrink-0 px-3 py-3 flex items-center justify-end">
                  {event.costMinutes > 0 && (
                    <span className="text-xs text-orange-600 font-medium">+{event.costMinutes}m</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Scenario totals bar */}
        <div className="bg-gray-900 text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold">Total overhead:</span>
            <span className="text-orange-400 font-bold">{scenario.totalCostMinutes} minutes lost</span>
            <span className="text-gray-400">across</span>
            <span className="text-orange-400 font-bold">{scenario.totalSwitches} context switches</span>
          </div>
          <span className="text-xs text-gray-400">
            In a ~{(() => {
              const last = scenario.events[scenario.events.length - 1].time.split(":");
              const first = scenario.events[0].time.split(":");
              return Math.round(
                (parseInt(last[0]) * 60 + parseInt(last[1])) -
                (parseInt(first[0]) * 60 + parseInt(first[1]))
              );
            })()} min window
          </span>
        </div>
      </div>

      {/* Key quote */}
      <div className="bg-gray-50 border-l-4 border-orange-400 rounded-r-lg px-6 py-4 mb-10">
        <p className="text-gray-800 italic text-lg leading-relaxed">
          &ldquo;{scenario.keyQuote.text}&rdquo;
        </p>
        <p className="text-sm text-gray-500 mt-2">
          — {scenario.participant}, {scenario.keyQuote.context}
        </p>
      </div>

      {/* What this means section */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">What This Means for Dev LT</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h4 className="font-semibold text-red-800 text-sm mb-2">The Cost Is Invisible</h4>
            <p className="text-sm text-red-700">
              No single tool switch feels expensive. But 10+ switches per workflow, multiplied across
              researchers, compounds to <strong>1.5 FTE/week</strong> of lost productivity. This doesn&apos;t
              show up in any dashboard — until now.
            </p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 text-sm mb-2">The Fix Is Unification</h4>
            <p className="text-sm text-blue-700">
              Researchers don&apos;t need better individual tools. They need <strong>shared context</strong> across
              tools. A unified observability surface that carries state from monitoring → logs →
              diagnostics → action would eliminate 60%+ of these switches.
            </p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h4 className="font-semibold text-amber-800 text-sm mb-2">Worst When Things Break</h4>
            <p className="text-sm text-amber-700">
              Taylor&apos;s troubleshooting flow shows the highest cost: <strong>34 minutes</strong> of overhead
              in a single debugging session. When MetricsHub is down, there&apos;s no fallback — researchers
              are truly flying blind.
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 text-sm mb-2">The Talent Signal</h4>
            <p className="text-sm text-green-700">
              Researchers who&apos;ve used competitor tooling compare unfavorably. The fragmentation isn&apos;t just
              a productivity cost — it&apos;s a <strong>retention risk</strong> for the talent that matters most.
            </p>
          </div>
        </div>
      </div>

      {/* Additional context: other participants */}
      <div className="border border-gray-200 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Other Fragmentation Signals</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-4">
            <span className="font-semibold text-gray-900 text-sm w-20 flex-shrink-0">Casey</span>
            <p className="text-sm text-gray-600">
              Uses local code + sync tools as workarounds for platform limitations.
              Midnight GPU allocations are lost before wake-up — forcing timezone-dependent work patterns.
            </p>
          </div>
          <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-4">
            <span className="font-semibold text-gray-900 text-sm w-20 flex-shrink-0">Riley</span>
            <p className="text-sm text-gray-600">
              VPN reauthentication every 2 days causes cluster access loss.
              Team runs <strong>dummy matrix multiplication</strong> jobs to keep GPUs from being reclaimed — pure waste.
            </p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-4 italic">
          Source: {scenarios.length} detailed workflows + 2 additional participant signals from interview corpus
        </p>
      </div>
    </div>
  );
}
