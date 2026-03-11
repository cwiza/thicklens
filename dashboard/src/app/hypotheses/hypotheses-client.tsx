"use client";

import { useState } from "react";

export interface Hypothesis {
  id: string;
  title: string;
  statement: string;
  status: "untested" | "supported" | "partially-supported" | "refuted";
  themes: string[];
  jtbds: { job: string; evidence: string; participant: string }[];
  participants: string[];
}

interface HypothesesClientProps {
  hypotheses: Hypothesis[];
  totalInterviews: number;
}

const statusConfig: Record<
  Hypothesis["status"],
  { label: string; bg: string; text: string; icon: string }
> = {
  untested: {
    label: "Untested",
    bg: "bg-gray-100",
    text: "text-gray-600",
    icon: "⚪",
  },
  supported: {
    label: "Supported",
    bg: "bg-green-100",
    text: "text-green-700",
    icon: "🟢",
  },
  "partially-supported": {
    label: "Partially Supported",
    bg: "bg-yellow-100",
    text: "text-yellow-700",
    icon: "🟡",
  },
  refuted: {
    label: "Refuted",
    bg: "bg-red-100",
    text: "text-red-700",
    icon: "🔴",
  },
};

export default function HypothesesClient({
  hypotheses,
  totalInterviews,
}: HypothesesClientProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filtered =
    filterStatus === "all"
      ? hypotheses
      : hypotheses.filter((h) => h.status === filterStatus);

  const statusCounts = hypotheses.reduce<Record<string, number>>((acc, h) => {
    acc[h.status] = (acc[h.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
          <p className="text-2xl font-bold text-gray-900">{hypotheses.length}</p>
          <p className="text-xs text-gray-500">Total Hypotheses</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
          <p className="text-2xl font-bold text-green-600">
            {statusCounts["supported"] || 0}
          </p>
          <p className="text-xs text-gray-500">Supported</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
          <p className="text-2xl font-bold text-yellow-600">
            {statusCounts["partially-supported"] || 0}
          </p>
          <p className="text-xs text-gray-500">Partially Supported</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
          <p className="text-2xl font-bold text-gray-400">
            {statusCounts["untested"] || 0}
          </p>
          <p className="text-xs text-gray-500">Untested</p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["all", "supported", "partially-supported", "untested", "refuted"].map(
          (s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterStatus === s
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {s === "all"
                ? `All (${hypotheses.length})`
                : `${statusConfig[s as Hypothesis["status"]].icon} ${
                    statusConfig[s as Hypothesis["status"]].label
                  } (${statusCounts[s] || 0})`}
            </button>
          )
        )}
      </div>

      {/* Hypothesis cards */}
      <div className="space-y-4">
        {filtered.map((h) => {
          const isExpanded = expandedId === h.id;
          const cfg = statusConfig[h.status];

          return (
            <div
              key={h.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden"
            >
              {/* Header */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : h.id)}
                className="w-full text-left px-6 py-4 flex items-start gap-4 hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg mt-0.5">{cfg.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-gray-900">{h.title}</h3>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${cfg.bg} ${cfg.text}`}
                    >
                      {cfg.label}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{h.statement}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-gray-400">
                      {h.participants.length}/{totalInterviews} participants
                    </span>
                    <span className="text-xs text-gray-400">
                      {h.jtbds.length} supporting job{h.jtbds.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
                <span className="text-gray-400 mt-1 text-sm">
                  {isExpanded ? "▲" : "▼"}
                </span>
              </button>

              {/* Expanded detail */}
              {isExpanded && (
                <div className="border-t border-gray-100 px-6 py-5 bg-gray-50">
                  {/* Themes */}
                  <div className="mb-4">
                    <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Related Themes
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {h.themes.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-1 bg-orange-50 text-orange-700 rounded text-xs font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Supporting JTBDs */}
                  <div className="mb-4">
                    <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Supporting Jobs to Be Done ({h.jtbds.length})
                    </h4>
                    <div className="space-y-3">
                      {h.jtbds.map((j, i) => (
                        <div
                          key={i}
                          className="bg-white rounded-md border border-gray-200 px-4 py-3"
                        >
                          <p className="text-sm text-gray-800 font-medium mb-1">
                            {j.job}
                          </p>
                          <div className="border-l-2 border-orange-300 pl-3 mt-2">
                            <p className="text-xs text-gray-600 italic">
                              {j.evidence}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              — {j.participant}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Participants */}
                  <div>
                    <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Participants
                    </h4>
                    <div className="flex gap-2">
                      {h.participants.map((p) => (
                        <span
                          key={p}
                          className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-500 text-sm">
          No hypotheses match the selected filter.
        </div>
      )}
    </div>
  );
}
