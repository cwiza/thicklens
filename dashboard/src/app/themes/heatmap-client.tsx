"use client";

import { useState } from "react";
import { useMarvinImpactState, MarvinBadge } from "@/components/marvin-toggle";
import { marvinAttributions, getAttributionStats, type MarvinAttributionType } from "@/data/marvin-attributions";

interface ThemeData {
  theme: string;
  keywords: string[];
  participants: string[];
  quotes: { text: string; participant: string }[];
  severity: "blocker" | "friction" | "paper-cut";
  count: number;
}

interface PainPointData {
  text: string;
  participant: string;
}

interface ThemeSignalData {
  quality: 'strong' | 'moderate' | 'none';
  directQuoteParticipants: number;
  isNoisy: boolean;
  noiseReason?: string;
}

interface CommunityTheme {
  name: string;
  volume: "HIGH" | "MEDIUM" | "LOW";
  source: string;
  overlapsWith: string[];
  description: string;
  channelContext: string;
  discussionSummary: string;
  volumeContext: string;
}

interface HeatmapProps {
  directThemes: ThemeData[];
  inferredThemes: ThemeData[];
  themeSignals: Record<string, ThemeSignalData>;
  participants: string[];
  participantSourceTypes: Record<string, string>;
  painsByThemeAndParticipant: Record<string, Record<string, PainPointData[]>>;
  inferenceEvidence: Record<string, Record<string, { keyword: string; line: string }[]>>;
  totalInterviews: number;
  themeDefinitions: Record<string, string>;
  communityThemes: CommunityTheme[];
  themeSeverityOverrides: Record<string, string>;
}

interface SlideoutData {
  theme: string;
  participant: string;
  quotes: { text: string; participant: string }[];
  pains: PainPointData[];
  evidence: { keyword: string; line: string }[];
}

type SortMode = "severity" | "evidence" | "alphabetical";
type FilterMode = "all" | "critical" | "high" | "moderate" | "low" | "inferred-only" | "direct-only";

type EffectiveSeverity = "critical" | "high" | "moderate" | "low";
const SEVERITY_ORDER: Record<string, number> = { critical: 0, high: 1, moderate: 2, low: 3 };

const SEVERITY_COLORS_DIRECT: Record<EffectiveSeverity, string> = {
  critical: "bg-red-600 text-white",
  high: "bg-orange-500 text-white",
  moderate: "bg-amber-400 text-amber-900",
  low: "bg-yellow-200 text-yellow-800",
};

const SEVERITY_COLORS_INFERRED: Record<EffectiveSeverity, string> = {
  critical: "bg-red-100 text-red-600 border border-dashed border-red-300",
  high: "bg-orange-100 text-orange-600 border border-dashed border-orange-300",
  moderate: "bg-amber-100 text-amber-600 border border-dashed border-amber-300",
  low: "bg-yellow-50 text-yellow-600 border border-dashed border-yellow-200",
};

