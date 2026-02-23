import { loadInterviews, extractThemes } from "@/lib/interviews";

export const dynamic = "force-dynamic";

export default function EvidencePage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);

  // Build a lookup from participant name to source type
  const sourceTypeMap = new Map<string, string>();
  for (const interview of interviews) {
    sourceTypeMap.set(interview.participant, interview.sourceType);
  }

  // Collect all quotes organized by theme
  const allEvidence: {
    theme: string;
    quotes: { text: string; participant: string }[];
    painPoints: { text: string; participant: string }[];
  }[] = themes.map((theme) => {
    const painPoints: { text: string; participant: string }[] = [];
    for (const interview of interviews) {
      if (theme.participants.includes(interview.participant)) {
        for (const pain of interview.painPoints) {
          const themeKeywords: Record<string, string[]> = {
            "GPU Reliability & Allocation": ["gpu", "allocation", "cluster"],
            "Onboarding Friction": ["onboarding", "setup", "access"],
            "Tool Fragmentation": ["fragmentation", "tools", "switch"],
            "Documentation Gaps": ["documentation", "docs", "wiki"],
            "Job Management": ["job", "queue", "scheduling"],
            "Monitoring & Observability": ["monitoring", "logs", "metrics"],
            "Manual Repetitive Steps": ["manual", "repetitive", "polling"],
            "Cognitive Load": ["cognitive", "complex", "config"],
            "Support & Communication": ["support", "communication"],
            "Testing & Quality": ["testing", "quality", "bug"],
          };
          const keywords = themeKeywords[theme.theme] || [];
          if (keywords.some((kw) => pain.toLowerCase().includes(kw))) {
            painPoints.push({ text: pain, participant: interview.participant });
          }
        }
      }
    }
    return {
      theme: theme.theme,
      quotes: theme.quotes,
      painPoints,
    };
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Evidence Explorer</h1>
      <p className="text-gray-600 mb-8">
        Click into any theme to see supporting quotes and pain points from
        interviews.
      </p>

      <div className="space-y-4">
        {allEvidence
          .filter((e) => e.quotes.length > 0 || e.painPoints.length > 0)
          .map((evidence) => (
            <details
              key={evidence.theme}
              className="bg-white border border-gray-200 rounded-lg group"
            >
              <summary className="px-5 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-900">{evidence.theme}</span>
                  <span className="text-xs text-gray-500">
                    {evidence.quotes.length} quotes ·{" "}
                    {evidence.painPoints.length} pain points
                  </span>
                </div>
                <span className="text-gray-400 group-open:rotate-90 transition-transform">
                  ▶
                </span>
              </summary>

              <div className="px-5 pb-5 border-t border-gray-200 pt-4">
                {evidence.quotes.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">
                      Verbatim Quotes
                    </h3>
                    <div className="space-y-3">
                      {evidence.quotes.map((q, i) => (
                        <div
                          key={i}
                          className="border-l-2 border-orange-400 pl-4"
                        >
                          <p className="text-gray-700 italic">
                            &ldquo;{q.text}&rdquo;
                          </p>
                          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
                            — {q.participant}
                            {sourceTypeMap.get(q.participant) === "teams-chat" && (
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

                {evidence.painPoints.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">
                      Pain Points
                    </h3>
                    <div className="space-y-2">
                      {evidence.painPoints.map((p, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-sm"
                        >
                          <span className="text-orange-500 mt-0.5">⚡</span>
                          <div>
                            <span className="text-gray-700">{p.text}</span>
                            <span className="text-gray-500 ml-2 text-xs inline-flex items-center gap-1">
                              — {p.participant}
                              {sourceTypeMap.get(p.participant) === "teams-chat" && (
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
  );
}
