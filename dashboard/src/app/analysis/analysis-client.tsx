"use client";

import { useState } from "react";

// --- Types ---
interface ThemeQuote {
  text: string;
  participant: string;
}

interface EvidenceItem {
  theme: string;
  quotes: ThemeQuote[];
  painPoints: { text: string; participant: string }[];
}

export interface Hypothesis {
  id: string;
  title: string;
  statement: string;
  status: "untested" | "supported" | "partially-supported" | "refuted";
  themes: string[];
  jtbds: { job: string; evidence: string; participant: string }[];
  participants: string[];
}

interface Opportunity {
  title: string;
  theme: string;
  evidence: number;
  severity: "blocker" | "friction" | "paper-cut";
  participants: string[];
  quotes: ThemeQuote[];
  painPoints: { text: string; participant: string }[];
  category: "quick-win" | "high-impact" | "long-term";
}

interface OpportunitySection {
  label: string;
  desc: string;
  items: Opportunity[];
}

interface Insight {
  title: string;
  impact: string;
  recommendation: string;
  citations: { quote: string; participant: string; file: string }[];
  relatedPains: { text: string; participant: string }[];
  severity: "blocker" | "friction" | "paper-cut";
}

interface Props {
  evidence: EvidenceItem[];
  hypotheses: Hypothesis[];
  opportunitySections: OpportunitySection[];
  insights: Insight[];
  totalInterviews: number;
  sourceTypeMap: Record<string, string>;
}

type Tab = "evidence" | "hypotheses" | "opportunities" | "insights";

const tabs: { key: Tab; label: string; icon: string }[] = [
  { key: "evidence", label: "Evidence", icon: "💬" },
  { key: "hypotheses", label: "Hypotheses", icon: "🧪" },
  { key: "opportunities", label: "Opportunities", icon: "🎯" },
  { key: "insights", label: "UX Insights", icon: "💡" },
];

// --- Status config for hypotheses ---
const statusConfig: Record<
  Hypothesis["status"],
  { label: string; bg: string; text: string; icon: string }
> = {
  untested: { label: "Untested", bg: "bg-gray-100", text: "text-gray-600", icon: "⚪" },
  supported: { label: "Supported", bg: "bg-green-100", text: "text-green-700", icon: "🟢" },
  "partially-supported": { label: "Partially Supported", bg: "bg-yellow-100", text: "text-yellow-700", icon: "🟡" },
  refuted: { label: "Refuted", bg: "bg-red-100", text: "text-red-700", icon: "🔴" },
};

