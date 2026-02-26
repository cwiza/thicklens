"use client";

import { useState } from "react";

interface ThemeData {
  theme: string;
  participants: string[];
  quotes: { text: string; participant: string }[];
  severity: "blocker" | "friction" | "paper-cut";
  count: number;
}

interface PainPointData {
  text: string;
  participant: string;
}

interface HeatmapProps {
  themes: ThemeData[];
  participants: string[];
  participantSourceTypes: Record<string, string>;
  painsByThemeAndParticipant: Record<string, Record<string, PainPointData[]>>;
  inferenceEvidence: Record<string, Record<string, { keyword: string; line: string }[]>>;
  totalInterviews: number;
}

interface SlideoutData {
  theme: string;
  participant: string;
  quotes: { text: string; participant: string }[];
  pains: PainPointData[];
  evidence: { keyword: string; line: string }[];
}

type SortMode = "hottest" | "severity" | "alphabetical";
type FilterMode = "all" | "blockers" | "friction" | "paper-cuts" | "inferred-only" | "direct-only";

const SEVERITY_ORDER: Record<string, number> = { blocker: 0, friction: 1, "paper-cut": 2 };

export default function HeatmapClient({
  themes,
  participants,
  participantSourceTypes,
  painsByThemeAndParticipant,
  inferenceEvidence,
  totalInterviews,
}: HeatmapProps) {
  const [slideout, setSlideout] = useState<SlideoutData | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("hottest");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");

  function handleCellClick(theme: ThemeData, participant: string) {
    if (!theme.participants.includes(participant)) return;

    const quotes = theme.quotes.filter((q) => q.participant === participant);
    const pains = painsByThemeAndParticipant[theme.theme]?.[participant] || [];
    const evidence = inferenceEvidence[theme.theme]?.[participant] || [];

    setSlideout({
      theme: theme.theme,
      participant,
      quotes,
      pains,
      evidence,
    });
  }

  // Helper: does a theme have any inferred-only cells?
  function hasInferredCells(theme: ThemeData) {
    return theme.participants.some(
      (p) => theme.quotes.filter((q) => q.participant === p).length === 0
    );
  }

  // Helper: does a theme have any direct-quote cells?
  function hasDirectCells(theme: ThemeData) {
    return theme.participants.some(
      (p) => theme.quotes.filter((q) => q.participant === p).length > 0
    );
  }

  // Filter
  const filtered = themes.filter((t) => {
    switch (filterMode) {
      case "blockers": return t.severity === "blocker";
      case "friction": return t.severity === "friction";
      case "paper-cuts": return t.severity === "paper-cut";
      case "inferred-only": return hasInferredCells(t);
      case "direct-only": return hasDirectCells(t);
      default: return true;
    }
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    switch (sortMode) {
      case "hottest": return b.quotes.length - a.quotes.length || b.count - a.count;
      case "severity":
        return (SEVERITY_ORDER[a.severity] ?? 9) - (SEVERITY_ORDER[b.severity] ?? 9) || b.count - a.count;
      case "alphabetical": return a.theme.localeCompare(b.theme);
      default: return 0;
    }
  });

  return (
    <>
      {/* Filter bar */}
      <div className="mb-4 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Sort</span>
          {([
            ["hottest", "🔥 Hottest first"],
            ["severity", "⚠️ Severity"],
            ["alphabetical", "A–Z"],
          ] as [SortMode, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSortMode(key)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                sortMode === key
                  ? "bg-orange-100 text-orange-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Filter</span>
          {([
            ["all", "All"],
            ["blockers", "Blockers"],
            ["friction", "Friction"],
            ["paper-cuts", "Paper-cuts"],
            ["inferred-only", "Has inferred"],
            ["direct-only", "Direct evidence"],
          ] as [FilterMode, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilterMode(key)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === key
                  ? "bg-orange-100 text-orange-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {filtered.length !== themes.length && (
          <span className="text-xs text-gray-400">
            Showing {sorted.length} of {themes.length} themes
          </span>
        )}
      </div>

      <div className="mb-4 flex gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-orange-500" />
          <span>2+ direct quotes</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-orange-300" />
          <span>1 direct quote</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-amber-100 border border-dashed border-amber-300" />
          <span>Inferred (no direct quote)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-100" />
          <span>Not mentioned</span>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="text-left px-4 py-3 text-gray-600 min-w-[200px]">
                Theme
              </th>
              {participants.map((p) => (
                <th
                  key={p}
                  className="text-center px-3 py-3 text-gray-600 text-xs"
                >
                  <div className="flex flex-col items-center gap-0.5">
                    <span>{p.split(" ")[0]}</span>
                    {participantSourceTypes[p] === "teams-chat" && (
                      <span className="bg-purple-100 text-purple-700 px-1 rounded text-[9px] font-medium">
                        Teams
                      </span>
                    )}
                  </div>
                </th>
              ))}
              <th className="text-center px-4 py-3 text-gray-600">Frequency</th>
              <th className="text-center px-4 py-3 text-gray-600">Severity</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((theme) => (
              <tr
                key={theme.theme}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-medium text-gray-900">
                  {theme.theme}
                </td>
                {participants.map((p) => {
                  const hasTheme = theme.participants.includes(p);
                  const quoteCount = theme.quotes.filter(
                    (q) => q.participant === p
                  ).length;
                  const painCount =
                    painsByThemeAndParticipant[theme.theme]?.[p]?.length || 0;

                  return (
                    <td key={p} className="text-center px-3 py-3">
                      {hasTheme ? (
                        quoteCount > 0 ? (
                          <button
                            onClick={() => handleCellClick(theme, p)}
                            className={`w-8 h-8 rounded mx-auto flex items-center justify-center text-xs font-medium transition-transform cursor-pointer hover:scale-125 hover:ring-2 hover:ring-orange-400 ${
                              quoteCount > 1
                                ? "bg-orange-500 text-white"
                                : "bg-orange-300 text-orange-900"
                            }`}
                            title={`${quoteCount} quote(s), ${painCount} pain point(s) — click to view`}
                          >
                            {quoteCount}
                          </button>
                        ) : painCount > 0 ? (
                          <button
                            onClick={() => handleCellClick(theme, p)}
                            className="w-8 h-8 rounded mx-auto flex items-center justify-center text-xs font-medium transition-transform cursor-pointer hover:scale-125 hover:ring-2 hover:ring-amber-400 bg-amber-100 text-amber-600 border border-dashed border-amber-300"
                            title={`Inferred — ${painCount} pain point(s), no direct quote — click to view`}
                          >
                            ~
                          </button>
                        ) : (
                          <button
                            onClick={() => handleCellClick(theme, p)}
                            className="w-8 h-8 rounded mx-auto flex items-center justify-center text-xs text-amber-400 bg-amber-50 border border-dashed border-amber-200 cursor-pointer hover:scale-125 hover:ring-2 hover:ring-amber-400 transition-transform"
                            title="Inferred from keyword match — no direct quotes — click to view context"
                          >
                            ~
                          </button>
                        )
                      ) : (
                        <div className="w-8 h-8 rounded mx-auto bg-gray-100" />
                      )}
                    </td>
                  );
                })}
                <td className="text-center px-4 py-3 text-gray-700">
                  {theme.count}/{totalInterviews}
                </td>
                <td className="text-center px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-medium ${
                      theme.severity === "blocker"
                        ? "bg-red-100 text-red-700"
                        : theme.severity === "friction"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {theme.severity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slideout Panel */}
      {slideout && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={() => setSlideout(null)}
          />

          {/* Panel */}
          <div className="fixed right-0 top-0 h-full w-[480px] bg-white shadow-2xl z-50 overflow-y-auto border-l border-gray-200">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-900">{slideout.theme}</h2>
                <p className="text-sm text-gray-500">{slideout.participant}</p>
              </div>
              <button
                onClick={() => setSlideout(null)}
                className="text-gray-400 hover:text-gray-700 text-2xl leading-none px-2"
              >
                ×
              </button>
            </div>

            <div className="px-6 py-5">
              {slideout.quotes.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
                    Quotes ({slideout.quotes.length})
                  </h3>
                  <div className="space-y-3">
                    {slideout.quotes.map((q, i) => (
                      <div
                        key={i}
                        className="border-l-2 border-orange-400 pl-4 py-1"
                      >
                        <p className="text-gray-700 italic">
                          &ldquo;{q.text}&rdquo;
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          — {q.participant}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {slideout.pains.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
                    Pain Points ({slideout.pains.length})
                  </h3>
                  <div className="space-y-2">
                    {slideout.pains.map((p, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span className="text-orange-500 mt-0.5">⚡</span>
                        <span className="text-gray-700">{p.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {slideout.quotes.length === 0 && slideout.pains.length === 0 && (
                <div>
                  <div className="bg-amber-50 border border-dashed border-amber-300 rounded-lg px-4 py-3 mb-4">
                    <p className="text-amber-700 text-sm font-medium mb-1">
                      ⚠ Inferred — no direct quote
                    </p>
                    <p className="text-amber-600 text-xs">
                      This theme was matched via keyword analysis of the interview content, not from a direct verbatim.
                    </p>
                  </div>
                  {slideout.evidence.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
                        Matched Content ({slideout.evidence.length})
                      </h3>
                      <div className="space-y-2">
                        {slideout.evidence.map((ev, i) => (
                          <div key={i} className="border-l-2 border-amber-300 pl-3 py-1">
                            <p className="text-gray-700 text-sm">{ev.line}</p>
                            <p className="text-xs text-amber-500 mt-0.5">
                              matched keyword: <span className="font-mono bg-amber-100 px-1 rounded">{ev.keyword}</span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
