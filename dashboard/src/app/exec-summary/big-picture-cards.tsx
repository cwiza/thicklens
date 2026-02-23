"use client";

import { useState } from "react";

interface ThemeItem {
  theme: string;
  count: number;
  severity: "blocker" | "friction" | "paper-cut";
  participants: string[];
  quotes: { text: string; participant: string }[];
}

interface Props {
  blockers: ThemeItem[];
  friction: ThemeItem[];
  paperCuts: ThemeItem[];
  totalInterviews: number;
}

export default function BigPictureCards({
  blockers,
  friction,
  paperCuts,
  totalInterviews,
}: Props) {
  const [panel, setPanel] = useState<"blocker" | "friction" | "paper-cut" | null>(null);

  const items =
    panel === "blocker"
      ? blockers
      : panel === "friction"
      ? friction
      : panel === "paper-cut"
      ? paperCuts
      : [];

  const panelConfig = {
    blocker: {
      label: "Blockers",
      desc: "Affect 60%+ of participants — highest priority",
      bg: "bg-red-50",
      border: "border-red-200",
      badge: "bg-red-100 text-red-700",
      accent: "border-red-400",
    },
    friction: {
      label: "Friction Points",
      desc: "Affect 30–60% of participants — significant but narrower",
      bg: "bg-orange-50",
      border: "border-orange-200",
      badge: "bg-orange-100 text-orange-700",
      accent: "border-orange-400",
    },
    "paper-cut": {
      label: "Paper Cuts",
      desc: "Emerging signals — worth watching as research continues",
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      badge: "bg-yellow-100 text-yellow-700",
      accent: "border-yellow-400",
    },
  };

  const cfg = panel ? panelConfig[panel] : null;

  return (
    <>
      <div className="grid grid-cols-3 gap-6 mb-8">
        <button
          onClick={() => setPanel(panel === "blocker" ? null : "blocker")}
          className={`rounded-xl p-5 text-center transition-all cursor-pointer ${
            panel === "blocker"
              ? "bg-red-50 border-2 border-red-400 shadow-md"
              : "bg-red-50 border border-red-200 hover:border-red-400 hover:shadow-sm"
          }`}
        >
          <div className="text-3xl font-bold text-red-700">
            {blockers.length}
          </div>
          <div className="text-sm text-red-600 font-medium mt-1">Blockers</div>
          <p className="text-xs text-red-500 mt-2">
            Affect 60%+ of participants
          </p>
        </button>
        <button
          onClick={() => setPanel(panel === "friction" ? null : "friction")}
          className={`rounded-xl p-5 text-center transition-all cursor-pointer ${
            panel === "friction"
              ? "bg-orange-50 border-2 border-orange-400 shadow-md"
              : "bg-orange-50 border border-orange-200 hover:border-orange-400 hover:shadow-sm"
          }`}
        >
          <div className="text-3xl font-bold text-orange-700">
            {friction.length}
          </div>
          <div className="text-sm text-orange-600 font-medium mt-1">
            Friction Points
          </div>
          <p className="text-xs text-orange-500 mt-2">
            Affect 30–60% of participants
          </p>
        </button>
        <button
          onClick={() => setPanel(panel === "paper-cut" ? null : "paper-cut")}
          className={`rounded-xl p-5 text-center transition-all cursor-pointer ${
            panel === "paper-cut"
              ? "bg-yellow-50 border-2 border-yellow-400 shadow-md"
              : "bg-yellow-50 border border-yellow-200 hover:border-yellow-400 hover:shadow-sm"
          }`}
        >
          <div className="text-3xl font-bold text-yellow-700">
            {paperCuts.length}
          </div>
          <div className="text-sm text-yellow-600 font-medium mt-1">
            Paper Cuts
          </div>
          <p className="text-xs text-yellow-500 mt-2">
            Emerging signals to watch
          </p>
        </button>
      </div>

      {/* Side panel */}
      {panel && cfg && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setPanel(null)}
          />
          <div className="fixed top-0 right-0 h-full w-[420px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <span
                  className={`px-2.5 py-1 rounded text-xs font-medium ${cfg.badge}`}
                >
                  {cfg.label}
                </span>
                <span className="text-sm text-gray-500">
                  {items.length} theme{items.length !== 1 ? "s" : ""}
                </span>
              </div>
              <button
                onClick={() => setPanel(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="px-6 py-2 border-b border-gray-100">
              <p className="text-sm text-gray-500">{cfg.desc}</p>
            </div>

            <div className="px-6 py-5 space-y-6">
              {items.map((item) => (
                <div
                  key={item.theme}
                  className={`${cfg.bg} border ${cfg.border} rounded-lg p-4`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">
                      {item.theme}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {item.count}/{totalInterviews}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.participants.map((p) => (
                      <span
                        key={p}
                        className="px-2 py-0.5 bg-white/70 text-gray-700 text-xs rounded-full"
                      >
                        👤 {p}
                      </span>
                    ))}
                  </div>

                  {item.quotes.length > 0 && (
                    <div className="space-y-2">
                      {item.quotes.slice(0, 3).map((q, i) => (
                        <div
                          key={i}
                          className={`border-l-2 ${cfg.accent} pl-3 py-1`}
                        >
                          <p className="text-sm text-gray-700 italic">
                            &ldquo;{q.text}&rdquo;
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            — {q.participant}
                          </p>
                        </div>
                      ))}
                      {item.quotes.length > 3 && (
                        <p className="text-xs text-gray-400">
                          +{item.quotes.length - 3} more quotes
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {items.length === 0 && (
                <p className="text-sm text-gray-400 italic text-center py-8">
                  No themes in this category yet.
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
