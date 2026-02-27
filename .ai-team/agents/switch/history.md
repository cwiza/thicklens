# Switch — History

## Project Context

- **Project:** ThickLens — UX research analysis platform
- **Owner:** Chip Baker
- **Stack:** Next.js 16 + Turbopack dashboard, Python agent, Markdown interviews
- **Dashboard:** `dashboard/` — static export, server + client component pattern
- **Data engine:** `dashboard/src/lib/interviews.ts` — loads markdown, extracts themes, builds heatmap data
- **Interview files:** `interviews/` — 8 participants + Teams chat transcripts
- **Key pages:** exec-summary, themes (heatmap), hypotheses, opportunities, interviews (sources + roles matrix)

## Learnings

- **Pain signal filter had a bias**: `quoteShowsPain()` auto-flagged all quotes <100 chars as pain-relevant. Counter-Analyst caught this — now all quotes require an actual PAIN_SIGNALS regex match regardless of length. This prevents neutral tool mentions from inflating theme quote counts.
- **Phased recommendations format**: recMap values now use `\n`-separated lines with `Immediate/Short-term/Long-term` prefixes. The exec summary rendering splits on newlines and bolds phase labels. This is the stakeholder-ready format Mouse specified.
- **Theme definitions are separate from theme extraction**: The heatmap now accepts a `themeDefinitions` prop — a static map of human-written one-sentence definitions. These override the auto-generated "patterns where participants described issues related to [keywords]" text. The definitions are maintained in `themes/page.tsx`, not in the data engine.
- **OSB reframing**: Counter-Analyst flagged "OSB as Primary Bottleneck" as overstated (1/8 participants = Vu only). Impact and rec text now correctly scopes this as Vu-specific. Theme definition in heatmap reflects the same.
- **Persona clusters live on the Sources page**: Apoc's 3 persona clusters (Self-Reliant Puzzlers, Multiplier Leaders, Strategic Defectors) are displayed via a slideout panel on the interviews/sources page. Cluster membership is matched by first name against loaded participants.
- **Pain cascade model**: Added as a visual flow section in the exec summary between Big Picture and Top Findings. Shows GPU Scarcity → Hoarding → Priority Inflation → Doc Skipping with Counter-Analyst caveat about parallel independent blockers.
- **Framework customization hypothesis**: Added with N=1 caveat per Counter-Analyst. Status is partially-supported. This is a strategic decision, not a roadmap item.
- **GPU Allocation Anxiety**: Impact text now notes "should be classified as blocker-level, not friction" per Counter-Analyst (5/8 participants). The actual severity classification still comes from the data engine's ratio calculation — if the participant count hits 60%+ threshold it'll auto-promote.
- **Key Voices section**: Exec summary now has a curated section with the most visceral quotes Mouse identified (Elsie: "we're the testers", Shubham: "flying blind", Avi: "week to get a GPU", Avi: "race to the top").
- **Inferred theme accordion pattern**: Themes with `quotes.length === 0` are classified as "inferred-only" and moved out of the main heatmap table into a collapsible accordion below it. This keeps the main table focused on evidence-backed themes while preserving access to keyword-matched signals. Classification happens in the server component (`page.tsx`); the client receives `directThemes` and `inferredThemes` as separate props.
- **Signal quality badges**: Direct themes get a "Strong" (green, 3+ participants with quotes) or "Moderate" (amber, 1-2 participants) badge next to their name. This is computed per-theme by counting unique participants who contributed direct quotes.
- **Noise detection heuristics**: Three rules flag noisy themes: (1) >50% generic keywords like "complexity"/"process", (2) >50% keyword overlap with another theme, (3) inferred themes matching 5+ participants with zero quotes. Noisy themes get ⚠ indicators — subtle in the main table, labeled "⚠ Weak signal" in the accordion cards.
- **Props refactor for theme classification**: `HeatmapClient` no longer receives a single `themes` array. It receives `directThemes`, `inferredThemes`, and `themeSignals` (a per-theme record with quality/noise data). Existing filters operate only on `directThemes`; the accordion is a separate section.
