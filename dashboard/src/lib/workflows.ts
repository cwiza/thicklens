import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface WorkflowStage {
  name: string;
  action: string;
  tools: string[];
  input: string;
  output: string;
  painPoints: string[];
  notes: string;
}

export interface WorkflowValidation {
  stage: string;
  type: "correction" | "addition" | "warning";
  original: string;
  corrected: string;
  evidence: string;
  participant: string;
}

export interface Workflow {
  slug: string;
  filename: string;
  title: string;
  overview: string;
  persona: { role: string; goal: string };
  stages: WorkflowStage[];
  successCriteria: string;
  knownIssues: string;
  validations: WorkflowValidation[];
}

const WORKFLOWS_DIR = path.join(process.cwd(), "..", "workflows");
const VALIDATIONS_DIR = path.join(
  process.cwd(),
  "..",
  ".ai-team",
  "decisions",
  "inbox"
);

function extractFieldValue(text: string, field: string): string {
  // Try same-line first: "- **Field:** value" or "**Field:** value"
  const sameLineRe = new RegExp(
    `(?:[-*]\\s*)?\\**${field}\\**[:\\s]+(.+)`,
    "im"
  );
  const m = sameLineRe.exec(text);
  if (m && m[1].trim()) return m[1].trim().replace(/\*\*/g, "");

  // Try next-line: "**Field**  \nvalue" or "**Field:**\nvalue"
  const nextLineRe = new RegExp(
    `(?:[-*]\\s*)?\\**${field}\\**[:\\s]*(?:\\s*\\\\?\\s*)\\n([^\\n*#>-].+)`,
    "im"
  );
  const m2 = nextLineRe.exec(text);
  return m2 ? m2[1].trim().replace(/\*\*/g, "") : "";
}