export default function HeatmapClient({
  directThemes,
  inferredThemes,
  themeSignals,
  participants,
  participantSourceTypes,
  painsByThemeAndParticipant,
  inferenceEvidence,
  totalInterviews,
  themeDefinitions,
  communityThemes,
  themeSeverityOverrides,
}: HeatmapProps) {
  const [slideout, setSlideout] = useState<SlideoutData | null>(null);
  const [selectedThemeDef, setSelectedThemeDef] = useState<ThemeData | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("severity");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [inferredExpanded, setInferredExpanded] = useState(false);
  const [communityExpanded, setCommunityExpanded] = useState(false);
  const [expandedCommunityTheme, setExpandedCommunityTheme] = useState<string | null>(null);
  
  // Track Marvin impact visibility
  const { showMarvinImpact, mounted } = useMarvinImpactState();

  // Marvin attribution helpers
  const marvinStats = getAttributionStats();

  function getMarvinThemeType(themeId: string): MarvinAttributionType | null {
    const attrs = marvinAttributions.filter(
      (a) => a.targetType === "theme" && a.targetId === themeId
    );
    if (attrs.length === 0) return null;
    // Priority: new_insight > challenged > enriched > corroborated
    const priority: MarvinAttributionType[] = ["new_insight", "challenged", "enriched", "corroborated"];
    for (const t of priority) {
      if (attrs.some((a) => a.attributionType === t)) return t;
    }
    return attrs[0].attributionType;
  }

  const MARVIN_ROW_STYLES: Record<MarvinAttributionType, string> = {
    corroborated: "border-l-4 border-l-blue-400 bg-blue-50/40",
    enriched: "border-l-4 border-l-purple-400 bg-purple-50/40",
    new_insight: "border-l-4 border-l-green-400 bg-green-50/40",
    challenged: "border-l-4 border-l-orange-400 bg-orange-50/40",
  };

  function getEffectiveSeverity(theme: ThemeData): EffectiveSeverity {
    const override = themeSeverityOverrides[theme.theme] as EffectiveSeverity | undefined;
    if (override) return override;
    switch (theme.severity) {
      case "blocker": return "critical";
      case "friction": return "high";
      case "paper-cut": return "moderate";
      default: return "moderate";
    }
  }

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

  // Filter (main table shows direct themes only; inferred themes are in the accordion below)
  const filtered = directThemes.filter((t) => {
    const sev = getEffectiveSeverity(t);
    switch (filterMode) {
      case "critical": return sev === "critical";
      case "high": return sev === "high";
      case "moderate": return sev === "moderate";
      case "low": return sev === "low";
      case "inferred-only": return hasInferredCells(t);
      case "direct-only": return hasDirectCells(t);
      default: return true;
    }
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    switch (sortMode) {
      case "severity":
        return (SEVERITY_ORDER[getEffectiveSeverity(a)] ?? 9) - (SEVERITY_ORDER[getEffectiveSeverity(b)] ?? 9) || b.count - a.count;
      case "evidence": return b.quotes.length - a.quotes.length || b.count - a.count;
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
            ["severity", "🔴 Severity"],
            ["evidence", "📊 Evidence"],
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
            ["critical", "Critical"],
            ["high", "High"],
            ["moderate", "Moderate"],
            ["low", "Low"],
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
        {filtered.length !== directThemes.length && (
          <span className="text-xs text-gray-400">
            Showing {sorted.length} of {directThemes.length} themes
          </span>
        )}
      </div>

      <div className="mb-4 flex flex-wrap gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-600" />
          <span>Critical</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-orange-500" />
          <span>High</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-amber-400" />
          <span>Moderate</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-200" />
          <span>Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-amber-100 border border-dashed border-amber-300" />
          <span>Inferred (dashed)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-100" />
          <span>Not mentioned</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-indigo-50 border border-indigo-200 text-[9px]">📡</span>
          <span>Community signal</span>
        </div>
      </div>

      {/* Marvin Impact Summary Panel */}
      {mounted && showMarvinImpact && marvinStats.total > 0 && (
        <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 via-purple-50 to-green-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl" role="img" aria-label="AI analyst">🤖</span>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-800 mb-1">Marvin AI Analysis Impact</h3>
              <p className="text-sm text-gray-700">
                Marvin
                {marvinStats.byType.corroborated > 0 && <> corroborated <span className="font-semibold text-blue-700">{marvinStats.byType.corroborated}</span> themes</>}
                {marvinStats.byType.enriched > 0 && <>, enriched <span className="font-semibold text-purple-700">{marvinStats.byType.enriched}</span></>}
                {marvinStats.byType.new_insight > 0 && <>, found <span className="font-semibold text-green-700">{marvinStats.byType.new_insight}</span> new insights</>}
                {marvinStats.byType.challenged > 0 && <>, challenged <span className="font-semibold text-orange-700">{marvinStats.byType.challenged}</span></>}
                . Highlighted rows below show Marvin&apos;s contribution type.
              </p>
              {marvinStats.byType.new_insight > 0 && (
                <div className="mt-2 pt-2 border-t border-green-200">
                  <span className="text-xs font-medium text-green-700 uppercase tracking-wide">New insights from Marvin:</span>
                  <ul className="mt-1 space-y-0.5">
                    {marvinAttributions
                      .filter((a) => a.attributionType === "new_insight")
                      .map((a) => (
                        <li key={a.id} className="text-xs text-gray-600 flex items-start gap-1.5">
                          <span className="text-green-500 mt-0.5 shrink-0">●</span>
                          <span>{a.targetLabel}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              )}
              <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-gray-500">
                <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-blue-400 inline-block" /> Corroborated</span>
                <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-purple-400 inline-block" /> Enriched</span>
                <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-green-400 inline-block" /> New insight</span>
                <span className="flex items-center gap-1"><span className="w-3 h-1 rounded bg-orange-400 inline-block" /> Challenged</span>
              </div>
            </div>
          </div>
        </div>
      )}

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
            {sorted.map((theme) => {
              const marvinType = showMarvinImpact ? getMarvinThemeType(theme.theme) : null;
              return (
              <tr
                key={theme.theme}
                className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                  marvinType ? MARVIN_ROW_STYLES[marvinType] : ""
                }`}
              >
                <td className="px-4 py-3 font-medium text-gray-900">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedThemeDef(selectedThemeDef?.theme === theme.theme ? null : theme)}
                      className="text-left hover:text-orange-600 hover:underline underline-offset-2 cursor-pointer transition-colors"
                      title="Click to see theme definition"
                    >
                      {theme.theme}
                    </button>
                    {mounted && (
                      <MarvinBadge 
                        targetType="theme" 
                        targetId={theme.theme} 
                        showImpact={showMarvinImpact} 
                      />
                    )}
                    {themeSignals[theme.theme]?.quality === 'strong' && (
                      <span className="inline-flex items-center gap-1 shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium bg-green-50 text-green-700 border border-green-200" title={`${themeSignals[theme.theme].directQuoteParticipants} participants with direct quotes`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Strong
                      </span>
                    )}
                    {themeSignals[theme.theme]?.quality === 'moderate' && (
                      <span className="inline-flex items-center gap-1 shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200" title={`${themeSignals[theme.theme].directQuoteParticipants} participant(s) with direct quotes`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        Moderate
                      </span>
                    )}
                    {themeSignals[theme.theme]?.isNoisy && (
                      <span className="text-amber-400 text-xs shrink-0" title={themeSignals[theme.theme]?.noiseReason || 'Weak signal'}>⚠</span>
                    )}
                    {(() => {
                      const overlapping = communityThemes.filter(ct => ct.overlapsWith.includes(theme.theme));
                      if (overlapping.length === 0) return null;
                      return (
                        <span
                          className="inline-flex items-center gap-1 shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-50 text-indigo-600 border border-indigo-200"
                          title={`Community signals: ${overlapping.map(ct => ct.name).join(', ')}`}
                        >
                          📡 {overlapping.length}
                        </span>
                      );
                    })()}
                  </div>
                </td>
                {participants.map((p) => {
                  const hasTheme = theme.participants.includes(p);
                  const quoteCount = theme.quotes.filter(
                    (q) => q.participant === p
                  ).length;
                  const painCount =
                    painsByThemeAndParticipant[theme.theme]?.[p]?.length || 0;
                  const sev = getEffectiveSeverity(theme);

                  return (
                    <td key={p} className="text-center px-3 py-3">
                      {hasTheme ? (
                        quoteCount > 0 ? (
                          <button
                            onClick={() => handleCellClick(theme, p)}
                            className={`w-8 h-8 rounded mx-auto flex items-center justify-center text-xs font-medium transition-transform cursor-pointer hover:scale-125 hover:ring-2 hover:ring-orange-400 ${SEVERITY_COLORS_DIRECT[sev]}`}
                            title={`${sev.toUpperCase()} — ${quoteCount} quote(s), ${painCount} pain point(s) — click to view`}
                          >
                            &nbsp;
                          </button>
                        ) : (
                          <button
                            onClick={() => handleCellClick(theme, p)}
                            className={`w-8 h-8 rounded mx-auto flex items-center justify-center text-xs font-medium transition-transform cursor-pointer hover:scale-125 hover:ring-2 hover:ring-amber-400 ${SEVERITY_COLORS_INFERRED[sev]}`}
                            title={`${sev.toUpperCase()} — inferred${painCount > 0 ? `, ${painCount} pain point(s)` : ''} — click to view`}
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
                  {(() => {
                    const sev = getEffectiveSeverity(theme);
                    return (
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-medium ${
                          sev === "critical"
                            ? "bg-red-100 text-red-700"
                            : sev === "high"
                            ? "bg-orange-100 text-orange-700"
                            : sev === "moderate"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {sev}
                      </span>
                    );
                  })()}
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Inferred Themes Accordion */}
      {inferredThemes.length > 0 && (
        <div className="mt-6 border border-gray-200 rounded-lg bg-gray-50/80">
          <button
            onClick={() => setInferredExpanded(!inferredExpanded)}
            className="w-full px-5 py-3.5 flex items-center justify-between text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            <span className="flex items-center gap-2">
              <span className="text-xs">{inferredExpanded ? '▼' : '▶'}</span>
              <span className="font-medium">Inferred Themes ({inferredThemes.length})</span>
              <span className="text-xs text-gray-400">— keyword-matched only, no direct quotes</span>
            </span>
          </button>
          {inferredExpanded && (
            <div className="px-5 pb-5">
              <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                These themes were identified through keyword matching in interview content but have no direct verbatim quotes
                from any participant. They may represent real patterns worth investigating or may be noise from generic keyword overlap.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {inferredThemes.map((theme) => {
                  const signal = themeSignals[theme.theme];
                  // Collect unique matched keywords across participants for this theme
                  const matchedKeywords = new Set<string>();
                  for (const participant of theme.participants) {
                    const ev = inferenceEvidence[theme.theme]?.[participant] || [];
                    for (const e of ev) matchedKeywords.add(e.keyword);
                  }
                  return (
                    <div key={theme.theme} className="bg-white border border-gray-200 rounded-lg p-4 text-sm">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <button
                          onClick={() => setSelectedThemeDef(selectedThemeDef?.theme === theme.theme ? null : theme)}
                          className="font-medium text-gray-800 text-left hover:text-orange-600 hover:underline underline-offset-2 cursor-pointer transition-colors"
                        >
                          {theme.theme}
                        </button>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {signal?.isNoisy && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-600 border border-amber-200" title={signal.noiseReason || 'Weak signal'}>
                              ⚠ Weak signal
                            </span>
                          )}
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                            (() => {
                              const sev = getEffectiveSeverity(theme);
                              return sev === "critical"
                                ? "bg-red-50 text-red-600"
                                : sev === "high"
                                ? "bg-orange-50 text-orange-600"
                                : sev === "moderate"
                                ? "bg-amber-50 text-amber-600"
                                : "bg-yellow-50 text-yellow-600";
                            })()
                          }`}>
                            {getEffectiveSeverity(theme)}
                          </span>
                          {(() => {
                            const overlapping = communityThemes.filter(ct => ct.overlapsWith.includes(theme.theme));
                            if (overlapping.length === 0) return null;
                            return (
                              <span
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-50 text-indigo-600 border border-indigo-200"
                                title={`Community signals: ${overlapping.map(ct => ct.name).join(', ')}`}
                              >
                                📡 {overlapping.length}
                              </span>
                            );
                          })()}
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">
                        {theme.count}/{totalInterviews} participants matched
                      </div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {theme.participants.map((p) => (
                          <span key={p} className="text-[11px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                            👤 {p.split(' ')[0]}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {(matchedKeywords.size > 0 ? [...matchedKeywords] : theme.keywords).slice(0, 8).map((kw) => (
                          <span key={kw} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 text-[10px] rounded font-mono">
                            {kw}
                          </span>
                        ))}
                        {(matchedKeywords.size > 8 || (!matchedKeywords.size && theme.keywords.length > 8)) && (
                          <span className="text-[10px] text-gray-400">+more</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Community Signal Section */}
      {communityThemes.length > 0 && (
        <div className="mt-6 border border-indigo-200 rounded-lg bg-indigo-50/40">
          <button
            onClick={() => setCommunityExpanded(!communityExpanded)}
            className="w-full px-5 py-3.5 flex items-center justify-between text-sm text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <span className="flex items-center gap-2">
              <span className="text-xs">{communityExpanded ? '▼' : '▶'}</span>
              <span className="font-medium">📡 Community Signal ({communityThemes.length} themes from Teams)</span>
            </span>
          </button>
          {communityExpanded && (
            <div className="px-5 pb-5">
              <p className="text-xs text-indigo-400 mb-4 leading-relaxed">
                These themes were identified from the Acme Platform community Teams channel — a separate signal source from 1:1 interviews.
                Overlap tags show where community themes correlate with interview-based findings.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {communityThemes.map((ct) => {
                  const isExpanded = expandedCommunityTheme === ct.name;
                  return (
                    <div 
                      key={ct.name} 
                      className="bg-white border border-indigo-200 rounded-lg p-4 text-sm cursor-pointer hover:border-indigo-300 hover:shadow-sm transition-all"
                      onClick={() => setExpandedCommunityTheme(isExpanded ? null : ct.name)}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="font-medium text-gray-800">{ct.name}</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium ${
                            ct.volume === "HIGH"
                              ? "bg-red-50 text-red-700 border border-red-200"
                              : ct.volume === "MEDIUM"
                              ? "bg-yellow-50 text-yellow-700 border border-yellow-200"
                              : "bg-green-50 text-green-700 border border-green-200"
                          }`}>
                            {ct.volume === "HIGH" ? "🔴" : ct.volume === "MEDIUM" ? "🟡" : "🟢"} {ct.volume}
                          </span>
                        </div>
                      </div>
                      <div className="text-[11px] text-indigo-400 mb-2 flex items-center gap-1">
                        <span>ℹ️</span>
                        <span>Click for details</span>
                      </div>
                      {!isExpanded && (
                        <>
                          {ct.overlapsWith.length > 0 ? (
                            <div className="flex flex-wrap gap-1">
                              {ct.overlapsWith.map((overlap) => (
                                <span key={overlap} className="px-1.5 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] rounded font-medium">
                                  ↔ {overlap}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-teal-50 text-teal-700 text-[10px] rounded font-medium border border-teal-200">
                              🆕 Community-only signal
                            </span>
                          )}
                        </>
                      )}
                      {isExpanded && (
                        <div className="mt-3 pt-3 border-t border-indigo-100 space-y-3 text-xs text-gray-700">
                          <div>
                            <div className="font-semibold text-indigo-700 mb-1">Description</div>
                            <div className="leading-relaxed">{ct.description}</div>
                          </div>
                          <div>
                            <div className="font-semibold text-indigo-700 mb-1">Source</div>
                            <div className="leading-relaxed">{ct.channelContext}</div>
                          </div>
                          <div>
                            <div className="font-semibold text-indigo-700 mb-1">Discussion Summary</div>
                            <div className="leading-relaxed">{ct.discussionSummary}</div>
                          </div>
                          <div>
                            <div className="font-semibold text-indigo-700 mb-1">Volume Context</div>
                            <div className="leading-relaxed">{ct.volumeContext}</div>
                          </div>
                          {ct.overlapsWith.length > 0 && (
                            <div>
                              <div className="font-semibold text-indigo-700 mb-1">Interview Theme Overlap</div>
                              <div className="flex flex-wrap gap-1">
                                {ct.overlapsWith.map((overlap) => (
                                  <span key={overlap} className="px-1.5 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] rounded font-medium">
                                    ↔ {overlap}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {ct.overlapsWith.length === 0 && (
                            <div>
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-teal-50 text-teal-700 text-[10px] rounded font-medium border border-teal-200">
                                🆕 Community-only signal
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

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

      {/* Theme Definition Panel */}
      {selectedThemeDef && !slideout && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={() => setSelectedThemeDef(null)}
          />
          <div className="fixed right-0 top-0 h-full w-[480px] bg-white shadow-2xl z-50 overflow-y-auto border-l border-gray-200">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-900">{selectedThemeDef.theme}</h2>
                <p className="text-sm text-gray-500">Theme definition</p>
              </div>
              <button
                onClick={() => setSelectedThemeDef(null)}
                className="text-gray-400 hover:text-gray-700 text-2xl leading-none px-2"
              >
                ×
              </button>
            </div>

            <div className="px-6 py-5 space-y-6">
              {/* Summary */}
              <div>
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                  What this theme means
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {themeDefinitions[selectedThemeDef.theme] || (
                    <>This theme was identified across <strong>{selectedThemeDef.count} of {totalInterviews}</strong> sources.
                    It captures patterns where participants described issues related
                    to <strong>{selectedThemeDef.keywords.slice(0, 5).join(", ")}</strong>.</>
                  )}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Identified across <strong>{selectedThemeDef.count} of {totalInterviews}</strong> sources.
                </p>
              </div>

              {/* Severity */}
              <div>
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                  Severity
                </h3>
                <div className="flex items-center gap-2">
                  {(() => {
                    const sev = getEffectiveSeverity(selectedThemeDef);
                    return (
                      <>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          sev === "critical"
                            ? "bg-red-100 text-red-700"
                            : sev === "high"
                            ? "bg-orange-100 text-orange-700"
                            : sev === "moderate"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {sev}
                        </span>
                        <span className="text-sm text-gray-600">
                          {sev === "critical"
                            ? "— Systemic blocker affecting most researchers"
                            : sev === "high"
                            ? "— Significant friction for many researchers"
                            : sev === "moderate"
                            ? "— Notable but narrower impact"
                            : "— Isolated or limited evidence"}
                        </span>
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Keywords */}
              <div>
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                  Keywords used to identify this theme
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedThemeDef.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-mono"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Participants */}
              <div>
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                  Sources ({selectedThemeDef.count})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedThemeDef.participants.map((p) => {
                    const quoteCount = selectedThemeDef.quotes.filter((q) => q.participant === p).length;
                    return (
                      <span
                        key={p}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full flex items-center gap-1.5"
                      >
                        👤 {p.split(" ")[0]}
                        {quoteCount > 0 ? (
                          <span className="bg-orange-200 text-orange-800 text-[10px] px-1.5 rounded-full font-medium">
                            {quoteCount} quote{quoteCount > 1 ? "s" : ""}
                          </span>
                        ) : (
                          <span className="bg-amber-100 text-amber-600 text-[10px] px-1.5 rounded-full font-medium">
                            inferred
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Sample quotes */}
              {selectedThemeDef.quotes.length > 0 && (
                <div>
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                    Sample quotes ({Math.min(selectedThemeDef.quotes.length, 3)})
                  </h3>
                  <div className="space-y-3">
                    {selectedThemeDef.quotes.slice(0, 3).map((q, i) => (
                      <div key={i} className="border-l-2 border-orange-400 pl-4 py-1">
                        <p className="text-gray-700 italic text-sm">
                          &ldquo;{q.text}&rdquo;
                        </p>
                        <p className="text-xs text-gray-500 mt-1">— {q.participant}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* How themes are discovered */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                  How themes are discovered
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Themes are extracted from <code className="bg-gray-200 px-1 rounded text-[11px]">### Theme:</code> headings
                  declared in interview summaries. Similar themes across interviews are merged automatically.
                  Each participant is matched via declared themes or keyword presence in their interview content.
                  Cells with direct quotes show a count; cells matched only by keywords are marked as &ldquo;inferred.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
