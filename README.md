# UX Research Command Center — Project Orange

An AI-powered research platform that analyzes customer interview summaries and surfaces UX opportunities with evidence. Built with Brady Gastler's [Squad](https://github.com/bradygaster/squad) for multi-agent analysis and Next.js for a flexible research dashboard.

## What's Inside

### 🤖 Squad Research Team (`.ai-team/`)
A custom team of AI agents tailored to UX research:

| Agent | Role | What It Does |
|-------|------|-------------|
| **Pain Analyst** | Pain Point Analyst | Clusters pain points by frequency/severity, cites evidence |
| **Journey Mapper** | User Journey Analyst | Synthesizes user workflows, flags friction and context switches |
| **Opportunity Ranker** | UX Opportunity Strategist | Cross-references pains into a prioritized opportunity list |
| **Dashboard Builder** | Frontend & Data Engineer | Builds and maintains the web dashboard |
| **Scribe** | Session Logger | Logs sessions and merges decisions (silent) |

### 📊 Research Dashboard (`dashboard/`)
A Next.js app that reads your interview markdown files and displays:

- **Overview** — Stats, interview list, top themes at a glance
- **Theme Heatmap** — Pain points × participants matrix with evidence density
- **Evidence Explorer** — Expandable cards showing verbatim quotes and pain points per theme
- **UX Opportunity Board** — Ranked opportunities (Quick Wins / High-Impact / Long-Term)

### 💬 Chat Agent (`agent.py`)
An interactive chat agent for asking questions about your research data.

## Quick Start

### 1. Set up your token

```bash
# Add your GitHub token to .env
echo "GITHUB_TOKEN=ghp_your_token_here" > .env
```

### 2. Add interview summaries

Place `.md` files in the `interviews/` folder — one per interview. Add more anytime.

### 3. Run the dashboard

```bash
cd dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your research dashboard.

### 4. Use the Squad agents

```bash
copilot
```

Select **Squad** from the `/agents` list, then try:

```
Team, analyze all interviews and surface UX opportunities.
What are the top pain points across all interviews?
Map Wen's end-to-end workflow and flag friction points.
```

### 5. Use the chat agent (optional)

```bash
python agent.py
```

## Adding New Interviews

Just drop `.md` files into `interviews/` and:
- **Dashboard**: Refresh the page — data updates automatically
- **Squad agents**: They'll read new files on next run
- **Chat agent**: Restart to pick up new files

## Project Structure

```
├── agent.py                  # Interactive chat agent
├── interviews/               # Your markdown interview summaries
├── dashboard/                # Next.js research dashboard
│   └── src/
│       ├── app/              # Pages: overview, themes, evidence, opportunities
│       └── lib/interviews.ts # Interview parser & theme extractor
├── .ai-team/                 # Squad agent team
│   ├── team.md               # Roster
│   ├── routing.md            # Work routing rules
│   ├── decisions.md          # Shared team knowledge
│   └── agents/               # Agent charters & history
├── .github/agents/           # Squad coordinator
├── requirements.txt          # Python dependencies
└── .env                      # Your GitHub token (git-ignored)
```

## Tech Stack

- **Squad**: [bradygaster/squad](https://github.com/bradygaster/squad) — multi-agent AI team
- **Dashboard**: Next.js 16 + Tailwind CSS
- **Chat Agent**: Python + Microsoft Agent Framework + GPT-4o via GitHub Models
- **Data**: Markdown files — no database needed
