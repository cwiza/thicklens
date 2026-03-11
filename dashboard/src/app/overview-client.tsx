"use client";

import { useState } from "react";
import Link from "next/link";

interface ThemeData {
  theme: string;
  participants: string[];
  quotes: { text: string; participant: string }[];
  severity: "blocker" | "friction" | "paper-cut";
  count: number;
}

interface InterviewData {
  filename: string;
  participant: string;
  date: string;
  painPoints: string[];
  quotes: string[];
  sourceType: "interview" | "teams-chat";
  study: string;
}

interface OverviewClientProps {
  interviews: InterviewData[];
  themes: ThemeData[];
  topThemes: ThemeData[];
  totalPains: number;
  totalQuotes: number;
  themePainPoints: Record<string, { text: string; participant: string }[]>;
  studies: string[];
}

export default function OverviewClient({
  interviews,
  themes,
  topThemes,
  totalPains,
  totalQuotes,
  themePainPoints,
  studies,
}: OverviewClientProps) {
  const [selectedTheme, setSelectedTheme] = useState<ThemeData | null>(null);
  const [selectedStudy, setSelectedStudy] = useState<string>("all");

  const showStudyFilter = studies.length > 1;

  // Filter interviews by selected study
  const filteredInterviews =
    selectedStudy === "all"
      ? interviews
      : interviews.filter((i) => i.study === selectedStudy);
  const filteredParticipants = new Set(filteredInterviews.map((i) => i.participant));

  // Filter themes to only include participants in the selected study
  const filteredThemes =
    selectedStudy === "all"
      ? topThemes
      : topThemes
          .map((t) => ({
            ...t,
            participants: t.participants.filter((p) => filteredParticipants.has(p)),
            quotes: t.quotes.filter((q) => filteredParticipants.has(q.participant)),
            count: t.participants.filter((p) => filteredParticipants.has(p)).length,
          }))
          .filter((t) => t.count > 0);

  const filteredTotalPains = filteredInterviews.reduce((s, i) => s + i.painPoints.length, 0);
  const filteredTotalQuotes = filteredInterviews.reduce((s, i) => s + i.quotes.length, 0);
  const filteredThemeCount =
    selectedStudy === "all"
      ? themes.length
      : themes.filter((t) => t.participants.some((p) => filteredParticipants.has(p))).length;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">
        Research Overview
      </h1>
      <p className="text-gray-600 mb-8">
        Your interview corpus at a glance. Add .md files to interviews/ and
        refresh.
      </p>

      {/* Study Filter */}
      {showStudyFilter && (
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setSelectedStudy("all")}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              selectedStudy === "all"
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            All Studies
          </button>
          {studies.map((study) => (
            <button
              key={study}
              onClick={() => setSelectedStudy(study)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedStudy === study
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {study === "default" ? "Top-level" : study}
            </button>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Sources", value: filteredInterviews.length, icon: "📝", href: "/interviews" },
          { label: "Pain Points", value: filteredTotalPains, icon: "⚡", href: "/evidence" },
          { label: "Quotes", value: filteredTotalQuotes, icon: "💬", href: "/evidence" },
          { label: "Themes", value: filteredThemeCount, icon: "🔥", href: "/themes" },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-gray-50 border border-gray-200 rounded-lg p-5 hover:border-orange-300 hover:shadow-md transition-all"
          >
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
            {stat.label === "Sources" && (
              <div className="flex gap-2 mt-1.5">
                <span className="text-[10px] text-orange-600">
                  🎙 {filteredInterviews.filter((i) => i.sourceType === "interview").length} interviews
                </span>
                <span className="text-[10px] text-purple-600">
                  💬 {filteredInterviews.filter((i) => i.sourceType === "teams-chat").length} Teams
                </span>
              </div>
            )}
          </Link>
        ))}
      </div>

      {/* Source List */}
      <div className="mb-10">
        <h2 className="text-lg font-semibold mb-4 text-gray-900">Sources</h2>
        <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-gray-600">
                <th className="text-left px-4 py-3">Participant</th>
                <th className="text-left px-4 py-3">Type</th>
                {showStudyFilter && <th className="text-left px-4 py-3">Study</th>}
                <th className="text-left px-4 py-3">Date</th>
                <th className="text-left px-4 py-3">Pain Points</th>
                <th className="text-left px-4 py-3">Quotes</th>
                <th className="text-left px-4 py-3">File</th>
              </tr>
            </thead>
            <tbody>
              {filteredInterviews.map((i) => (
                <tr
                  key={i.filename}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {i.participant}
                  </td>
                  <td className="px-4 py-3">
                    {i.sourceType === "teams-chat" ? (
                      <span className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded text-[10px] font-medium">
                        Teams
                      </span>
                    ) : (
                      <span className="bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded text-[10px] font-medium">
                        Interview
                      </span>
                    )}
                  </td>
                  {showStudyFilter && (
                    <td className="px-4 py-3">
                      <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[10px] font-medium">
                        {i.study === "default" ? "top-level" : i.study}
                      </span>
                    </td>
                  )}
                  <td className="px-4 py-3 text-gray-600">{i.date}</td>
                  <td className="px-4 py-3">
                    <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs font-medium">
                      {i.painPoints.length}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">
                      {i.quotes.length}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                    {i.filename}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Themes — clickable */}
      <div>
        <h2 className="text-lg font-semibold mb-4 text-gray-900">
          Top Themes
          <span className="ml-2 text-xs font-normal text-gray-400">
            (click for details)
          </span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
          {filteredThemes.map((theme) => (
            <button
              key={theme.theme}
              onClick={() =>
                setSelectedTheme(
                  selectedTheme?.theme === theme.theme ? null : theme
                )
              }
              className={`bg-white border rounded-lg p-4 flex items-center justify-between text-left transition-all cursor-pointer ${
                selectedTheme?.theme === theme.theme
                  ? "border-orange-400 shadow-md"
                  : "border-gray-200 hover:border-orange-300 hover:shadow-sm"
              }`}
            >
              <div>
                <span className="font-medium text-gray-900">{theme.theme}</span>
                <span className="text-gray-500 text-sm ml-3">
                  {theme.participants.join(", ")}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400">
                  {theme.quotes.length} quotes
                </span>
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
                <span className="text-sm text-gray-500">
                  {theme.count}/{filteredInterviews.length} participants
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Side panel */}
      {selectedTheme && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setSelectedTheme(null)}
          />
          <div className="fixed top-0 right-0 h-full w-[420px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <span
                  className={`px-2.5 py-1 rounded text-xs font-medium ${
                    selectedTheme.severity === "blocker"
                      ? "bg-red-100 text-red-700"
                      : selectedTheme.severity === "friction"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {selectedTheme.severity}
                </span>
                <h3 className="font-semibold text-gray-900 text-lg">
                  {selectedTheme.theme}
                </h3>
              </div>
              <button
                onClick={() => setSelectedTheme(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="px-6 py-5 space-y-6">
              {/* Participants */}
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                  Participants ({selectedTheme.count}/{filteredInterviews.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTheme.participants.map((p) => (
                    <span
                      key={p}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      👤 {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quotes */}
              {selectedTheme.quotes.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                    Quotes ({selectedTheme.quotes.length})
                  </h4>
                  <div className="space-y-3">
                    {selectedTheme.quotes.map((q, i) => (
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

              {/* Related Pain Points */}
              {themePainPoints[selectedTheme.theme]?.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                    Related Pain Points (
                    {themePainPoints[selectedTheme.theme].length})
                  </h4>
                  <div className="space-y-2">
                    {themePainPoints[selectedTheme.theme].map((p, i) => (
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

              {/* Quick links */}
              <div className="pt-2 border-t border-gray-100 flex gap-3">
                <Link
                  href="/themes"
                  className="text-xs text-orange-600 hover:text-orange-700"
                  onClick={() => setSelectedTheme(null)}
                >
                  View on Heatmap →
                </Link>
                <Link
                  href="/evidence"
                  className="text-xs text-orange-600 hover:text-orange-700"
                  onClick={() => setSelectedTheme(null)}
                >
                  Evidence Explorer →
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
