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
- **Community signal layer**: 12 themes from the Project Orange Teams channel are rendered in a separate collapsible section ("📡 Community Signal") below the inferred themes accordion. Data is a static `CommunityTheme[]` in `page.tsx` — NOT in the extraction pipeline. Uses indigo color scheme to visually segment from interview data. Each card shows volume badge (🔴/🟡/🟢), overlap tags to interview themes, or "🆕 Community-only signal" for themes with no interview match. Passed to `HeatmapClient` via `communityThemes` prop.
- **Community theme detail expansion**: Each community theme card is now clickable to reveal additional context. Expanded view shows: (1) description — what the theme is about, (2) channelContext — which team/channel the signal comes from (anonymous, no personal info), (3) discussionSummary — brief anonymous summary of what was discussed, (4) volumeContext — what the volume badge means in context (e.g., "Discussed in 8+ threads over the past month" for HIGH). Click affordance shown via ℹ️ hint. State managed via `expandedCommunityTheme` tracking which card is open. `CommunityTheme` interface extended in both `page.tsx` and `heatmap-client.tsx` with the four new string fields.
- **Inline community signal badges on heatmap rows**: Main heatmap table theme rows now show an indigo `📡 {count}` badge when community themes overlap with that interview theme. Uses an IIFE in JSX to filter `communityThemes` by `overlapsWith` match. Hover/title shows the names of overlapping community themes. Legend updated with a `📡 Community signal` entry. No changes to the community accordion section — purely additive.
- **Community signal badges on inferred theme cards**: Most community `overlapsWith` references point to inferred themes (zero direct quotes), so badges were invisible. Added the same IIFE pattern (`communityThemes.filter(ct => ct.overlapsWith.includes(theme.theme))`) to inferred accordion cards, placed in the badge row alongside noise/severity indicators. Same indigo style as main table. This surfaces 5+ previously hidden community overlaps.
- **Severity-driven heatmap refactor**: Cell colors now reflect theme severity (Critical → deep red, High → orange, Moderate → amber, Low → pale yellow) instead of quote count. Severity is a manual override layer (`themeSeverityOverrides` in `page.tsx`) that falls back to auto-calculated severity mapped from blocker/friction/paper-cut. Default sort changed from "hottest" (quote volume) to "severity" (Critical at top). Legend updated to show severity color scale. Inferred cells retain dashed borders but tinted by severity level. Filter buttons updated from blocker/friction/paper-cut to Critical/High/Moderate/Low. Sort options: Severity (default), Evidence (old "hottest"), A–Z.
- **Severity override pattern**: `themeSeverityOverrides` is a static Record<string, string> in `page.tsx`, separate from the auto-calculated `PainTheme.severity`. This decouples stakeholder-curated severity from the participant-ratio algorithm. The heatmap client's `getEffectiveSeverity()` checks the override map first, then maps the auto-calculated value as fallback.

## 📌 Team Update (2026-02-27)

**Decision:** Community Themes Segmented Static Data Layer
- Built community signal section in dashboard using indigo color scheme
- 12 community themes rendered in collapsible section below inferred themes
- Data is static structure in `page.tsx`, NOT coupled to interview extraction pipeline
- Each theme card shows volume badge (🔴/🟡/🟢), overlap tags to interview themes, or "🆕 Community-only signal"
- Directive: Never push WorkIQ/Teams community data to GitHub — remains local only
- Decisions by: Switch, Chip (directive)

---

## 📌 Design: Fragmentation Cost Visualization (2026-02-27)

**Challenge:** Fragmentation cost (productivity loss from context switching, tool hunting, scattered workflows) is invisible without visualization. Leadership sees "Flying Blind Without Observability" as a theme but doesn't see the cost in researcher time.

---

## 📌 Team Update (2026-03-02)

**Decision: Fragmentation Cost Visualization Strategy (3-phased approach)**

Switch's technical design (Day-in-the-Life timeline MVP + Phase 2 Sankey/heatmap) is approved as the visualization approach.

**Phase 1 Specification (1 week, ~400 lines):**
- Component: `<FragmentationTimeline participant="Vu" />`
- Tech stack: React + custom CSS timeline (no external charting), static data arrays, Tailwind
- Workflows: 3–5 representative scenarios extracted from interviews (Vu evaluation, Shubham troubleshooting, Elsie development)
- Story: "20 context switches per day = 45 min lost to tool hunting" (visceral, traceable, leadership-ready)
- Integration: Featured section on exec summary page or standalone `/fragmentation-cost` page

