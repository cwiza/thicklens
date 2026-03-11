"use client";

import Link from "next/link";
import { useState } from "react";

interface InterviewData {
  filename: string;
  participant: string;
  role: string;
  team: string;
  date: string;
  contentPreview: string;
  painPointCount: number;
  quoteCount: number;
  sectionCount: number;
  sourceType: "interview" | "teams-chat";
}

interface PersonaCluster {
  name: string;
  members: string[];
  description: string;
  painTolerance: string;
  icon: string;
}

export default function InterviewsClient({ interviews, personaClusters }: { interviews: InterviewData[]; personaClusters: PersonaCluster[] }) {
  const [showRoles, setShowRoles] = useState(false);
  const [showPersonas, setShowPersonas] = useState(false);

  const interviewCount = interviews.filter((i) => i.sourceType === "interview").length;
  const teamsCount = interviews.filter((i) => i.sourceType === "teams-chat").length;

  // Build roles matrix: group participants by role
  const roleMap = new Map<string, { participant: string; team: string; date: string }[]>();
  for (const i of interviews) {
    const role = i.role || "Unknown";
    if (!roleMap.has(role)) roleMap.set(role, []);
    roleMap.get(role)!.push({ participant: i.participant, team: i.team, date: i.date });
  }
  const roleEntries = [...roleMap.entries()].sort((a, b) => b[1].length - a[1].length);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Sources</h1>
      <p className="text-gray-600 mb-4">
        {interviews.length} source{interviews.length !== 1 ? "s" : ""} loaded.
      </p>
      <div className="flex flex-wrap gap-2 mb-8">
        <span className="bg-orange-100 text-orange-700 px-2.5 py-1 rounded-full text-xs font-medium">
          🎙 {interviewCount} interview{interviewCount !== 1 ? "s" : ""}
        </span>
        <span className="bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full text-xs font-medium">
          💬 {teamsCount} Teams chat{teamsCount !== 1 ? "s" : ""}
        </span>
        <button
          onClick={() => setShowRoles(true)}
          className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-medium hover:bg-emerald-200 transition-colors cursor-pointer"
        >
          👥 Roles Matrix
        </button>
        <button
          onClick={() => setShowPersonas(true)}
          className="bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full text-xs font-medium hover:bg-indigo-200 transition-colors cursor-pointer"
        >
          🧩 Persona Clusters
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {interviews.map((interview) => (
          <Link
            key={interview.filename}
            href={`/interviews/${encodeURIComponent(interview.filename)}`}
            className="bg-white border border-gray-200 rounded-lg p-5 hover:border-orange-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                  {interview.participant}
                </h2>
                {interview.sourceType === "teams-chat" ? (
                  <span className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded text-[10px] font-medium">
                    Teams
                  </span>
                ) : (
                  <span className="bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded text-[10px] font-medium">
                    Interview
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-500">{interview.date}</span>
            </div>

            {interview.role !== "Unknown" && (
              <p className="text-xs text-emerald-700 mb-2">{interview.role}</p>
            )}

            <p className="text-sm text-gray-600 mb-4 line-clamp-3">
              {interview.contentPreview}
            </p>

            <div className="flex gap-3">
              <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs font-medium">
                {interview.painPointCount} pain points
              </span>
              <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">
                {interview.quoteCount} quotes
              </span>
              <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs font-medium">
                {interview.sectionCount} sections
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Roles Matrix Side Panel */}
      {showRoles && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/30" onClick={() => setShowRoles(false)} />
          <div className="relative w-full max-w-md bg-white shadow-xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">👥 Roles Matrix</h2>
              <button
                onClick={() => setShowRoles(false)}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            <div className="px-6 py-4 space-y-6">
              <p className="text-sm text-gray-500">
                {interviews.length} participants across {roleEntries.length} role{roleEntries.length !== 1 ? "s" : ""}.
              </p>

              {roleEntries.map(([role, people]) => (
                <div key={role}>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-sm font-semibold text-gray-900">{role}</h3>
                    <span className="bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded text-[10px] font-medium">
                      {people.length}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {people.map((p, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-gray-50 rounded px-3 py-2"
                      >
                        <div>
                          <span className="text-sm font-medium text-gray-800">{p.participant}</span>
                          {p.team !== "Unknown" && (
                            <span className="text-xs text-gray-500 ml-2">• {p.team}</span>
                          )}
                        </div>
                        <span className="text-xs text-gray-400">{p.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Coverage Summary</h3>
                <div className="grid grid-cols-2 gap-2">
                  {roleEntries.map(([role, people]) => (
                    <div key={role} className="bg-emerald-50 rounded px-3 py-2 text-center">
                      <div className="text-lg font-bold text-emerald-700">{people.length}</div>
                      <div className="text-[10px] text-emerald-600 leading-tight">{role}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persona Clusters Panel (from Apoc's cross-reference analysis) */}
      {showPersonas && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/30" onClick={() => setShowPersonas(false)} />
          <div className="relative w-full max-w-md bg-white shadow-xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">🧩 Persona Clusters</h2>
              <button
                onClick={() => setShowPersonas(false)}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            <div className="px-6 py-4 space-y-6">
              <p className="text-sm text-gray-500">
                Cross-reference analysis identified {personaClusters.length} distinct persona clusters
                based on shared experience patterns, not job titles.
              </p>

              {personaClusters.map((cluster) => {
                const matchedParticipants = interviews.filter((i) =>
                  cluster.members.some((m) => i.participant.includes(m))
                );
                return (
                  <div key={cluster.name} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-indigo-50 px-4 py-3 border-b border-gray-200">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{cluster.icon}</span>
                        <h3 className="text-sm font-bold text-gray-900">{cluster.name}</h3>
                        <span className="bg-indigo-200 text-indigo-800 px-1.5 py-0.5 rounded text-[10px] font-medium">
                          {cluster.members.length}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{cluster.description}</p>
                    </div>
                    <div className="px-4 py-3 space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {cluster.members.map((member) => {
                          const found = matchedParticipants.find((p) => p.participant.includes(member));
                          return (
                            <span
                              key={member}
                              className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                found ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-500"
                              }`}
                            >
                              {member}
                              {found && found.role !== "Unknown" && (
                                <span className="text-indigo-400 ml-1">· {found.role.split(",")[0].split("(")[0].trim().slice(0, 25)}</span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                      <p className="text-[11px] text-gray-500">
                        Pain tolerance: {cluster.painTolerance}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                  Why Personas Matter
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Each cluster experiences the system differently but converges on identical root frustrations.
                  &ldquo;Multiplier Leaders&rdquo; are the canaries — their pain signals problems
                  before they reach the broader population. &ldquo;Strategic Defectors&rdquo; represent
                  churn risk for next-generation use cases.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
