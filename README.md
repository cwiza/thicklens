# ThickLens — UX Research Command Center

An AI-powered research platform that turns customer interview summaries into actionable UX insights. Drop markdown files into a folder, get a live dashboard with themes, evidence, and ranked opportunities. No database required.

Built with Brady Gaster's  [Squad](https://github.com/bradygaster/squad) for multi-agent analysis and Next.js for the research dashboard.

---

## Who Is This For?

- **PMs and designers** running customer discovery or workflow research
- **UX researchers** who want a lightweight way to synthesize interview data
- **Anyone** who has interview notes in markdown and wants to find patterns fast

---

## Prerequisites

| Tool | Required For | Install |
|------|-------------|---------|
| **Node.js 18+** | Dashboard | [nodejs.org](https://nodejs.org) |
| **npm** | Dashboard dependencies | Comes with Node.js |
| **Python 3.10+** | Chat agent (optional) | [python.org](https://python.org) |
| **GitHub Copilot CLI** | Squad agents (optional) | [docs](https://docs.github.com/en/copilot/github-copilot-in-the-cli) |
| **GitHub PAT** | Chat agent & Squad | [Create token](https://github.com/settings/tokens) — needs no special scopes |

---

## Quick Start (5 minutes)

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/ThickLens.git
cd ThickLens/dashboard
npm install
```

### 2. Try with demo data

The repo includes 3 sample interviews in `interviews/demo/` so you can see the dashboard immediately:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you should see the demo interviews, themes, and evidence.

### 3. Add your own interviews

Place `.md` files in the `interviews/` folder (one per participant) and refresh the page. The dashboard picks them up automatically.

> **Privacy note:** Files in `interviews/` are git-ignored by default to protect participant data. Only `interviews/demo/` and `interviews/Prompts/` are committed.

---

## Interview Format

The dashboard parses your markdown files automatically. For best results, use this structure:

```markdown
# Interview Summary: [Role] — [Topic] ([Participant Name])

## Metadata
- **Date:** 2025-03-15
- **Interviewer:** Your Name
- **Participant Name:** Jane Smith
- **Participant Role:** Senior Engineer
- **Duration:** ~45 minutes

---

## Questions & Responses

### Q1: "Your question here"
**Category:** Onboarding / Workflow / Pain Points

**Response Summary:**
Brief summary of what the participant said.

**Key Points:**
- First key point
- Second key point

**Participant Verbatims:**
> "Exact quote from the participant." [timestamp if available]

> "Another quote." [timestamp if available]

**Stated Challenges:** What they said was hard
**Workarounds:** What they do instead

---

## Jobs to Be Done (JTBD)

| # | Job Statement | Evidence |
|---|--------------|----------|
| 1 | When [situation], I want [action], so I can [outcome]. | Q1: "supporting quote" |

---

## Recurring Themes

### Theme: Theme Name Here
**Participant Emphasis:** High / Medium / Low
**Occurrences:** Q1, Q3, Q5

---

## Notable Quotes

> "The most impactful quote from this interview."
> — Participant Name, on topic
```

**What the dashboard extracts:**
- **Participant name** from Metadata or filename
- **Date** from the `**Date:**` field
- **Quotes** from blockquotes (`>`) in Q&A sections
- **Pain points** from bullet lists under pain/friction headings
- **Themes** from `### Theme:` headings across all interviews
- **Jobs to Be Done** from JTBD tables

> **Tip:** You don't need every section. The parser is flexible — even a file with just quotes and themes will work.

---

## What's Inside

### 📊 Research Dashboard (`dashboard/`)

| Page | What It Shows |
|------|--------------|
| **Overview** | Source count, top themes, interview table |
| **Theme Heatmap** | Pain points × participants matrix with severity |
| **Evidence Explorer** | Verbatim quotes and pain points per theme |
| **Opportunities** | Ranked UX opportunities (Quick Wins / High-Impact / Long-Term) |
| **Hypotheses** | Testable hypotheses generated from themes |
| **Design Ideas** | Research-backed design exploration opportunities |
| **Interviews** | Individual interview deep-dives |
| **Presentation** | Speaker scripts for research presentations |
| **UX Insights** | Cross-cutting design implications |

### 🤖 Squad Research Team (`.ai-team/`)

A custom team of AI agents (requires [GitHub Copilot CLI](https://docs.github.com/en/copilot/github-copilot-in-the-cli)):

| Agent | What It Does |
|-------|-------------|
| **Pain Analyst** | Clusters pain points by frequency/severity, cites evidence |
| **Journey Mapper** | Synthesizes user workflows, flags friction and context switches |
| **Opportunity Ranker** | Cross-references pains into a prioritized opportunity list |
| **Counter-Analyst** | Devil's advocate — challenges assumptions, flags weak evidence, surfaces alternative interpretations |
| **Scribe** | Logs sessions and merges decisions (silent) |

```bash
copilot
# Select Squad from /agents, then try:
# "Team, analyze all interviews and surface UX opportunities."
# "What are the top pain points across all interviews?"
```

### 🎯 Skills (`skills/`)

Reusable AI skills you can copy into any agent or Copilot Chat session:

- **Research Question Generator** — Guided intake → concise interview guide with neutral, unbiased questions. Great for preparing customer conversations.

Additional skills (like theme extraction, friction analysis, JTBD synthesis) may be stored locally but are not included in this public repository.

### 💬 Chat Agent (`agent.py`, optional)

An interactive terminal agent for asking questions about your research data.

```bash
# Set up
echo "GITHUB_TOKEN=ghp_your_token_here" > .env
pip install -r requirements.txt

# Run
python agent.py
```

---

## Adding New Interviews

Drop `.md` files into `interviews/` and:

| Component | What to Do |
|-----------|-----------|
| **Dashboard** | Refresh the page — data updates automatically |
| **Squad agents** | They read new files on next run |
| **Chat agent** | Restart to pick up new files |

### Organizing by Study

You can organize interviews into **studies** — just create subfolders inside `interviews/`:

```
interviews/
├── demo/              # Sample study (included in repo)
├── my-research-q1/    # Your Q1 research study
├── usability-test/    # A usability test study
└── my-interview.md    # Top-level files appear in "default" study
```

The dashboard automatically discovers subfolders and lets you filter by study. You can view one study at a time or look across all of them.

You can also add **Teams chat summaries** to `interviews/teamschats/` — they'll appear with a "Teams" badge in the dashboard.

---

## Project Structure

```
├── interviews/               # Your interview markdown files (git-ignored)
│   ├── demo/                 # Sample interviews to get started
│   ├── Prompts/              # Formatting prompts (committed)
│   └── teamschats/           # Teams chat summaries (optional)
├── dashboard/                # Next.js research dashboard
│   └── src/
│       ├── app/              # Pages: overview, themes, evidence, etc.
│       └── lib/interviews.ts # Interview parser & theme extractor
├── skills/                   # Reusable AI skills
│   └── research-question-generator/
├── .ai-team/                 # Squad agent team config
├── agent.py                  # Interactive chat agent (optional)
├── project-spec-template.md  # Discovery project spec template
├── requirements.txt          # Python dependencies
└── .env                      # Your GitHub token (git-ignored)
```

## Tech Stack

- **Dashboard**: Next.js 16 + Tailwind CSS — reads markdown, no database
- **Squad**: [bradygaster/squad](https://github.com/bradygaster/squad) — multi-agent AI team
- **Chat Agent**: Python + Microsoft Agent Framework + GPT-4o via GitHub Models
- **Data**: Markdown files in a folder — that's it

---

## FAQ

**Can I use this without Squad or the chat agent?**
Yes. The dashboard works standalone — just add markdown files and run `npm run dev`.

**How do I get interview summaries into this format?**
You can write them by hand, or paste a transcript into Copilot Chat and ask it to format it using the template above. The `interviews/Prompts/` folder contains ready-made prompts:
- `interprompt` — Converts a video/audio transcript into the full structured interview format
- `teamsprompt` — Formats Teams chat summaries
- `Superprompt` — Advanced prompt for comprehensive analysis

**Does this work with other research besides interviews?**
Yes — any markdown with quotes, themes, and structured sections will be parsed. Teams chat summaries, usability test notes, and support ticket analyses all work.

**How do I deploy the dashboard?**
Run `npm run build` in the `dashboard/` folder. The output is a static site you can host anywhere (Azure Static Web Apps, GitHub Pages, Vercel, etc.). A `staticwebapp.config.json` is included for Azure.

---

## Importing Interview Data

### Using Marvin

[Marvin](https://www.askmarvin.ai/) is a qualitative research analysis tool for coding and tagging interview data. It provides structured theme extraction and verbatim organization.

**Workflow:**
1. Conduct your interview → Import/transcribe in Marvin → Tag themes and codes
2. Export summary from Marvin
3. Copy into a new `.md` file in `interviews/{your-study}/`
4. Format using the interview template above (or use the Prompts in `interviews/Prompts/`)

**Key benefits:**
- Marvin's tagged themes map naturally to the "Recurring Themes" section in the interview template
- Marvin codes and quotes can populate the "All Verbatims Index" section
- Structured tagging in Marvin accelerates dashboard ingestion

### Using WorkIQ (Microsoft 365 Copilot)

[WorkIQ](https://github.com/microsoft/work-iq-mcp) connects AI agents to Microsoft 365 data — Teams meetings, emails, SharePoint documents. If your interviews were conducted via Microsoft Teams, WorkIQ can retrieve transcripts and AI-generated summaries.

**Workflow:**
1. After your Teams interview → Use WorkIQ to retrieve the transcript
2. Use the formatting prompt in `interviews/Prompts/interprompt` to convert to the expected markdown format
3. Save to your study folder

**Key benefits:**
- WorkIQ can also surface related emails, documents, and action items from your research project
- Retrieves meeting summaries, attendees, and action items automatically
- Note: Requires Microsoft 365 Copilot access and the WorkIQ MCP plugin
