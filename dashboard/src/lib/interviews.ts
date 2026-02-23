import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface Interview {
  filename: string;
  participant: string;
  date: string;
  content: string;
  painPoints: string[];
  quotes: string[];
  jtbds: JTBD[];
  sections: Record<string, string>;
  sourceType: "interview" | "teams-chat";
}

export interface PainTheme {
  theme: string;
  participants: string[];
  quotes: { text: string; participant: string }[];
  severity: "blocker" | "friction" | "paper-cut";
  count: number;
}

const INTERVIEWS_DIR = path.join(process.cwd(), "..", "interviews");

function extractParticipant(filename: string, content: string): string {
  // Try "Interviewee: Name" — strip trailing parens
  const intervieweeMatch = content.match(/Interviewee[:\s]*\**\s*([A-Z][a-z]+(?: [A-Z][a-z]+)+)/i);
  if (intervieweeMatch) return intervieweeMatch[1].trim();

  // Try "Interview ID:" field  
  const idMatch = content.match(/Interview\s+ID[:\s]*\**\s*([A-Za-z]+(?:\s[A-Za-z]+)*)/i);
  if (idMatch) return idMatch[1].trim();

  // Try "Participant:" but not "Participant Role:"
  const participantMatch = content.match(/(?:^|\n)\s*\**\s*Participant\s*\**[:\s]*(?!Role)([A-Z].+)/i);
  if (participantMatch) return participantMatch[1].trim().replace(/\*+/g, "").replace(/[()]/g, "");

  // Try name in title parens on first heading only: "# ... (First Last)"
  const firstHeading = content.match(/^#\s+.+$/m);
  if (firstHeading) {
    const parenName = firstHeading[0].match(/\(([A-Z][a-z]+ [A-Z][a-z]+(?:\s[A-Z][a-z]+)?)\)/);
    if (parenName) return parenName[1].trim();
  }

  // Fall back to filename
  return filename.replace(/\.md$/, "").replace(/-/g, " ");
}

function extractDate(content: string): string {
  const dateMatch = content.match(/(?:Date)[:\s]*(\d{4}-\d{2}-\d{2}|\w+ \d+,? \d{4})/i);
  return dateMatch ? dateMatch[1].trim() : "Unknown";
}

function cleanQuote(q: string): string {
  return q
    .replace(/\s*\[\d+\]\(https?:\/\/[^)]*\)/g, "") // strip markdown links like [1](https://...)
    .replace(/\s*https?:\/\/\S+/g, "")               // strip bare URLs
    .replace(/\s*\[.*?\]\(.*?\)/g, "")                // strip any remaining markdown links
    .trim();
}

function isValidQuote(q: string): boolean {
  if (!q || q.length < 15) return false;
  if (/^—\s/.test(q)) return false;                   // attribution lines like "— Participant, ..."
  if (/^\*[^*]/.test(q) && q.endsWith("*")) return true; // italic blockquotes
  if (/^#{1,3}\s/.test(q)) return false;               // headings
  return true;
}

function extractQuotes(content: string): string[] {
  const quotes: string[] = [];
  // Match blockquotes
  const blockquoteMatches = content.match(/^>\s*["""]?(.+?)["""]?\s*$/gm);
  if (blockquoteMatches) {
    quotes.push(...blockquoteMatches.map((q) => q.replace(/^>\s*["""]?|["""]?\s*$/g, "")));
  }
  // Match straight-quoted text
  const inlineMatches = content.match(/"([^"]{20,})"/g);
  if (inlineMatches) {
    quotes.push(...inlineMatches.map((q) => q.replace(/^"|"$/g, "")));
  }
  // Match curly/smart-quoted text
  const curlyMatches = content.match(/\u201C([^\u201D]{20,})\u201D/g);
  if (curlyMatches) {
    quotes.push(...curlyMatches.map((q) => q.replace(/^\u201C|\u201D$/g, "")));
  }
  return [...new Set(quotes.map(cleanQuote).filter(isValidQuote))];
}

