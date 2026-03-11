import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface Interview {
  filename: string;
  participant: string;
  role: string;
  team: string;
  date: string;
  content: string;
  painPoints: string[];
  quotes: string[];
  topQuotes: { text: string; context: string }[];
  jtbds: JTBD[];
  sections: Record<string, string>;
  sourceType: "interview" | "teams-chat";
  study: string;
}

export interface PainTheme {
  theme: string;
  keywords: string[];
  participants: string[];
  quotes: { text: string; participant: string }[];
  severity: "blocker" | "friction" | "paper-cut";
  count: number;
}

const INTERVIEWS_DIR = path.join(process.cwd(), "..", "interviews");

function extractParticipant(filename: string, content: string): string {
  // Try "Participant Name:" from metadata section (with - ** prefix)
  // Format: - **Participant Name:** Value
  const participantNameMeta = content.match(/-\s*\*\*Participant\s+Name:\*\*\s*(.+)/i);
  if (participantNameMeta) {
    const cleaned = participantNameMeta[1].replace(/\*+/g, '').replace(/[[\]()]/g, '').trim();
    if (cleaned && cleaned.length > 0) return cleaned;
  }

  // Try "Interviewee:" from metadata
  // Format: - **Interviewee:** Value
  const intervieweeMeta = content.match(/-\s*\*\*Interviewee:\*\*\s*(.+)/i);
  if (intervieweeMeta) {
    const cleaned = intervieweeMeta[1].replace(/\*+/g, '').replace(/[[\]()]/g, '').trim();
    if (cleaned && cleaned.length > 0) return cleaned;
  }

  // Try "Interview ID:" field from metadata
  // Format: - **Interview ID:** Value
  const idMatch = content.match(/-\s*\*\*Interview\s+ID:\*\*\s*(.+)/i);
  if (idMatch) {
    const cleaned = idMatch[1].replace(/\*+/g, '').trim();
    if (cleaned && cleaned.length > 0) return cleaned;
  }

  // Try name in title parens on first heading only: "# ... (First Last)"
  const firstHeading = content.match(/^#\s+.+$/m);
  if (firstHeading) {
    const parenName = firstHeading[0].match(/\(([A-Z][a-z]+ [A-Z][a-z]+(?:\s[A-Z][a-z]+)?)\)/);
    if (parenName) return parenName[1].trim();
  }

  // Fall back to filename
  return filename.replace(/\.md$/, "").replace(/-/g, " ");
}

function extractRole(content: string): string {
  // Try title line: "# Interview Summary: ROLE — ..."
  const titleMatch = content.match(/^#\s+Interview Summary:\s*(.+?)\s*[—–-]\s/m);
  if (titleMatch) return titleMatch[1].trim();

  // Try "Participant Role:" field — skip "Not stated" entries
  const roleMatch = content.match(/Participant\s*Role\**[:\s]*\**\s*(.+)/i);
  if (roleMatch) {
    const raw = roleMatch[1].replace(/\*+/g, "").replace(/\s*\[.*?\]\(.*?\)/g, "").trim();
    if (!/^not stated/i.test(raw)) return raw;
    // Extract parenthetical hint: "Not stated (implied ML/engineering role)"
    const hint = raw.match(/\(([^)]+)\)/);
    if (hint) return hint[1].trim();
  }

  return "Unknown";
}

function extractTeam(content: string): string {
  const teamMatch = content.match(/Team\/Department\**[:\s]*\**\s*(.+)/i);
  if (teamMatch) {
    const raw = teamMatch[1].replace(/\*+/g, "").trim();
    if (!/^not explicitly/i.test(raw)) return raw;
    const hint = raw.match(/\(([^)]+)\)/);
    if (hint) return hint[1].trim();
  }
  return "Unknown";
}