**Phase 2 (Optional, ~2 weeks):**
- Sankey: Tool-to-tool flows with frequency overlay (shows bottleneck tools)
- Heatmap: Participant × tool burden matrix (shows which personas most burdened)
- Tech: Recharts (React-friendly, static-export compatible)

**Data model:** `TimelineEvent[]` with time, action, tool, contextSwitch flag, costMinutes. Manual extraction from interviews; future instrumentation via telemetry.

**Success criteria:** Leadership feedback that fragmentation cost is now visible and measurable; "unified observability" moves from nice-to-have to business requirement in planning.

— Decided by Switch, Apoc, Journey Mapper · Logged by Scribe

**Technical Design Decision:** Day-in-the-Life Timeline as Phase 1 MVP.

**What we evaluated:**
1. **Day-in-the-Life Timeline** (CHOSEN) — shows actual researcher workflow with tool context switches marked
   - ✅ Tells a story (leadership follows "what a day looks like")
   - ✅ Quantifies cost (20 context switches per day = 45 min lost)
   - ✅ Visceral (seeing 20+ switches makes fragmentation undeniable)
   - ✅ Static export compatible (React + CSS, no complex JS)

2. **Sankey Diagram** (Phase 2) — tool-to-tool flow showing navigation patterns
   - Shows implicit dependencies and bottleneck tools
   - Better after timeline validates the concept
   - Requires Recharts library (light, SVG-based, compatible with static export)

3. **Heatmap: Participant × Tool Usage** (Phase 2) — shows burden variation
   - Identifies at-risk personas (support leads bear highest burden)
   - Requires participant-level aggregation

4. **Cost Waterfall** (Lower priority) — cumulative time lost per research cycle
   - Risks appearing made-up without instrumentation
   - Better after we have telemetry

5. **Network Graph** (Lowest priority) — tool dependency mapping
   - Visually complex; less actionable

**Data Model:**
```typescript
interface TimelineEvent {
  time: string;             // "08:05"
  action: string;           // "Launch job"
  tool: string;             // "Kubernetes CLI"
  contextSwitch: boolean;   // is this a context switch from previous action?
  costMinutes: number;      // estimated overhead vs. unified UX
}

interface TimelineScenario {
  participant: string;      // "Vu Le", "Shubham Tripathi", etc.
  role: string;             // "Support lead", "Frontier model researcher", etc.
  workflowType: "training" | "evaluation" | "debugging";
  events: TimelineEvent[];
  totalSwitches: number;
  totalCostMinutes: number;
  extractedFromInterview: string;  // Q reference
}
```

**Data sources:** Manual extraction from interview workflows (Q2, Q3 sequences from Vu, Shubham, Elsie, Shengji).
- **Example (Vu's evaluation):** Queue evaluation (Lemon) → Check results (GoSB, +2 min switch) → Review metadata (custom dashboard, +3 min) → Subsample (Python script, +15 min workaround) → Report (Slack, +2 min) = **5 switches, 23 min overhead**
- **Overhead estimates:** Based on HCI research (2-5 min per switch) + interview quotes ("Many times," "constantly," "takes forever")
- **Workarounds as proof:** Custom subsampling script shows GoSB gap; local syncing shows platform tool suite inadequacy

**Implementation plan:**
- Week 1: Build `TimelineComponent` (React + Tailwind) with 3 workflows (Vu, Shubham, Elsie)
- Week 2: Integrate into exec summary as featured section OR new page `/fragmentation-cost`
- Week 2: Gather stakeholder feedback
- Week 3+ (optional): Add Sankey + heatmap if timeline resonates

**Location decision:** New section in exec summary (highest visibility for leadership). If frequently accessed, promote to standalone page.

**Tech stack:** React + Tailwind CSS (MVP), Recharts for Phase 2 (SVG-based, static-export compatible).

**Key insight:** Fragmentation cost is **independent of GPU/docs blockers**. Researchers lose time to context switching even when GPUs are available and docs are excellent. This is a **co-equal business requirement** alongside GPU reliability and documentation.

**Open questions for stakeholder feedback:**
- Should we quantify in FTE terms? (104 FTE-days/year lost to switching)
- Should we show "before/after" unified observability comparison?
- How to version data arrays as tool suite evolves?

**Full design document:** `.ai-team/decisions/inbox/switch-fragmentation-viz-design.md`

**Status:** Design complete. Ready for implementation and stakeholder validation.

**Decision by:** Switch (Data Visualizer)