function extractPainPoints(content: string): string[] {
  const pains: string[] = [];

  // Look for pain point sections with bullet lists
  const painSectionMatch = content.match(
    /(?:pain\s*points?|friction|problems?|issues?|blockers?)\s*\n([\s\S]*?)(?=\n#|\n\n\n|$)/i
  );
  if (painSectionMatch) {
    const bullets = painSectionMatch[1].match(/^[-*]\s+(.+)$/gm);
    if (bullets) {
      pains.push(...bullets.map((b) => b.replace(/^[-*]\s+/, "").trim()));
    }
  }

  // Look for numbered pain points
  const numberedMatch = content.match(
    /(?:pain|friction|problem|issue)[\s\S]*?\n((?:\d+\.\s+.+\n?)+)/gi
  );
  if (numberedMatch) {
    for (const block of numberedMatch) {
      const items = block.match(/\d+\.\s+(.+)/g);
      if (items) {
        pains.push(...items.map((i) => i.replace(/^\d+\.\s+/, "").trim()));
      }
    }
  }

  // Extract bullet points containing pain-related keywords
  const bulletPains = content.match(/^[-*]\s+(.+(?:issue|problem|pain|friction|blocker|fail|broken|down|stuck|delay|slow|manual).+)$/gim);
  if (bulletPains) {
    pains.push(...bulletPains.map((b) => b.replace(/^[-*]\s+/, "").trim()));
  }

  // Extract plain-text lines (no bullet) under pain-themed sections that describe problems
  // Match sections like "2.1 Usability", "2.3 GPU Reliability" etc.
  const sectionPattern = /(?:^|\n)(?:\d+\.\d+\s+.+|#{1,3}\s+.+(?:pain|friction|gap|issue|problem|reliab|quality|fragment|support|onboarding|usability|cognitive).+)\n([\s\S]*?)(?=\n\d+\.\d+\s|\n#{1,3}\s|\n\d+\.\s[A-Z]|$)/gi;
  let sectionMatch;
  while ((sectionMatch = sectionPattern.exec(content)) !== null) {
    const lines = sectionMatch[1].split("\n");
    for (const line of lines) {
      const trimmed = line.trim();
      // Skip empty lines, short lines, headers, and lines that are just labels
      if (!trimmed || trimmed.length < 30 || trimmed.startsWith("#") || trimmed.startsWith("This was")) continue;
      if (/^(Examples?\s|Below\s)/i.test(trimmed)) continue;
      // Keep substantive lines that describe problems
      pains.push(trimmed);
    }
  }

  return [...new Set(pains)];
}

function extractSections(content: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const sectionRegex = /^#{1,3}\s+(.+)$/gm;
  let match;
  const headers: { title: string; index: number }[] = [];

  while ((match = sectionRegex.exec(content)) !== null) {
    headers.push({ title: match[1].trim(), index: match.index });
  }

  for (let i = 0; i < headers.length; i++) {
    const start = headers[i].index + content.substring(headers[i].index).indexOf("\n") + 1;
    const end = i + 1 < headers.length ? headers[i + 1].index : content.length;
    sections[headers[i].title] = content.substring(start, end).trim();
  }

  return sections;
}

// Subfolders to include as additional sources (with their source type)
const INCLUDE_SUBFOLDERS: { folder: string; sourceType: Interview["sourceType"] }[] = [
  { folder: "teamschats", sourceType: "teams-chat" },
];

function loadMarkdownFiles(
  dir: string,
  sourceType: Interview["sourceType"]
): Interview[] {
  if (!fs.existsSync(dir)) return [];

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: Interview[] = [];

  for (const entry of entries) {
    if (entry.isDirectory()) continue;
    if (entry.name.startsWith(".")) continue;
    if (entry.name.toLowerCase() === "readme.md") continue;

    const fullPath = path.join(dir, entry.name);
    const stat = fs.statSync(fullPath);
    if (stat.size === 0) continue;

    const raw = fs.readFileSync(fullPath, "utf-8");
    if (!raw.trim()) continue;

    const { content } = matter(raw);

    const participant = extractParticipant(entry.name, content);
    results.push({
      filename: entry.name,
      participant,
      date: extractDate(content),
      content,
      painPoints: extractPainPoints(content),
      quotes: extractQuotes(content),
      jtbds: extractJTBDs(content, participant),
      sections: extractSections(content),
      sourceType,
    });
  }

  return results;
}

export interface JTBD {
  job: string;
  evidence: string;
  participant: string;
}

function extractJTBDs(content: string, participant: string): JTBD[] {
  const jtbds: JTBD[] = [];
  // Match JTBD table rows: | # | Job Statement | Evidence |
  const tableRowRegex = /\|\s*\d+\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|/g;
  // Only look in the JTBD section
  const jtbdSection = content.match(
    /## Jobs to Be Done.*?\n([\s\S]*?)(?=\n---|\n## (?!Jobs))/i
  );
  if (!jtbdSection) return jtbds;

  let match;
  while ((match = tableRowRegex.exec(jtbdSection[1])) !== null) {
    const job = match[1].trim();
    const evidence = match[2].trim();
    // Skip header row
    if (job === "Job Statement" || job.startsWith("---")) continue;
    jtbds.push({ job, evidence: cleanQuote(evidence), participant });
  }
  return jtbds;
}

export function loadInterviews(): Interview[] {
  const interviews: Interview[] = [];

  // Load top-level interview files
  interviews.push(...loadMarkdownFiles(INTERVIEWS_DIR, "interview"));

  // Load included subfolders (e.g., teamschats/)
  for (const { folder, sourceType } of INCLUDE_SUBFOLDERS) {
    const subDir = path.join(INTERVIEWS_DIR, folder);
    interviews.push(...loadMarkdownFiles(subDir, sourceType));
  }

  return interviews;
}

export function extractThemes(interviews: Interview[]): PainTheme[] {
  const themeMap = new Map<
    string,
    { participants: Set<string>; quotes: { text: string; participant: string }[] }
  >();

  // Predefined theme keywords based on common UX research patterns
  const themeKeywords: Record<string, string[]> = {
    "GPU Reliability & Allocation": ["gpu", "allocation", "cluster", "compute", "evict"],
    "Onboarding Friction": ["onboarding", "getting started", "setup", "access", "yubikey", "proficient"],
    "Tool Fragmentation": ["fragmentation", "context switch", "multiple tools", "grafana", "lemon", "monitoring"],
    "Documentation Gaps": ["documentation", "docs", "wiki", "scattered", "navigate"],
    "Job Management": ["job", "queue", "scheduling", "failure", "rerun"],
    "Monitoring & Observability": ["monitoring", "observability", "logs", "metrics", "dashboard", "down"],
    "Manual Repetitive Steps": ["manual", "repetitive", "polling", "checking", "configure"],
    "Cognitive Load": ["cognitive", "complex", "configuration", "parameters", "dozens"],
    "Support & Communication": ["support", "communication", "standup", "community", "heard"],
    "Testing & Quality": ["testing", "tester", "quality", "bug", "feature.*fail"],
  };

  for (const interview of interviews) {
    const lowerContent = interview.content.toLowerCase();

    for (const [theme, keywords] of Object.entries(themeKeywords)) {
      const matches = keywords.some((kw) => new RegExp(kw, "i").test(lowerContent));
      if (matches) {
        if (!themeMap.has(theme)) {
          themeMap.set(theme, { participants: new Set(), quotes: [] });
        }
        const entry = themeMap.get(theme)!;
        entry.participants.add(interview.participant);

        // Find relevant quotes for this theme
        for (const quote of interview.quotes) {
          if (keywords.some((kw) => new RegExp(kw, "i").test(quote))) {
            entry.quotes.push({ text: quote, participant: interview.participant });
          }
        }
      }
    }
  }

  const totalParticipants = interviews.length;
  const themes: PainTheme[] = [];

  for (const [theme, data] of themeMap) {
    const ratio = data.participants.size / totalParticipants;
    themes.push({
      theme,
      participants: [...data.participants],
      quotes: data.quotes.filter(
        (q, i, arr) => arr.findIndex((a) => a.text === q.text) === i
      ),
      severity: ratio >= 0.6 ? "blocker" : ratio >= 0.3 ? "friction" : "paper-cut",
      count: data.participants.size,
    });
  }

  return themes.sort((a, b) => b.count - a.count);
}

export function extractAllJTBDs(interviews: Interview[]): JTBD[] {
  const all: JTBD[] = [];
  for (const interview of interviews) {
    all.push(...extractJTBDs(interview.content, interview.participant));
  }
  return all;
}
