import fs from "fs";
import path from "path";

const AI_TEAM_DIR = path.join(process.cwd(), "..", ".ai-team");

export interface AgentInfo {
  name: string;
  dirName: string;
  charter: string | null;
  history: string | null;
  hasHistory: boolean;
}

export interface SquadLog {
  team: string | null;
  routing: string | null;
  decisions: string | null;
  ceremonies: string | null;
  agents: AgentInfo[];
  orchestrationLogs: { filename: string; content: string; date: string }[];
  decisionInbox: { filename: string; content: string }[];
}

function safeRead(filepath: string): string | null {
  try {
    const content = fs.readFileSync(filepath, "utf-8").trim();
    return content || null;
  } catch {
    return null;
  }
}

export function loadSquadLog(): SquadLog {
  const agents: AgentInfo[] = [];
  const agentsDir = path.join(AI_TEAM_DIR, "agents");

  if (fs.existsSync(agentsDir)) {
    const entries = fs.readdirSync(agentsDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const charter = safeRead(path.join(agentsDir, entry.name, "charter.md"));
      const history = safeRead(path.join(agentsDir, entry.name, "history.md"));
      const hasHistory = !!history && !history.includes("No sessions yet");
      agents.push({
        name: entry.name,
        dirName: entry.name,
        charter,
        history,
        hasHistory,
      });
    }
  }

  // Orchestration logs
  const orchestrationLogs: { filename: string; content: string; date: string }[] = [];
  const orchDir = path.join(AI_TEAM_DIR, "orchestration-log");
  if (fs.existsSync(orchDir)) {
    const files = fs.readdirSync(orchDir).filter((f) => !f.startsWith(".")).sort().reverse();
    for (const file of files) {
      const content = safeRead(path.join(orchDir, file));
      if (content) {
        const stat = fs.statSync(path.join(orchDir, file));
        orchestrationLogs.push({
          filename: file,
          content,
          date: stat.mtime.toISOString(),
        });
      }
    }
  }

  // Decision inbox
  const decisionInbox: { filename: string; content: string }[] = [];
  const inboxDir = path.join(AI_TEAM_DIR, "decisions", "inbox");
  if (fs.existsSync(inboxDir)) {
    const files = fs.readdirSync(inboxDir).filter((f) => !f.startsWith("."));
    for (const file of files) {
      const content = safeRead(path.join(inboxDir, file));
      if (content) {
        decisionInbox.push({ filename: file, content });
      }
    }
  }

  return {
    team: safeRead(path.join(AI_TEAM_DIR, "team.md")),
    routing: safeRead(path.join(AI_TEAM_DIR, "routing.md")),
    decisions: safeRead(path.join(AI_TEAM_DIR, "decisions.md")),
    ceremonies: safeRead(path.join(AI_TEAM_DIR, "ceremonies.md")),
    agents,
    orchestrationLogs,
    decisionInbox,
  };
}
