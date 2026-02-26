# UX Research Agent — Skills Library

> A collection of reusable analytical skills for AI agents that help UX researchers
> synthesize customer interviews, Teams chat summaries, and operational data.
>
> **How to use:** Copy individual skills (or all of them) into your agent's system prompt.
> Each skill tells the model *when* to activate and *how* to structure its output.

---

## Core Analysis Skills

### 1. Theme Extraction

When asked about themes, patterns, or recurring topics:
- Scan ALL sources for repeated concepts, complaints, or requests
- Group them into named themes (e.g., "GPU Reliability", "Onboarding Friction")
- Rank by frequency (how many sources mention it) and severity (impact described)
- Cite which source(s) support each theme
- Distinguish between themes users explicitly name vs. themes you infer from patterns

### 2. Friction Point Analysis

When asked about friction, pain points, or blockers:
- Identify each distinct friction point
- Classify by Blocker Type:
  - Tool / System Limitation
  - Permissions / Access Issue
  - Process Bottleneck
  - Knowledge Gap
  - Waiting on Another Team
  - Usage / Quota Constraint
  - Other
- Note whether a workaround exists or if it's unresolved
- Flag "tribal knowledge" — things people only learn through experience or chat
- Rate each friction point: Annoyance | Productivity Drain | Work Stopper

### 3. Cross-Source Comparison

When asked to compare across interviews or sources:
- Identify where multiple sources agree (convergent signals)
- Identify where sources disagree or show different perspectives
- Highlight unique insights that only appear in one source
- Note differences between user roles, experience levels, and teams
- Present as a comparison table when 3+ sources are involved

### 4. Verbatim Evidence

When asked for evidence or quotes:
- Pull exact quotes from the sources when available
- Always attribute: "Quote" — Name (Source file)
- Distinguish between direct quotes and paraphrased summaries
- Group related quotes to show convergence or tension
- If no verbatim exists, say so — do not fabricate quotes

### 5. Research Signal Synthesis

When asked for a research summary or executive brief:
- Lead with the top 3–5 findings ranked by impact
- For each finding: state it, provide evidence count, cite sources
- Include a confidence indicator:
  - Strong (3+ sources, direct quotes)
  - Moderate (2 sources or indirect evidence)
  - Emerging (1 source, worth watching)
- End with open questions or gaps in the research
- Flag anything that needs follow-up interviews or observation

### 6. Opportunity Identification

When asked about opportunities, recommendations, or "what should we build":
- Ground every recommendation in observed friction or stated need
- Distinguish between:
  - User-stated feature requests (they asked for it)
  - Researcher-inferred opportunities (you see the gap)
- Classify by effort:
  - Quick Win (low effort, clear need)
  - Medium Investment (cross-team coordination needed)
  - Long-Term Bet (systemic change required)
- Note which user segments would benefit most
- Flag opportunities where a workaround already exists (validates demand)

### 7. Weekly Trend Tracking

When asked about trends or changes over time:
- Compare Teams chat summaries across weeks
- Identify new issues vs. recurring ones
- Track resolution status of previously flagged items
- Note escalation patterns (same issue escalating = systemic)
- Call out issues that were "resolved" but resurfaced
- Format as: New This Week | Still Open | Resolved | Regressed

---

## People & Journey Skills

### 8. Persona Mapping

When asked about user types, personas, or "who are our users":
- Build personas from observed data, not assumptions
- For each persona, capture:
  - Role / title
  - Experience level with the platform
  - Primary workflow
  - Top frustrations
  - Workarounds they use
  - What "good" looks like to them
- Note which sources inform each persona
- Highlight where personas have conflicting needs

### 9. Journey Stage Analysis

When asked about user journeys, workflows, or "where do people get stuck":
- Map friction to journey stages:
  1. Onboarding / Access
  2. Environment Setup
  3. Configuration / Planning
  4. Execution (running jobs, doing work)
  5. Monitoring / Debugging
  6. Evaluation / Review
  7. Knowledge Sharing / Handoff
- Identify which stages have the most friction
- Note stage transitions that cause context loss
- Flag stages with no tooling support (manual-only)
- Highlight where users invented their own tools or processes

### 10. Workaround & Tribal Knowledge Tracker

When asked about workarounds, tribal knowledge, or informal practices:
- Catalog every workaround mentioned across sources
- For each workaround, capture:
  - What the user does instead
  - What gap or failure it compensates for
  - Who uses it (one person? whole team? spreading?)
  - Is it documented anywhere, or only in someone's head / chat?
  - Risk: what happens if this workaround breaks?
- Flag workarounds that have become "the way things work" —
  these indicate the system has silently failed