function parseStages(content: string): WorkflowStage[] {
  const stages: WorkflowStage[] = [];

  // Try "## Stages" section first (template format), then "## 2. Workflow Map" (interview format)
  let stagesBody: string | null = null;
  const stagesMatch = content.match(
    /##\s+(?:Stages|(?:\d+\.\s*)?Workflow\s*Map)\s*\n([\s\S]*?)(?=\n##\s+(?!\*\*Step)[^#]|$)/i
  );
  if (stagesMatch) {
    stagesBody = stagesMatch[1];
  }

  if (!stagesBody) {
    // Fallback: look for any ### Step patterns anywhere
    const firstStep = content.search(/###\s+\**\s*Step\s+\d/i);
    if (firstStep >= 0) {
      // Find the next ## (non-step section) after the first step
      const afterSteps = content.substring(firstStep);
      const endMatch = afterSteps.search(/\n##\s+(?!\*\*Step|Step)\d*\.?\s*[A-Z]/);
      stagesBody = endMatch >= 0
        ? afterSteps.substring(0, endMatch)
        : afterSteps;
    }
  }

  if (!stagesBody) return stages;

  // Split on ### headers — handles "### Step N:", "### **Step N:**", "### N. Name"
  const stageBlocks = stagesBody.split(/\n###\s+/).filter((b) => b.trim());

  for (const block of stageBlocks) {
    const lines = block.trim();

    // Skip note blocks, blockquotes, and separator lines that aren't actual steps
    const firstLine = lines.split("\n")[0];
    if (/^>\s/i.test(firstLine) && !/^\**\s*Step\s+\d/i.test(firstLine)) continue;

    // Extract stage name — handle "**Step N: Name**", "Step N: Name", "N. Name"
    const nameMatch = lines.match(
      /^(?:\*\*\s*)?(?:Step\s+\d+[:.]\s*)?(.+?)(?:\s*\*\*)?(?:\s*\[.*\])?\s*$/m
    );
    let name = nameMatch ? nameMatch[1].trim().replace(/\*\*/g, "").replace(/\s*\[.*\]$/, "") : "Unnamed Stage";
    // Remove trailing --- or empty patterns
    name = name.replace(/^[-\s]+|[-\s]+$/g, "").trim();
    if (!name || name === "---") continue;

    const action = extractFieldValue(lines, "Action");
    const toolsRaw =
      extractFieldValue(lines, "Tool\\s*/\\s*Surface") ||
      extractFieldValue(lines, "Tools?");
    const tools = toolsRaw
      ? toolsRaw.split(/[,;]/).map((t) => t.trim().replace(/\.$/, "")).filter(Boolean)
      : [];
    const input = extractFieldValue(lines, "Input") ||
      extractFieldValue(lines, "Trigger");
    const output = extractFieldValue(lines, "Output") ||
      extractFieldValue(lines, "Expected\\s+[Oo]utcome");

    // Collect pain points from Pain Points field, Actual Outcome deviations, and Decision Points
    const painRaw = extractFieldValue(lines, "Pain\\s*Points?");
    const actualOutcome = extractFieldValue(lines, "Actual\\s+[Oo]utcome");
    const expectedOutcome = extractFieldValue(lines, "Expected\\s+[Oo]utcome");
    const painPoints: string[] = [];

    if (painRaw && !/optional|none/i.test(painRaw)) {
      painPoints.push(painRaw);
    }
    // If actual outcome differs meaningfully from expected, it's friction
    if (
      actualOutcome &&
      expectedOutcome &&
      actualOutcome !== expectedOutcome &&
      /slow|fail|lost|delay|unpredic|varies|week|month|destroy|difficult|unresponsive|preempt|wait|manual|redone/i.test(
        actualOutcome
      )
    ) {
      painPoints.push(actualOutcome);
    }

    const notes =
      extractFieldValue(lines, "Notes?") ||
      extractFieldValue(lines, "Decision\\s+[Pp]oint");

    stages.push({ name, action, tools, input, output, painPoints, notes });
  }

  return stages;
}

function parsePersona(content: string): { role: string; goal: string } {
  let role = extractFieldValue(content, "Role");
  let goal = extractFieldValue(content, "Goal");

  // Interview format: "Role / Job Title" or "Role/job title:"
  if (!role) {
    const roleMatch = content.match(
      /(?:Role\s*\/?\s*(?:Job\s*)?Title)[^:]*[:\s]*\n?\s*(?:[-*]\s*)?(.+)/i
    );
    if (roleMatch) role = roleMatch[1].trim().replace(/\*\*/g, "");
  }

  // Interview format: "Stated goals or motivations:"
  if (!goal) {
    const goalMatch = content.match(
      /(?:goals?\s*(?:or|\/)\s*motivations?)[^:]*[:\s]*\n?\s*[-*]\s*(.+)/i
    );
    if (goalMatch) goal = goalMatch[1].trim().replace(/\*\*/g, "");
  }

  return { role, goal };
}

function loadValidations(slug: string): WorkflowValidation[] {
  const validations: WorkflowValidation[] = [];
  const validationFile = path.join(
    VALIDATIONS_DIR,
    `workflow-validation-${slug}.md`
  );

  if (!fs.existsSync(validationFile)) return validations;

  const raw = fs.readFileSync(validationFile, "utf-8");
  // Parse validation entries — expected format from Journey Mapper:
  // ### Stage: [name]
  // - **Type:** correction|addition|warning
  // - **Original:** ...
  // - **Corrected:** ...
  // - **Evidence:** "quote" — Participant
  const entries = raw.split(/\n###\s+Stage:\s*/i).filter((b) => b.trim());

  for (const entry of entries) {
    const stageName = entry.match(/^(.+)/)?.[1]?.trim() || "";
    const type = (extractFieldValue(entry, "Type") || "warning") as WorkflowValidation["type"];
    const original = extractFieldValue(entry, "Original");
    const corrected = extractFieldValue(entry, "Corrected");
    const evidenceLine = extractFieldValue(entry, "Evidence");
    const evParts = evidenceLine.match(/["""](.+?)["""].*?—\s*(.+)/);

    validations.push({
      stage: stageName,
      type,
      original,
      corrected,
      evidence: evParts ? evParts[1] : evidenceLine,
      participant: evParts ? evParts[2].trim() : "",
    });
  }

  return validations;
}

export function loadWorkflows(): Workflow[] {
  if (!fs.existsSync(WORKFLOWS_DIR)) return [];

  const entries = fs.readdirSync(WORKFLOWS_DIR, { withFileTypes: true });
  const workflows: Workflow[] = [];

  for (const entry of entries) {
    if (entry.isDirectory() || entry.name.startsWith(".")) continue;
    if (/template/i.test(entry.name)) continue;
    if (!entry.name.endsWith(".md")) continue;

    const fullPath = path.join(WORKFLOWS_DIR, entry.name);
    const stat = fs.statSync(fullPath);
    if (stat.size === 0) continue;

    const raw = fs.readFileSync(fullPath, "utf-8");
    const { content } = matter(raw);

    const titleMatch = content.match(/^#\s+(?:Workflow:\s*)?(.+)/m);
    let title = titleMatch ? titleMatch[1].trim() : entry.name.replace(/\.md$/, "");

    // For interview-style files, try to get a better title from Interview or Participant field
    const interviewField = content.match(/\*\*Interview:\*\*\s*(.+)/i);
    const participantField = content.match(/\*\*Participant:\*\*\s*(.+)/i);
    if (interviewField) {
      title = interviewField[1].trim();
    } else if (participantField) {
      title = `${participantField[1].trim()} Workflow Review`;
    }

    // If title is still generic, derive a readable name from the filename
    if (/^UX (?:Interview|Workflow) Analysis/i.test(title)) {
      const nameFromFile = entry.name
        .replace(/\.md$/, "")
        .replace(/-/g, " ")
        .replace(/workflow/i, "")
        .trim();
      const capitalized = nameFromFile
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      title = `${capitalized} Workflow Review`;
    }

    // Try "## 2. Workflow Map" or "## Overview" for overview text
    const overviewMatch = content.match(
      /##\s+(?:Overview|1\.\s*Participant\s+Snapshot)\s*\n([\s\S]*?)(?=\n##\s|$)/i
    );
    let overview = overviewMatch ? overviewMatch[1].trim() : "";
    // For interview format, extract a concise overview from the participant snapshot
    if (overview && overview.length > 300) {
      const roleMatch = overview.match(/(?:Role|Job\s*Title)[^:]*[:\s]*\n?\s*(.+)/i);
      const domainMatch = overview.match(/(?:Domain|Industry)[^:]*[:\s]*\n?\s*(.+)/i);
      const parts: string[] = [];
      if (roleMatch) parts.push(roleMatch[1].trim().replace(/\*\*/g, ""));
      if (domainMatch) parts.push(domainMatch[1].trim().replace(/\*\*/g, ""));
      overview = parts.join(" — ") || overview.substring(0, 200) + "…";
    }

    const successMatch = content.match(
      /##\s+Success\s+Criteria\s*\n([\s\S]*?)(?=\n##\s|$)/i
    );
    const successCriteria = successMatch ? successMatch[1].trim() : "";

    const issuesMatch = content.match(
      /##\s+Known\s+Issues\s*\n([\s\S]*?)(?=\n##\s|$)/i
    );
    const knownIssues = issuesMatch ? issuesMatch[1].trim() : "";

    const slug = entry.name.replace(/\.md$/, "").toLowerCase().replace(/\s+/g, "-");

    workflows.push({
      slug,
      filename: entry.name,
      title,
      overview,
      persona: parsePersona(content),
      stages: parseStages(content),
      successCriteria,
      knownIssues,
      validations: loadValidations(slug),
    });
  }

  return workflows;
}