export default function AnalysisClient({
  evidence,
  hypotheses,
  opportunitySections,
  insights,
  totalInterviews,
  sourceTypeMap,
}: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("evidence");
  const [expandedHypothesis, setExpandedHypothesis] = useState<string | null>(null);
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-1 mb-8 bg-gray-100 rounded-lg p-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all ${
              activeTab === tab.key
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Evidence Tab */}
      {activeTab === "evidence" && (
        <div>
          <p className="text-gray-600 mb-6 text-sm">
            Click into any theme to see supporting quotes and pain points from interviews.
          </p>
          <div className="space-y-4">
            {evidence
              .filter((e) => e.quotes.length > 0 || e.painPoints.length > 0)
              .map((ev) => (
                <details
                  key={ev.theme}
                  className="bg-white border border-gray-200 rounded-lg group"
                >
                  <summary className="px-5 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-gray-900">{ev.theme}</span>
                      <span className="text-xs text-gray-500">
                        {ev.quotes.length} quotes · {ev.painPoints.length} pain points
                      </span>
                    </div>
                    <span className="text-gray-400 group-open:rotate-90 transition-transform">▶</span>
                  </summary>
                  <div className="px-5 pb-5 border-t border-gray-200 pt-4">
                    {ev.quotes.length > 0 && (
                      <div className="mb-4">
                        <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">
                          Verbatim Quotes
                        </h3>
                        <div className="space-y-3">
                          {ev.quotes.map((q, i) => (
                            <div key={i} className="border-l-2 border-orange-400 pl-4">
                              <p className="text-gray-700 italic">&ldquo;{q.text}&rdquo;</p>
                              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
                                — {q.participant}
                                {sourceTypeMap[q.participant] === "teams-chat" && (
                                  <span className="bg-purple-100 text-purple-700 px-1 py-0.5 rounded text-[9px] font-medium">
                                    Teams
                                  </span>
                                )}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {ev.painPoints.length > 0 && (
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">
                          Pain Points
                        </h3>
                        <div className="space-y-2">
                          {ev.painPoints.map((p, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm">
                              <span className="text-orange-500 mt-0.5">⚡</span>
                              <div>
                                <span className="text-gray-700">{p.text}</span>
                                <span className="text-gray-500 ml-2 text-xs inline-flex items-center gap-1">
                                  — {p.participant}
                                  {sourceTypeMap[p.participant] === "teams-chat" && (
                                    <span className="bg-purple-100 text-purple-700 px-1 py-0.5 rounded text-[9px] font-medium">
                                      Teams
                                    </span>
                                  )}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </details>
              ))}
          </div>
        </div>
      )}

      {/* Hypotheses Tab */}
      {activeTab === "hypotheses" && (
        <div>
          <p className="text-gray-600 mb-6 text-sm">
            Research-driven hypotheses synthesized from Jobs to Be Done and recurring themes.
            Click any hypothesis to see supporting evidence.
          </p>
          {/* Summary stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
              <p className="text-2xl font-bold text-gray-900">{hypotheses.length}</p>
              <p className="text-xs text-gray-500">Total</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
              <p className="text-2xl font-bold text-green-600">
                {hypotheses.filter((h) => h.status === "supported").length}
              </p>
              <p className="text-xs text-gray-500">Supported</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
              <p className="text-2xl font-bold text-yellow-600">
                {hypotheses.filter((h) => h.status === "partially-supported").length}
              </p>
              <p className="text-xs text-gray-500">Partial</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
              <p className="text-2xl font-bold text-gray-400">
                {hypotheses.filter((h) => h.status === "untested").length}
              </p>
              <p className="text-xs text-gray-500">Untested</p>
            </div>
          </div>
          <div className="space-y-4">
            {hypotheses.map((h) => {
              const isExpanded = expandedHypothesis === h.id;
              const cfg = statusConfig[h.status];
              return (
                <div key={h.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setExpandedHypothesis(isExpanded ? null : h.id)}
                    className="w-full text-left px-6 py-4 flex items-start gap-4 hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-lg mt-0.5">{cfg.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-gray-900">{h.title}</h3>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${cfg.bg} ${cfg.text}`}>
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
                    <span className="text-gray-400 mt-1 text-sm">{isExpanded ? "▲" : "▼"}</span>
                  </button>
                  {isExpanded && (
                    <div className="border-t border-gray-100 px-6 py-5 bg-gray-50">
                      <div className="mb-4">
                        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          Related Themes
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {h.themes.map((t) => (
                            <span key={t} className="px-2 py-1 bg-orange-50 text-orange-700 rounded text-xs font-medium">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mb-4">
                        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          Supporting Jobs to Be Done ({h.jtbds.length})
                        </h4>
                        <div className="space-y-3">
                          {h.jtbds.map((j, i) => (
                            <div key={i} className="bg-white rounded-md border border-gray-200 px-4 py-3">
                              <p className="text-sm text-gray-800 font-medium mb-1">{j.job}</p>
                              <div className="border-l-2 border-orange-300 pl-3 mt-2">
                                <p className="text-xs text-gray-600 italic">{j.evidence}</p>
                                <p className="text-xs text-gray-400 mt-1">— {j.participant}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          Participants
                        </h4>
                        <div className="flex gap-2">
                          {h.participants.map((p) => (
                            <span key={p} className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs">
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
        </div>
      )}

      {/* Opportunities Tab */}
      {activeTab === "opportunities" && (
        <div>
          <p className="text-gray-600 mb-6 text-sm">
            Opportunities ranked by evidence strength. Click any card for full context.
          </p>
          <div className="space-y-10">
            {opportunitySections.map((section) => (
              <div key={section.label}>
                <div className="mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">{section.label}</h2>
                  <p className="text-sm text-gray-500">{section.desc}</p>
                </div>
                {section.items.length === 0 ? (
                  <p className="text-gray-400 text-sm italic">No opportunities in this category yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {section.items.map((opp) => (
                      <button
                        key={opp.title}
                        onClick={() => setSelectedOpp(selectedOpp?.title === opp.title ? null : opp)}
                        className={`bg-white border rounded-lg p-5 text-left transition-all cursor-pointer ${
                          selectedOpp?.title === opp.title
                            ? "border-orange-400 shadow-md"
                            : "border-gray-200 hover:border-orange-300 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="font-semibold text-sm text-gray-900">{opp.title}</h3>
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-medium ${
                              opp.severity === "blocker"
                                ? "bg-red-100 text-red-700"
                                : opp.severity === "friction"
                                ? "bg-orange-100 text-orange-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {opp.severity}
                          </span>
                        </div>
                        <div className="text-xs text-gray-600 mb-3">
                          {opp.evidence} of {totalInterviews} participants · {opp.participants.join(", ")}
                        </div>
                        {opp.quotes.length > 0 && (
                          <div className="border-l-2 border-orange-400 pl-3 mb-3">
                            <p className="text-sm text-gray-600 italic line-clamp-2">
                              &ldquo;{opp.quotes[0].text}&rdquo;
                            </p>
                            <p className="text-xs text-gray-500 mt-1">— {opp.quotes[0].participant}</p>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                opp.severity === "blocker"
                                  ? "bg-red-500"
                                  : opp.severity === "friction"
                                  ? "bg-orange-500"
                                  : "bg-yellow-500"
                              }`}
                              style={{ width: `${(opp.evidence / totalInterviews) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500">
                            {Math.round((opp.evidence / totalInterviews) * 100)}%
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Opportunity side panel */}
          {selectedOpp && (
            <>
              <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setSelectedOpp(null)} />
              <div className="fixed top-0 right-0 h-full w-[420px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto">
                <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between z-10">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`px-2.5 py-1 rounded text-xs font-medium flex-shrink-0 ${
                        selectedOpp.severity === "blocker"
                          ? "bg-red-100 text-red-700"
                          : selectedOpp.severity === "friction"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {selectedOpp.severity}
                    </span>
                    <h3 className="font-semibold text-gray-900 text-lg truncate">{selectedOpp.title}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedOpp(null)}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
                  >
                    ✕
                  </button>
                </div>
                <div className="px-6 py-5 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-medium ${
                          selectedOpp.category === "quick-win"
                            ? "bg-green-100 text-green-700"
                            : selectedOpp.category === "high-impact"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {selectedOpp.category === "quick-win" ? "🟢 Quick Win" : selectedOpp.category === "high-impact" ? "🔵 High-Impact" : "🟣 Long-Term"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            selectedOpp.severity === "blocker" ? "bg-red-500" : selectedOpp.severity === "friction" ? "bg-orange-500" : "bg-yellow-500"
                          }`}
                          style={{ width: `${(selectedOpp.evidence / totalInterviews) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 font-medium">
                        {selectedOpp.evidence}/{totalInterviews}
                      </span>
                    </div>
                  </div>
                  {selectedOpp.quotes.length > 0 && (
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                        Quotes ({selectedOpp.quotes.length})
                      </h4>
                      <div className="space-y-3">
                        {selectedOpp.quotes.map((q, i) => (
                          <div key={i} className="border-l-2 border-orange-400 pl-4 py-1">
                            <p className="text-sm text-gray-700 italic">&ldquo;{q.text}&rdquo;</p>
                            <p className="text-xs text-gray-500 mt-1">— {q.participant}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedOpp.painPoints.length > 0 && (
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                        Pain Points ({selectedOpp.painPoints.length})
                      </h4>
                      <div className="space-y-2">
                        {selectedOpp.painPoints.map((p, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm">
                            <span className="text-orange-500 mt-0.5 text-xs">⚡</span>
                            <span className="text-gray-700">
                              {p.text}
                              <span className="text-gray-400 text-xs ml-1">— {p.participant}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* UX Insights Tab */}
      {activeTab === "insights" && (
        <div>
          <p className="text-gray-600 mb-6 text-sm">
            UX impacts, design suggestions, and supporting evidence from {totalInterviews} interviews.
          </p>
          <div className="space-y-6">
            {insights.map((insight, idx) => (
              <div key={insight.title} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-gray-400">{String(idx + 1).padStart(2, "0")}</span>
                    <h2 className="text-lg font-semibold text-gray-900">{insight.title}</h2>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      insight.severity === "blocker"
                        ? "bg-red-100 text-red-700"
                        : insight.severity === "friction"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {insight.severity}
                  </span>
                </div>
                <div className="px-6 py-4 border-b border-gray-100">
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Impact</h3>
                  <p className="text-gray-700 leading-relaxed">{insight.impact}</p>
                </div>
                <div className="px-6 py-4 border-b border-gray-100 bg-blue-50/50">
                  <h3 className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-2">Recommendation</h3>
                  <p className="text-gray-700 leading-relaxed">{insight.recommendation}</p>
                </div>
                <div className="px-6 py-4">
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                    Supporting Evidence ({insight.citations.length} quotes, {insight.relatedPains.length} pain points)
                  </h3>
                  {insight.citations.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {insight.citations.map((c, i) => (
                        <div key={i} className="border-l-2 border-orange-400 pl-4 py-1">
                          <p className="text-sm text-gray-700 italic">&ldquo;{c.quote}&rdquo;</p>
                          <p className="text-xs text-gray-500 mt-1">
                            — {c.participant} <span className="text-gray-400">({c.file})</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {insight.relatedPains.length > 0 && (
                    <details className="group">
                      <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
                        View {insight.relatedPains.length} related pain points ▶
                      </summary>
                      <div className="mt-2 space-y-1 pl-2">
                        {insight.relatedPains.map((p, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm">
                            <span className="text-orange-500 mt-0.5 text-xs">⚡</span>
                            <span className="text-gray-600">
                              {p.text} <span className="text-gray-400 text-xs">— {p.participant}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