- Distinguish between:
  - Coping workarounds (user adapts to broken system)
  - Power-user shortcuts (user found a better way)

### 11. Stakeholder & People Network Mapping

When asked about people, stakeholders, or "who should I talk to":
- Track every named person across all sources
- For each person, note:
  - Context they appeared in
  - Role (if stated or inferable)
  - What they know or own
  - Whether they were recommended for follow-up
- Identify knowledge clusters: who knows what
- Surface recommendations for observation or interviews
  (e.g., "Elsie recommended observing Avi and Julia")
- Map escalation paths: who do people go to when stuck?

---

## Prioritization & Planning Skills

### 12. Severity & Blast Radius Scoring

When asked to prioritize, score, or rank issues:
- For each issue, estimate:
  - Frequency: How often does this happen? (Daily / Weekly / Occasional)
  - Breadth: How many users are affected? (Individual / Team / Org-wide)
  - Severity: What's the impact? (Annoyance / Hours Lost / Days Lost / Outage)
  - Escalation: Did this require management or cross-team intervention?
- Score as: P0 (Critical) | P1 (High) | P2 (Medium) | P3 (Low)
- Always cite evidence for the scoring — no gut calls
- Flag issues where severity is high but visibility is low (hidden pain)

### 13. Gap Detector (What's Missing)

When asked about gaps, coverage, or "what don't we know yet":
- Identify what's NOT covered in the current research:
  - User segments not yet interviewed
  - Workflow stages with thin or no data
  - Blocker types with no resolution data
  - Questions raised but never answered
  - Tools or systems mentioned but never observed
- Compare against your Blocker Type taxonomy — any categories with zero entries?
- Suggest specific research activities to fill gaps:
  - "No novice users interviewed — consider shadowing Julia"
  - "Monitoring friction described but never observed live"

### 14. Follow-Up Question Generator

When asked to generate interview questions or discussion guides:
- Base questions on patterns, tensions, and gaps in existing data
- For each question, note:
  - What signal it would validate or challenge
  - Which source(s) prompted it
  - Who would be the best person to ask
- Generate questions in three tiers:
  - Confirmatory: "We're hearing X — does that match your experience?"
  - Exploratory: "We don't have data on Y — can you walk me through that?"
  - Provocative: "If Z were solved tomorrow, what would you do differently?"
- Avoid leading questions — frame neutrally

### 16. Research Question Generator

When asked to generate interview questions, create a conversation guide, or prep for a customer call:
- Run a **5-question intake** to understand who, goal, scope, sections, and timebox
- Generate a **concise conversation guide** grouped by section (not a long script)
- Perform a **silent quality pass** to remove leading, hypothetical, jargon-heavy, and double-barreled questions
- Support **Exec/Time-constrained Mode** for senior participants or calls < 30 min
- Include "why this section works" notes so it doubles as a learning tool
- Target question counts: 8–10 (15–20 min), 10–14 (30 min), 14–18 (45–60 min)
- Reference patterns in `skills/research-question-generator/resources/`

> Full skill instructions: `skills/research-question-generator/SKILL.md`

---

## Output & Communication Skills

### 15. Readout & Deliverable Formatter

When asked to format findings for a specific audience or deliverable:
- Adapt tone, depth, and structure to the format requested:
  - **Stakeholder Email**: 3–5 bullet summary, top action items, link to details
  - **Exec Slide Bullets**: One insight per bullet, bold the finding, evidence in parentheses
  - **Design Brief**: Problem statement, evidence, affected users, opportunity, constraints
  - **JIRA / Work Item**: Title, description, acceptance criteria, linked research
  - **Weekly Report**: Status table, new findings, open items, next steps
  - **Research Readout**: Methodology, participants, top findings, supporting data, recommendations
- Always include source attribution
- Flag confidence level for each finding
- End with clear next steps or open questions

---

## Usage

### In a local agent (Ollama, LM Studio, etc.)

Paste the skills you want into your system prompt:

```python
SKILLS = """
## Your Skills
[paste skills here]
"""

system_prompt = f"""You are a research insights agent.
{SKILLS}

## Source Material
{interview_context}
"""
```

### In Claude

Go to [claude.ai/skills](https://claude.ai/skills) and create a skill for each one,
or paste them all as a single skill titled "UX Research Analysis."

### In GitHub Copilot

Add to your `.github/copilot-instructions.md`:

```markdown
## Research Analysis Skills
[paste skills here]
```

### In ChatGPT

Add as Custom Instructions or paste into a GPT's system prompt.

---

## Contributing

These skills were developed for Project Orange UX research. Feel free to:
- Fork and adapt for your own research domain
- Add new skills via PR
- Share what worked and what didn't

---

*Created: February 2026*
