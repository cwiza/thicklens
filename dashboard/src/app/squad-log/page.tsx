import { loadSquadLog } from "@/lib/squad";

export const dynamic = "force-dynamic";

function Section({
  title,
  children,
  count,
}: {
  title: string;
  children: React.ReactNode;
  count?: number;
}) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        {title}
        {count !== undefined && (
          <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
            {count}
          </span>
        )}
      </h2>
      {children}
    </div>
  );
}

function MarkdownBlock({ content }: { content: string }) {
  return (
    <pre className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed font-sans">
      {content}
    </pre>
  );
}

export default function SquadLogPage() {
  const log = loadSquadLog();

  const activeAgents = log.agents.filter((a) => a.name !== "scribe");
  const agentsWithHistory = log.agents.filter((a) => a.hasHistory);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Squad Activity Log</h1>
      <p className="text-gray-600 mb-8">
        Everything your Squad team has done — agents, decisions, and orchestration
        history.
      </p>

      {/* How Squad Works */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-10">
        <h2 className="font-semibold text-gray-900 mb-3">How Squad Works</h2>
        <div className="text-sm text-gray-700 space-y-2">
          <p>
            <strong>Squad</strong> is an AI team that lives in your repo. Each agent has a <strong>charter</strong> (its role and expertise) and a <strong>history</strong> (what it has learned across sessions). Agents get smarter the more you use them.
          </p>
          <p>
            When you give a task, the coordinator spawns agents in parallel. Each agent works in its own context, reads the shared <strong>decisions</strong>, and writes findings to the <strong>decision inbox</strong>. The Scribe merges inbox items into the shared decisions file.
          </p>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="bg-white rounded p-3 border border-blue-100">
              <span className="font-medium">To run Squad:</span>
              <code className="block mt-1 text-xs bg-gray-100 px-2 py-1 rounded">cd ~/Documents/Orange && copilot</code>
              <span className="text-xs text-gray-500 mt-1 block">Select Squad from /agents, then give a task</span>
            </div>
            <div className="bg-white rounded p-3 border border-blue-100">
              <span className="font-medium">Example prompts:</span>
              <ul className="text-xs text-gray-600 mt-1 space-y-1">
                <li>• &quot;Team, analyze all interviews&quot;</li>
                <li>• &quot;Pain Analyst, find friction points&quot;</li>
                <li>• &quot;What UX opportunities should we prioritize?&quot;</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4 mb-10">
        {[
          { label: "Agents", value: log.agents.length, icon: "🤖" },
          { label: "With History", value: agentsWithHistory.length, icon: "🧠" },
          { label: "Orchestration Runs", value: log.orchestrationLogs.length, icon: "🔄" },
          { label: "Pending Decisions", value: log.decisionInbox.length, icon: "📥" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-gray-50 border border-gray-200 rounded-lg p-5"
          >
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Team Roster */}
      <Section title="🏢 Team Roster">
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-gray-600">
                <th className="text-left px-4 py-3">Agent</th>
                <th className="text-left px-4 py-3">Charter</th>
                <th className="text-left px-4 py-3">History</th>
                <th className="text-left px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {log.agents.map((agent) => (
                <tr
                  key={agent.name}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="px-4 py-3 font-medium text-gray-900 capitalize">
                    {agent.name.replace(/-/g, " ")}
                  </td>
                  <td className="px-4 py-3">
                    {agent.charter ? (
                      <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-medium">
                        ✓ defined
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded text-xs">
                        missing
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {agent.hasHistory ? (
                      <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">
                        ✓ active
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded text-xs">
                        no sessions yet
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {agent.name === "scribe" ? (
                      <span className="text-gray-500 text-xs">📋 silent</span>
                    ) : (
                      <span className="text-green-600 text-xs">✅ active</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Agent Charters */}
      <Section title="📜 Agent Charters" count={activeAgents.length}>
        <div className="space-y-4">
          {log.agents
            .filter((a) => a.charter)
            .map((agent) => (
              <details
                key={agent.name}
                className="bg-white border border-gray-200 rounded-lg group"
              >
                <summary className="px-5 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-gray-900 capitalize">
                      {agent.name.replace(/-/g, " ")}
                    </span>
                    <span className="text-xs text-gray-500">
                      .ai-team/agents/{agent.dirName}/charter.md
                    </span>
                  </div>
                  <span className="text-gray-400 group-open:rotate-90 transition-transform">
                    ▶
                  </span>
                </summary>
                <div className="px-5 pb-5 border-t border-gray-200 pt-4">
                  <MarkdownBlock content={agent.charter!} />
                </div>
              </details>
            ))}
        </div>
      </Section>

      {/* Agent History */}
      <Section title="🧠 Agent History (Accumulated Knowledge)">
        {agentsWithHistory.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <p className="text-gray-500">
              No agent history yet. Run the Squad agents via{" "}
              <code className="bg-gray-100 px-1 rounded">copilot</code> to start
              building knowledge.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {agentsWithHistory.map((agent) => (
              <details
                key={agent.name}
                className="bg-white border border-gray-200 rounded-lg group"
              >
                <summary className="px-5 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-900 capitalize">
                    {agent.name.replace(/-/g, " ")} — Session History
                  </span>
                  <span className="text-gray-400 group-open:rotate-90 transition-transform">
                    ▶
                  </span>
                </summary>
                <div className="px-5 pb-5 border-t border-gray-200 pt-4">
                  <MarkdownBlock content={agent.history!} />
                </div>
              </details>
            ))}
          </div>
        )}
      </Section>

      {/* Team Decisions */}
      <Section title="🧭 Team Decisions">
        {log.decisions ? (
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <MarkdownBlock content={log.decisions} />
          </div>
        ) : (
          <p className="text-gray-500 text-sm italic">No decisions recorded yet.</p>
        )}
      </Section>

      {/* Decision Inbox */}
      {log.decisionInbox.length > 0 && (
        <Section title="📥 Decision Inbox (Pending Merge)" count={log.decisionInbox.length}>
          <div className="space-y-3">
            {log.decisionInbox.map((item) => (
              <div
                key={item.filename}
                className="bg-yellow-50 border border-yellow-200 rounded-lg p-4"
              >
                <div className="text-xs text-yellow-700 font-mono mb-2">
                  {item.filename}
                </div>
                <MarkdownBlock content={item.content} />
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Orchestration Logs */}
      <Section title="🔄 Orchestration Log" count={log.orchestrationLogs.length}>
        {log.orchestrationLogs.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <p className="text-gray-500">
              No orchestration runs yet. When Squad spawns agents, each run is
              logged here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {log.orchestrationLogs.map((entry) => (
              <details
                key={entry.filename}
                className="bg-white border border-gray-200 rounded-lg group"
              >
                <summary className="px-5 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-gray-900">
                      {entry.filename}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(entry.date).toLocaleString()}
                    </span>
                  </div>
                  <span className="text-gray-400 group-open:rotate-90 transition-transform">
                    ▶
                  </span>
                </summary>
                <div className="px-5 pb-5 border-t border-gray-200 pt-4">
                  <MarkdownBlock content={entry.content} />
                </div>
              </details>
            ))}
          </div>
        )}
      </Section>

      {/* Routing Rules */}
      <Section title="🔀 Routing Rules">
        {log.routing ? (
          <details className="bg-white border border-gray-200 rounded-lg group">
            <summary className="px-5 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 rounded-lg">
              <span className="font-semibold text-gray-900">
                Work Routing Configuration
              </span>
              <span className="text-gray-400 group-open:rotate-90 transition-transform">
                ▶
              </span>
            </summary>
            <div className="px-5 pb-5 border-t border-gray-200 pt-4">
              <MarkdownBlock content={log.routing} />
            </div>
          </details>
        ) : (
          <p className="text-gray-500 text-sm italic">No routing rules defined.</p>
        )}
      </Section>
    </div>
  );
}