function extractDate(content: string): string {
  const dateMatch = content.match(/Date\**[:\s*]*(\d{4}-\d{2}-\d{2}|\w+ \d+,? \d{4})/i);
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
  if (/^—\s/.test(q)) return false;                   // attribution lines
  if (/^#{1,3}\s/.test(q)) return false;               // headings
  if (/^\*\*\w+.*\*\*/.test(q)) return false;          // bold labels like **Category:**
  if (/^\|/.test(q)) return false;                     // table rows
  if (/^(Category|Timestamp|Emotional|Tone|Stated|Workaround|Follow-up|Response Summary|Signal)\b/i.test(q)) return false;
  if (/^\[no timestamp/.test(q)) return false;         // timestamp placeholders
  if (/^-\s+(Clear|Decisive|Frustrat|Relief|Emphasis|Genuine)/i.test(q)) return false; // tone bullets
  if (/^#{1,3}\s|^---$|^\*{3,}$/.test(q)) return false; // separators
  // Reject interviewer questions (start with question words + end with ?)
  if (/^(Can you|What|Which|How|Why|Where|When|Could|Would|Should|Do you|Tell me|Walk me|Describe)\b.*\?$/i.test(q)) return false;
  return true;
}

function extractTopQuotes(content: string): { text: string; context: string }[] {
  const topQuotes: { text: string; context: string }[] = [];
  const section = content.match(
    /## Notable Quotes[\s\S]*?\n([\s\S]*?)(?=\n---|\n## (?!Notable)|$)/i
  );
  if (!section) return topQuotes;

  // Match blockquote pairs: > "quote" [timestamp] \n > — Speaker, on context
  const lines = section[1].split("\n");
  let i = 0;
  while (i < lines.length) {
    const quoteLine = lines[i].match(/^>\s*["""\u201C](.+?)["""\u201D]\s*(?:\[.*?\])?\s*$/);
    if (quoteLine) {
      const text = quoteLine[1].trim();
      let context = "";
      // Next line may be attribution: > — Name, on topic
      if (i + 1 < lines.length) {
        const attrLine = lines[i + 1].match(/^>\s*[—\u2014-]+\s*(.+)/);
        if (attrLine) {
          const onMatch = attrLine[1].match(/,\s*on\s+(.+)/i);
          context = onMatch ? onMatch[1].trim() : attrLine[1].trim();
          // Strip markdown links and URLs from context
          context = context
            .replace(/\s*\[\d+\]\(https?:\/\/[^)]*\)/g, "")
            .replace(/\s*https?:\/\/\S+/g, "")
            .replace(/\s*\[.*?\]\(.*?\)/g, "")
            .replace(/\s*\(.*?Q\d+\).*$/i, "")
            .trim();
          i++;
        }
      }
      topQuotes.push({ text, context });
    }
    i++;
  }
  return topQuotes;
}

function extractQuotes(content: string): string[] {
  const quotes: string[] = [];

  // Limit extraction to Q&A, Verbatims, and Notable Quotes sections
  // Strip out structural sections that contain non-verbatim quoted text
  const stripped = content
    .replace(/## Jobs to Be Done[\s\S]*?(?=\n## (?!Jobs)|$)/gi, "")
    .replace(/## All Verbatims Index[\s\S]*?(?=\n## (?!All)|$)/gi, "")
    .replace(/## Top Themes[\s\S]*?(?=\n## |$)/gi, "")
    .replace(/## Recurring Themes[\s\S]*?(?=\n## (?!Recurring)|$)/gi, "")
    .replace(/## Behavioral Observations[\s\S]*?(?=\n## |$)/gi, "")
    .replace(/## Validation Checklist[\s\S]*?(?=\n## |$)/gi, "");

  // Match blockquotes — primary source, preserves timestamps and context
  const blockquoteMatches = stripped.match(/^>\s*["""]?(.+?)["""]?\s*$/gm);
  if (blockquoteMatches) {
    quotes.push(
      ...blockquoteMatches.map((q) =>
        q.replace(/^>\s*["""]?/, "").replace(/["""]?\s*$/, "").replace(/^["""]|["""]$/g, "")
      )
    );
  }
  // Match bullet-dash verbatims: - "quote text" [timestamp] — Speaker
  const bulletMatches = stripped.match(
    /^-\s+["""\u201C]([^"""\u201D]{15,})["""\u201D]\s*(?:\[.*?\])?\s*(?:[—\u2014].*)?$/gm
  );
  if (bulletMatches) {
    for (const line of bulletMatches) {
      const m = line.match(
        /^-\s+["""\u201C]([^"""\u201D]+)["""\u201D]\s*(\[.*?\])?\s*(?:[—\u2014].*)?$/
      );
      if (m) {
        const text = m[2] ? `${m[1]} ${m[2]}` : m[1];
        const alreadyCaptured = quotes.some(
          (existing) => existing.includes(m[1]) || m[1].includes(existing)
        );
        if (!alreadyCaptured) quotes.push(text);
      }
    }
  }
  // Match inline-quoted text only as fallback (skip if already captured via blockquote)
  const inlineMatches = stripped.match(/"([^"]{20,})"/g);
  if (inlineMatches) {
    const inlineQuotes = inlineMatches.map((q) => q.replace(/^"|"$/g, ""));
    for (const iq of inlineQuotes) {
      const alreadyCaptured = quotes.some(
        (existing) => existing.includes(iq) || iq.includes(existing)
      );
      if (!alreadyCaptured) quotes.push(iq);
    }
  }
  // Match curly/smart-quoted text only as fallback
  const curlyMatches = stripped.match(/\u201C([^\u201D]{20,})\u201D/g);
  if (curlyMatches) {
    const curlyQuotes = curlyMatches.map((q) => q.replace(/^\u201C|\u201D$/g, ""));
    for (const cq of curlyQuotes) {
      const alreadyCaptured = quotes.some(
        (existing) => existing.includes(cq) || cq.includes(existing)
      );
      if (!alreadyCaptured) quotes.push(cq);
    }
  }
  const cleaned = quotes.map(cleanQuote).filter(isValidQuote);
  // Deduplicate — remove quotes that are substrings of others
  const unique: string[] = [];
  for (const q of cleaned) {
    const isDup = unique.some(
      (existing) => existing.includes(q) || q.includes(existing)
    );
    if (!isDup) unique.push(q);
  }
  return unique;
}

function isDirectQuote(text: string): boolean {
  const t = text.trim();
  return (
    (t.startsWith('"') && t.includes('"')) ||
    (t.startsWith('\u201C') && t.includes('\u201D')) ||
    (t.startsWith("'") && t.lastIndexOf("'") > 0)
  );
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

  // Extract bullet points containing pain-related keywords — only direct quotes
  const bulletPains = content.match(/^[-*]\s+(.+(?:issue|problem|pain|friction|blocker|fail|broken|down|stuck|delay|slow|manual).+)$/gim);
  if (bulletPains) {
    pains.push(...bulletPains.map((b) => b.replace(/^[-*]\s+/, "").trim()));
  }

  // Filter to only keep direct quotes — remove noise like bold labels,
  // emotional tone descriptions, category tags, timestamps, and short fragments
  return [...new Set(pains)].filter((p) => {
    // Reject markdown formatting noise
    if (/^\*\*/.test(p)) return false;
    // Reject emotional tone / behavioral observations
    if (/^(Emphasis|Category|Timestamp|Emotional|Tone|Simple|Infra|Participant)\b/i.test(p)) return false;
    // Reject follow-up questions
    if (/^(What|Which|How|Why|Where|When|Can|Could|Would|Should|Do|Does|Is|Are)\b.*\?$/.test(p)) return false;
    // Reject descriptions that don't contain quoted speech
    if (!/["'\u201C\u201D]/.test(p) && p.length < 40) return false;
    // Must contain a quoted word/phrase or have attribution (— Speaker)
    if (isDirectQuote(p)) return true;
    if (/["'\u201C\u201D]/.test(p)) return true;
    if (/[\u2014—-]+\s*\w/.test(p)) return true;
    // Keep longer substantive descriptions of concrete problems
    if (p.length >= 40 && !/spoke|emphasized|tone|emotion|body language/i.test(p)) return true;
    return false;
  });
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

function loadMarkdownFiles(
  dir: string,
  sourceType: Interview["sourceType"],
  study: string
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
      role: extractRole(content),
      team: extractTeam(content),
      date: extractDate(content),
      content,
      painPoints: extractPainPoints(content),
      quotes: extractQuotes(content),
      topQuotes: extractTopQuotes(content),
      jtbds: extractJTBDs(content, participant),
      sections: extractSections(content),
      sourceType,
      study,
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

  if (!fs.existsSync(INTERVIEWS_DIR)) return interviews;

  // Load top-level .md files as study "default"
  interviews.push(...loadMarkdownFiles(INTERVIEWS_DIR, "interview", "default"));

  // Auto-discover subfolders (shallow, 1 level only)
  const SKIP_FOLDERS = new Set(['Prompts', 'prompts', 'demo', 'marvin', 'executive-summaries']);
  const entries = fs.readdirSync(INTERVIEWS_DIR, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    if (SKIP_FOLDERS.has(entry.name)) continue;

    const subDir = path.join(INTERVIEWS_DIR, entry.name);
    const sourceType: Interview["sourceType"] =
      entry.name === "teamschats" ? "teams-chat" : "interview";
    interviews.push(...loadMarkdownFiles(subDir, sourceType, entry.name));
  }

  return interviews;
}

let _cachedStudies: string[] | null = null;

export function getStudies(): string[] {
  if (_cachedStudies) return _cachedStudies;
  const interviews = loadInterviews();
  const studySet = new Set(interviews.map((i) => i.study));
  const sorted = [...studySet].filter((s) => s !== "default").sort();
  if (studySet.has("default")) sorted.unshift("default");
  _cachedStudies = sorted;
  return sorted;
}

// --- Dynamic theme discovery ---

const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "of", "in", "to", "for", "is", "it",
  "by", "on", "at", "as", "from", "with", "like", "but", "not", "no",
  "be", "been", "being", "was", "were", "are", "has", "had", "have",
  "do", "does", "did", "during", "between", "about", "than", "its",
  "mentioned", "multiple", "times", "need", "lack", "high", "low",
  "over", "training",
]);

function tokenize(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/[&/\\#+()$~%.'"!:*?,<>{}[\]—–-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

// Two words are similar if they share a common prefix
// covering at least 70% of the shorter word (min 5 chars).
// This catches tool/tooling, document/documentation but not
// overwhelm/over, instability/unpredictability, or simple/complexity.
function wordsSimilar(a: string, b: string): boolean {
  if (a === b) return true;
  const minLen = Math.min(a.length, b.length);
  if (minLen < 5) return false;
  const threshold = Math.max(5, Math.ceil(minLen * 0.7));
  let prefixLen = 0;
  while (prefixLen < minLen && a[prefixLen] === b[prefixLen]) prefixLen++;
  return prefixLen >= threshold;
}

function themeSimilarity(tokensA: string[], tokensB: string[]): number {
  if (tokensA.length === 0 || tokensB.length === 0) return 0;
  let matches = 0;
  for (const a of tokensA) {
    for (const b of tokensB) {
      if (wordsSimilar(a, b)) {
        matches++;
        break;
      }
    }
  }
  return matches / Math.min(tokensA.length, tokensB.length);
}

function extractDeclaredThemes(content: string): string[] {
  const themes: string[] = [];
  // Format: ### Theme: Name  or  ### Theme N: Name
  const themeMatches = content.matchAll(
    /###\s+Theme(?:\s+\d+)?[:\s]+(.+)/gi
  );
  for (const m of themeMatches) {
    const name = m[1].trim().replace(/\*\*/g, "");
    if (name) themes.push(name);
  }
  // Format: ## Key Themes / ## Top Themes with numbered bold items
  const keySection = content.match(
    /##\s+(?:Key|Top)\s+Themes.*?\n([\s\S]*?)(?=\n##\s|$)/i
  );
  if (keySection) {
    const items = keySection[1].matchAll(/\d+\.\s+\*\*(.+?)\*\*/g);
    for (const m of items) themes.push(m[1].trim());
  }
  // Format: **Blocker Type:** values from Teams chat summaries (superprompt output)
  if (themes.length === 0) {
    const blockerTypes = content.matchAll(
      /\*\*Blocker Type:\*\*\s*(.+)/gi
    );
    const seen = new Set<string>();
    for (const m of blockerTypes) {
      const val = m[1].trim();
      if (val && val !== "Other" && !seen.has(val)) {
        seen.add(val);
        themes.push(val);
      }
    }
  }
  return themes;
}

// Build a dynamic theme keyword map from declared themes across all interviews
export function buildThemeKeywords(
  interviews: Interview[]
): Record<string, string[]> {
  // Collect all declared themes with their frequency
  const themeFreq = new Map<string, number>();
  const themeTokens = new Map<string, string[]>();

  for (const interview of interviews) {
    for (const name of extractDeclaredThemes(interview.content)) {
      themeFreq.set(name, (themeFreq.get(name) || 0) + 1);
      if (!themeTokens.has(name)) themeTokens.set(name, tokenize(name));
    }
  }

  if (themeFreq.size === 0) return {};

  // Merge similar themes using union-find
  const names = [...themeFreq.keys()];
  const parent = new Map<string, string>();
  names.forEach((n) => parent.set(n, n));

  function find(x: string): string {
    while (parent.get(x) !== x) x = parent.get(x)!;
    return x;
  }
  function union(a: string, b: string) {
    const ra = find(a),
      rb = find(b);
    if (ra === rb) return;
    // Keep the more frequent name as the canonical root
    if ((themeFreq.get(ra) || 0) >= (themeFreq.get(rb) || 0)) {
      parent.set(rb, ra);
    } else {
      parent.set(ra, rb);
    }
  }

  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      if (
        themeSimilarity(themeTokens.get(names[i])!, themeTokens.get(names[j])!) >= 0.5
      ) {
        union(names[i], names[j]);
      }
    }
  }

  // Build groups and merge keywords
  const groups = new Map<string, Set<string>>();
  for (const name of names) {
    const root = find(name);
    if (!groups.has(root)) groups.set(root, new Set());
    for (const tok of themeTokens.get(name)!) {
      groups.get(root)!.add(tok);
    }
  }

  const result: Record<string, string[]> = {};
  for (const [canonical, kws] of groups) {
    result[canonical] = expandKeywords([...kws]);
  }
  return result;
}

// Expand keywords with closely related word forms so that e.g.
// "instability" also catches "unreliable" and "unstable" in quotes.
const KEYWORD_SYNONYMS: Record<string, string[]> = {
  instability: ["unreliable", "unstable", "flaky", "brittle"],
  fragmentation: ["fragmented", "scattered", "siloed"],
  scarcity: ["scarce", "shortage", "insufficient"],
  anxiety: ["stress", "worried", "anxious", "pressure"],
  overwhelm: ["overwhelming", "overwhelmed", "daunting"],
  contention: ["competing", "contend", "争"],
  gaps: ["missing", "absent", "gap"],
  complexity: ["complicated", "convoluted"],
  observability: ["visibility", "monitoring", "telemetry"],
  breakdown: ["broken", "crashing", "crash"],
  workflow: ["multi-step", "workaround", "manual process"],
  tooling: ["tool", "tools", "recipe", "CLI", "interface", "dashboard", "UI"],
  pipeline: ["script", "command", "automation"],
};

function expandKeywords(keywords: string[]): string[] {
  const expanded = new Set(keywords);
  for (const kw of keywords) {
    const syns = KEYWORD_SYNONYMS[kw];
    if (syns) syns.forEach((s) => expanded.add(s));
  }
  return [...expanded];
}

// Detect whether a quote expresses pain, friction, or frustration rather than
// being a neutral factual statement. This prevents purely descriptive quotes
// like "we use framework X for training" from being assigned to pain themes.
const PAIN_SIGNALS = /\b(pain|hard|difficult|slow|frustrat|confus|overwhelm|problem|issue|broke|break|fail|wrong|miss|lack|wait|block|stuck|bottleneck|struggle|annoy|painful|tedious|unclear|complicat|complex|mess|hack|workaround|manual|scar|afraid|risk|waste|lost|burden|overhead|terrible|horrible|awful|cumbersome|clunky|brittle|fragile|unreliable|inconsisten|impossible|nightmare|took|hours|days|weeks|wish|should be|expected|surprised|figure out|end up|ends up|ended up|had to|start over|try again|give up|every ?time|again and again|over and over|not (?:really|great|good|ideal|easy|clear|obvious|straightforward|intuitive|work)|don'?t (?:know|understand|have)|can'?t|couldn'?t|wasn'?t|doesn'?t work|no (?:way|idea|clue|doc)|a lot of|too (?:much|many|long|hard)|big (?:deal|problem|bottleneck)|kind of (?:a )?(?:mess|pain|nightmare)|pretty (?:bad|rough|painful)|hate|broken|missed|missing|frustrated|frustrating|confused|confusing|complicated|inconsistent|annoying|failing|wasted|struggling|never (?:work|get|know|had|seen)|rarely|by accident|black hole|stop complain|get used to|just deal|0%|zero (?:percent|consistency))/i;

function quoteShowsPain(lowerQuote: string): boolean {
  // All quotes must contain an actual pain signal — short quotes are not
  // automatically pain-relevant (Counter-Analyst: <100 chars auto-flag
  // was over-flagging neutral statements like tool names or descriptions).
  return PAIN_SIGNALS.test(lowerQuote);
}

export function extractThemes(interviews: Interview[]): PainTheme[] {
  const dynamicKeywords = buildThemeKeywords(interviews);
  const themeMap = new Map<
    string,
    {
      keywords: string[];
      participants: Set<string>;
      quotes: { text: string; participant: string }[];
    }
  >();

  for (const interview of interviews) {
    const lowerContent = interview.content.toLowerCase();
    const declared = extractDeclaredThemes(interview.content);

    for (const [theme, keywords] of Object.entries(dynamicKeywords)) {
      // Check if interview explicitly declared this theme (or a similar one)
      const declaredMatch = declared.some((dt) => {
        const dtTokens = tokenize(dt);
        const themeTokens = tokenize(theme);
        return themeSimilarity(dtTokens, themeTokens) >= 0.5;
      });

      // Or check keyword match in full content
      const keywordMatch = keywords.some((kw) =>
        new RegExp(`\\b${kw}`, "i").test(lowerContent)
      );

      if (declaredMatch || keywordMatch) {
        if (!themeMap.has(theme)) {
          themeMap.set(theme, { keywords, participants: new Set(), quotes: [] });
        }
        const entry = themeMap.get(theme)!;
        entry.participants.add(interview.participant);

        // Require quotes to be genuinely relevant:
        // A quote must show a pain signal AND match at least 1 keyword.
        // When the interview explicitly declares this theme, we also check
        // a ±300 char context window around the quote (captures the Q&A
        // section heading). For keyword-only matches, require the keyword
        // directly in the quote text to prevent over-matching.
        for (const quote of interview.quotes) {
          const lowerQuote = quote.toLowerCase();
          const hasKeywordInQuote = keywords.some((kw) =>
            new RegExp(`\\b${kw}`, "i").test(lowerQuote)
          );
          let hasKeywordInContext = false;
          if (!hasKeywordInQuote && declaredMatch) {
            const snippet = lowerQuote.substring(0, Math.min(50, lowerQuote.length));
            const quoteIdx = lowerContent.indexOf(snippet);
            if (quoteIdx >= 0) {
              const ctxStart = Math.max(0, quoteIdx - 300);
              const ctxEnd = Math.min(lowerContent.length, quoteIdx + lowerQuote.length + 300);
              const ctx = lowerContent.substring(ctxStart, ctxEnd);
              hasKeywordInContext = keywords.some((kw) =>
                new RegExp(`\\b${kw}`, "i").test(ctx)
              );
            }
          }
          if ((hasKeywordInQuote || hasKeywordInContext) && quoteShowsPain(lowerQuote)) {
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
      keywords: data.keywords,
      participants: [...data.participants],
      quotes: data.quotes.filter(
        (q, i, arr) => arr.findIndex((a) => a.text === q.text) === i
      ),
      severity:
        ratio >= 0.6 ? "blocker" : ratio >= 0.3 ? "friction" : "paper-cut",
      count: data.participants.size,
    });
  }

  // Deduplicate quotes across themes: only dedup when the two themes share
  // significant keyword overlap (>30%). This prevents the same GPU quote from
  // appearing in 3 GPU sub-themes, while allowing a quote to correctly appear
  // in genuinely unrelated themes (e.g. a GPU allocation quote won't be stolen
  // by "OSB Usability Breakdown" just because the word "broken" appears).
  const themeKeywordSets = new Map<string, Set<string>>();
  for (const t of themes) {
    themeKeywordSets.set(t.theme, new Set(t.keywords));
  }

  function themesOverlap(a: string, b: string): boolean {
    const setA = themeKeywordSets.get(a);
    const setB = themeKeywordSets.get(b);
    if (!setA || !setB) return false;
    let overlap = 0;
    for (const kw of setA) if (setB.has(kw)) overlap++;
    const minLen = Math.min(setA.size, setB.size);
    return minLen > 0 && overlap / minLen > 0.3;
  }

  // For each quote, collect all themes it appears in
  const quoteThemes = new Map<string, string[]>();
  for (const t of themes) {
    for (const q of t.quotes) {
      const key = `${q.participant}::${q.text}`;
      if (!quoteThemes.has(key)) quoteThemes.set(key, []);
      quoteThemes.get(key)!.push(t.theme);
    }
  }

  // For quotes appearing in multiple overlapping themes, keep only in the
  // one with the most participants (most broadly relevant).
  const quoteRemovals = new Set<string>(); // "theme::participant::text"
  for (const [key, themeNames] of quoteThemes) {
    if (themeNames.length <= 1) continue;
    // Group overlapping themes
    for (let i = 0; i < themeNames.length; i++) {
      for (let j = i + 1; j < themeNames.length; j++) {
        if (!themesOverlap(themeNames[i], themeNames[j])) continue;
        // These two themes overlap — keep quote in the one with more participants
        const ti = themes.find(t => t.theme === themeNames[i])!;
        const tj = themes.find(t => t.theme === themeNames[j])!;
        const loser = ti.count >= tj.count ? themeNames[j] : themeNames[i];
        quoteRemovals.add(`${loser}::${key}`);
      }
    }
  }

  for (const t of themes) {
    t.quotes = t.quotes.filter((q) => {
      const removalKey = `${t.theme}::${q.participant}::${q.text}`;
      return !quoteRemovals.has(removalKey);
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
