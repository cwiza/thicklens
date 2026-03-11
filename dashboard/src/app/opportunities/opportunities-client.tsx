"use client";

import { useState } from "react";

interface Opportunity {
  title: string;
  theme: string;
  evidence: number;
  severity: "blocker" | "friction" | "paper-cut";
  participants: string[];
  quotes: { text: string; participant: string }[];
  painPoints: { text: string; participant: string }[];
  category: "quick-win" | "high-impact" | "long-term";
}

interface Section {
  label: string;
  desc: string;
  items: Opportunity[];
}

interface Props {
  sections: Section[];
  totalInterviews: number;
}

export default function OpportunitiesClient({
  sections,
  totalInterviews,
}: Props) {
  const [selected, setSelected] = useState<Opportunity | null>(null);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">
        UX Opportunity Board
      </h1>
      <p className="text-gray-600 mb-8">
        Opportunities ranked by evidence strength. Click any card for full
        context.
      </p>

      <div className="space-y-10">
        {sections.map((section) => (
          <div key={section.label}>
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {section.label}
              </h2>
              <p className="text-sm text-gray-500">{section.desc}</p>
            </div>

            {section.items.length === 0 ? (
              <p className="text-gray-400 text-sm italic">
                No opportunities in this category yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {section.items.map((opp) => (
                  <button
                    key={opp.title}
                    onClick={() =>
                      setSelected(
                        selected?.title === opp.title ? null : opp
                      )
                    }
                    className={`bg-white border rounded-lg p-5 text-left transition-all cursor-pointer ${
                      selected?.title === opp.title
                        ? "border-orange-400 shadow-md"
                        : "border-gray-200 hover:border-orange-300 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-sm text-gray-900">
                        {opp.title}
                      </h3>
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
                      {opp.evidence} of {totalInterviews} participants ·{" "}
                      {opp.participants.join(", ")}
                    </div>

                    {opp.quotes.length > 0 && (
                      <div className="border-l-2 border-orange-400 pl-3 mb-3">
                        <p className="text-sm text-gray-600 italic line-clamp-2">
                          &ldquo;{opp.quotes[0].text}&rdquo;
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          — {opp.quotes[0].participant}
                        </p>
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
                          style={{
                            width: `${(opp.evidence / totalInterviews) * 100}%`,
                          }}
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

      <div className="mt-10 p-4 bg-orange-50 border border-orange-200 rounded-lg">
        <p className="text-sm text-gray-700">
          💡 <strong>Tip:</strong> Add more interviews to{" "}
          <code className="bg-orange-100 text-orange-700 px-1 rounded">
            interviews/
          </code>{" "}
          and refresh. Opportunities will re-rank automatically as evidence
          strength changes.
        </p>
      </div>

      {/* Side panel */}
      {selected && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setSelected(null)}
          />
          <div className="fixed top-0 right-0 h-full w-[420px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between z-10">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`px-2.5 py-1 rounded text-xs font-medium flex-shrink-0 ${
                    selected.severity === "blocker"
                      ? "bg-red-100 text-red-700"
                      : selected.severity === "friction"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {selected.severity}
                </span>
                <h3 className="font-semibold text-gray-900 text-lg truncate">
                  {selected.title}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="px-6 py-5 space-y-6">
              {/* Category + Evidence bar */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-medium ${
                      selected.category === "quick-win"
                        ? "bg-green-100 text-green-700"
                        : selected.category === "high-impact"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {selected.category === "quick-win"
                      ? "🟢 Quick Win"
                      : selected.category === "high-impact"
                      ? "🔵 High-Impact"
                      : "🟣 Long-Term"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        selected.severity === "blocker"
                          ? "bg-red-500"
                          : selected.severity === "friction"
                          ? "bg-orange-500"
                          : "bg-yellow-500"
                      }`}
                      style={{
                        width: `${(selected.evidence / totalInterviews) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 font-medium">
                    {selected.evidence}/{totalInterviews}
                  </span>
                </div>
              </div>

              {/* Participants */}
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                  Participants
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.participants.map((p) => (
                    <span
                      key={p}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      👤 {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* All Quotes */}
              {selected.quotes.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                    Quotes ({selected.quotes.length})
                  </h4>
                  <div className="space-y-3">
                    {selected.quotes.map((q, i) => (
                      <div
                        key={i}
                        className="border-l-2 border-orange-400 pl-4 py-1"
                      >
                        <p className="text-sm text-gray-700 italic">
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

              {/* Pain Points */}
              {selected.painPoints.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                    Pain Points ({selected.painPoints.length})
                  </h4>
                  <div className="space-y-2">
                    {selected.painPoints.map((p, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span className="text-orange-500 mt-0.5 text-xs">
                          ⚡
                        </span>
                        <span className="text-gray-700">
                          {p.text}
                          <span className="text-gray-400 text-xs ml-1">
                            — {p.participant}
                          </span>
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
  );
}
