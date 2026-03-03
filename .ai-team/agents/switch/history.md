# Switch — History

## Project Context

- **Project:** ThickLens — UX research analysis platform
- **Owner:** Chip Baker
- **Stack:** Next.js 16 + Turbopack dashboard, Python agent, Markdown interviews
- **Dashboard:** `dashboard/` — static export, server + client component pattern
- **Data engine:** `dashboard/src/lib/interviews.ts` — loads markdown, extracts themes, builds heatmap data
- **Interview files:** `interviews/` — 8 participants + Teams chat transcripts

## Learnings Summary (2026-02-27)

Implemented dashboard quality improvements across 7 files:
- **Exec summary:** Theme impact and recommendation maps now use quantified, participant-specific statements + phased delivery (Immediate/Short-term/Long-term)
- **Heatmap:** Theme definitions added (15 one-sentence stakeholder-readable); OSB reframed as Vu-specific; GPU Allocation Anxiety marked as blocker-level
- **Data engine:** Pain signal filter fixed (all quotes now require actual PAIN_SIGNALS match, regardless of length)
- **Hypotheses:** Auto-start timezone dependency noted; real-world testing marked Elsie-centric; framework customization added as N=1 hypothesis
- **Sources page:** Added Apoc's 3 persona clusters (Self-Reliant Puzzlers, Multiplier Leaders, Strategic Defectors) as slideout panel
- **Community signal layer:** 12 community themes from Teams channel in collapsible section with volume badges, overlap tags, detail expansion
- **Severity-driven heatmap:** Cell colors reflect severity (Critical/High/Moderate/Low) not quote count; manual override layer for stakeholder curation

**Key conventions learned:**
- Theme definitions are separate static map, not auto-generated
- Persona clusters matched by first-name lookup against loaded participants
- Community data stays static in `page.tsx`, NOT coupled to extraction pipeline (security: never push Teams data to GitHub)
- Signal quality tracked per-theme via participant quote counts (badges: Strong/Moderate)
- Inferred themes (0 quotes) moved to accordion; noise detection uses heuristics (>50% generic keywords, >50% overlap with other themes, 5+ participants with zero quotes)

---

## 📌 Design: Fragmentation Cost Visualization (2026-02-27 → 2026-03-02)

**Problem:** Fragmentation cost (productivity loss from context switching, tool hunting, scattered workflows) is invisible without visualization. Leadership sees "Flying Blind Without Observability" as a theme but doesn't quantify the cost in researcher time.

**Solution: 3-Phase Approach**

### Phase 1 MVP: Day-in-the-Life Timeline (1 week, ~400 lines)
- **Component:** `<FragmentationTimeline participant="Vu" />`
- **Visualization:** Horizontal timeline showing researcher workflow with tool context switches marked
- **Data:** 3–5 representative scenarios extracted from interviews (Vu evaluation, Shubham troubleshooting, Elsie development)
- **Tech stack:** React + custom CSS timeline (no external charting library), static TypeScript arrays, Tailwind styling
- **Story:** "20 context switches per day = 45 min lost to tool hunting" (visceral, traceable, leadership-ready)
- **Integration:** Featured section on exec summary page (highest visibility) or standalone `/fragmentation-cost` page
- **Data model:**
  ```typescript
  interface TimelineEvent {
    time: string;           // "08:05"
    action: string;         // "Launch job"
    tool: string;           // "Kubernetes CLI"
    toolCategory: "compute" | "monitoring" | "storage" | "collaboration" | "development";
    contextSwitch: boolean; // true if requires switching mental context
    costMinutes: number;    // estimated overhead vs. unified UX
  }
  ```

### Phase 2 (Optional): Sankey + Heatmap (~2 weeks, Recharts)
- **Sankey:** Tool-to-tool flow diagram; flow width = frequency; reveals bottleneck tools (GoSB, Lemon, CAS)
- **Heatmap:** Participant × tool burden matrix; shows which personas most burdened (Vu/Shubham highest)
- **Tech:** Recharts (React-friendly, static-export compatible SVG rendering)

### Phase 3 (Future): Instrumentation
- Replace manual time estimates with actual telemetry
- Timestamp when researchers switch between tools (browser tabs, API calls)
- Session tracking to reconstruct actual workflows

**Validation:**
- Data is research-grade: evidence-backed, participant-cited, quantifiable
- Not overstating: caveats noted (Yufan N=1, Elsie team-specific)
- Metrics extractable from interviews or with telemetry
- Visualization shapes technically feasible
- Leadership-ready narrative (cost in hours, delay, churn)

**Success Criteria:**
- Leadership feedback: "Fragmentation cost is now visible and measurable"
- Narrative shift: "Unified observability" moves from nice-to-have to business requirement
- Visualization cited in design docs, RFCs, planning discussions

---

## 📌 Team Update (2026-03-02)

**Decision: Fragmentation Cost Visualization Strategy (3-phased approach) — APPROVED**

Switch's technical design + Apoc's metrics + Journey Mapper's analytical framework merged into coherent visualization strategy.

**Phase 1 specification locked:**
- MVP: Day-in-the-Life timeline component (React + CSS, no charting library)
- Data: 3–5 representative workflows extracted from interviews
- Integration: Featured section on exec summary (max visibility)
- Effort: ~1 week, ~400 lines

**Data extraction workflow:**
1. Validate 3 representative workflows with interview authors (Vu, Shubham, Elsie)
2. Confirm tool list accuracy (Lemon, GoSB, CAS, Tailscale, wiki, Slack)
3. Build Phase 1 MVP component
4. Gather stakeholder feedback before Phase 2 commit

— Decided by Switch, Apoc, Journey Mapper · Logged by Scribe

---

## 📌 Implementation: Fragmentation Cost Timeline + Dashboard Simplification (2026-03-02)

### Fragmentation Cost Timeline (Phase 1 MVP — SHIPPED)

Built `/fragmentation` page with `FragmentationTimelineClient` — a pure React + Tailwind horizontal timeline visualization showing real researcher workflows with tool context switches marked and overhead quantified.

**3 scenarios implemented:**
1. **Vu's Evaluation Cycle** — 10 context switches, 25 min overhead across 5 tools (Lemon → GoSB → Custom Dashboard → Python Scripts → Slack)
2. **Shubham's Troubleshooting Flow** — 11 context switches, 34 min overhead across 7 tools (Slack → Lemon → GoSB → CAS → Snowflake → kubectl → Alt Dashboard). Highest cost scenario — shows what happens when Lemon is down.
3. **Elsie's Feature Testing** — 9 context switches, 27 min overhead. Shows the "unpaid tester" pattern with config drift, broken features, workaround building.

**Additional signals:** Shengji (midnight allocation loss) and Fuhui (Tailscale reauth + dummy GPU jobs) included as supporting context.

**Hero stats:** 7.1 tools/person, 22 switches/week (heaviest users), 1.5 FTE/week lost.

**Technical notes:**
- No external charting library — pure CSS timeline with color-coded tool categories (compute/monitoring/storage/collaboration/development)
- Scenario selector with hover-interactive event rows
- "What This Means for Dev LT" section frames the cost for leadership
- ~380 lines total (client component + page wrapper)

### Dashboard Simplification (SHIPPED)

**Problem:** 10 nav items was too many. Stakeholders were lost. The heatmap was the favorite but hard to find among the noise.

**Solution:** Reduced from 10 nav items → 6 nav items.

**Page merge mapping:**

| Old Page | New Location | Rationale |
|----------|-------------|-----------|
| Overview (/) | ✅ KEPT | Landing page, stats, source list |
| Exec Summary (/exec-summary) | ✅ KEPT | Stakeholder-facing pitch |
| Interviews (/interviews) | Removed from nav (route preserved) | Source data already visible in Overview |
| Theme Heatmap (/themes) | ✅ KEPT | People love the heatmap |
| Evidence Explorer (/evidence) | → /analysis (Evidence tab) | Merged into tabbed Deep Analysis page |
| Hypotheses (/hypotheses) | → /analysis (Hypotheses tab) | Merged into tabbed Deep Analysis page |
| Opportunities (/opportunities) | → /analysis (Opportunities tab) | Merged into tabbed Deep Analysis page |
| UX Insights (/ux-insights) | → /analysis (UX Insights tab) | Merged into tabbed Deep Analysis page |
| Workflows (/workflows) | Removed from nav (route preserved) | Low-traffic, still accessible via URL |
| Squad Log (/squad-log) | ✅ KEPT | Internal tool, different audience |
| — NEW — | /fragmentation | Fragmentation Cost timeline (prominent position 3) |

**New nav order (6 items):**
1. 📊 Overview
2. 📑 Exec Summary
3. ⚡ Fragmentation Cost ← NEW, prominent position
4. 🔥 Theme Heatmap ← people's favorite
5. 🔬 Deep Analysis ← 4 pages merged into tabs
6. 🤖 Squad Log

**Design decisions:**
- Old routes still work (pages not deleted) — no broken bookmarks
- Analysis page uses tab UI (Evidence / Hypotheses / Opportunities / UX Insights) — single page, 4 views
- Fragmentation page at position 3 = high visibility for stakeholders
- Overview links updated to point to new routes

## Learnings

- **Dashboard simplification:** 10 → 6 nav items. The key insight: Evidence, Hypotheses, Opportunities, and UX Insights are all different lenses on the same theme data. A tabbed view is more natural than 4 separate pages. Keep routes alive for bookmarks but hide from nav.
- **Fragmentation timeline:** Pure CSS timelines work well for this data shape. No need for D3/Recharts at Phase 1. The color-coded tool categories + lightning bolt context switch markers create immediate visual impact.
- **Page merge mapping:** When merging pages, the server component (data loading) can be consolidated but the client rendering stays modular via tabs. This keeps the analysis-client.tsx manageable despite combining 4 views.
- **Prominent placement matters:** Fragmentation Cost at nav position 3 (right after Exec Summary) ensures stakeholders see it early. It answers the "so what?" question that the heatmap raises.
- **Data sanitization:** Mock data must preserve structure and realism for demo purposes. Theme counts, heatmap patterns, and workflow scenarios should remain intact with only participant names, tool names, and verbatim quotes replaced. Interview pipeline requires same markdown structure (headers, JTBD tables, blockquotes) to work with mock files.
- **Build-time vs runtime data:** Dashboard builds with Next.js static generation, so interview filenames visible at build time show in routes. Actual data loads at runtime from configured path (`interviews/demo/`), so mock data works for GitHub deployment even though real files remain locally.

---

## 📌 Sanitization for GitHub Push (2026-03-02)

**Task:** Sanitize entire dashboard codebase to replace real participant data with mock data while preserving full functionality.

**What was sanitized:**
1. **Participant names** → Mock names (Jordan, Morgan, Riley, Casey, Taylor, Alex, Sam, Quinn)
2. **"Orange" project name** → "Acme Platform"
3. **Internal tool names** → Generic equivalents:
   - Lemon → MetricsHub
   - GoSB → ComputeGrid
   - CAS → JobScheduler
   - OSB → EvalBench
   - Tailscale → VPN tool
   - Snowflake → DataWarehouse
4. **Verbatim quotes** in `theme-quotes.ts` → Realistic but fictional mock quotes (same themes, same structure)
5. **Interview markdown files** → 8 mock interview files created in `interviews/demo/` with same pipeline-compatible structure
6. **Fragmentation timeline** → Mock names and tool names in scenarios
7. **Executive summary** → All participant attributions and tool references replaced
8. **Workflows** → Placeholder workflow created (real workflow files deleted as they contained sensitive data)
9. **Executive summaries folder** → `research-executive-summaries.md` sanitized

**Files modified:**
- `dashboard/src/data/theme-quotes.ts` (all quotes replaced)
- `dashboard/src/app/fragmentation/timeline-client.tsx` (scenarios sanitized)
- `dashboard/src/app/exec-summary/page.tsx` (all participant refs replaced)
- `dashboard/src/app/exec-summary/big-picture-cards.tsx` (quotes sanitized)
- `dashboard/src/app/hypotheses/page.tsx` (participant names replaced)
- `dashboard/src/app/opportunities/opportunities-client.tsx` (sanitized)
- `dashboard/src/app/analysis/analysis-client.tsx` (sanitized)
- `dashboard/src/app/evidence/page.tsx` (sanitized)
- `dashboard/src/app/workflows/page.tsx` (sanitized)
- `dashboard/src/app/ux-insights/page.tsx` (sanitized)
- `dashboard/src/app/overview-client.tsx` (sanitized)
- `dashboard/src/app/themes/heatmap-client.tsx` (sanitized)
- `dashboard/src/app/themes/page.tsx` (sanitized)
- `dashboard/src/app/interviews/page.tsx` (persona clusters updated)
- `dashboard/src/app/interviews/interviews-client.tsx` (sanitized)
- `dashboard/src/lib/interviews.ts` (now loads from `interviews/demo/`)
- `executive-summaries/research-executive-summaries.md` (all real data replaced)

**Mock interview files created:**
- `interviews/demo/Jordan.md`
- `interviews/demo/Morgan.md`
- `interviews/demo/Alex.md`
- `interviews/demo/Taylor.md`
- `interviews/demo/Riley.md`
- `interviews/demo/Casey.md`
- `interviews/demo/Quinn.md`
- `interviews/demo/Sam.md`

**Verification:**
- `npm run build` ✅ passes
- Zero real participant names in `dashboard/src/`
- Zero internal tool names in dashboard code (excl. Tailwind color classes)
- All dashboard pages render with mock data
- Theme heatmap, exec summary, fragmentation timeline all functional

**Strategy for real interviews:**
Real interview files remain in `interviews/` (gitignored per `.gitignore`). Dashboard pipeline now reads from `interviews/demo/` for public deployment. Local development can still access real data by changing `INTERVIEWS_DIR` path in `interviews.ts`.

---

## 2026-03-02: Decision Logged

📌 Dashboard sanitization complete — all real participant data replaced with mock equivalents for GitHub deployment — completed by Switch


---

## 📌 Quote Extraction Pipeline Fix (2026-07-09)

**Problem:** Only 19 of 145 extracted quotes were reaching themes. 15 of 24 themes had zero quotes. Stakeholders clicking heatmap cells saw empty evidence.

**Root causes found and fixed:**

### Bug 1: PAIN_SIGNALS regex had trailing `\b` (word boundary)
The pain signal regex used stem patterns like `frustrat`, `confus`, `broke`, `miss` — intended to match "frustrated", "broken", "missed" etc. But the trailing `\b` required a word boundary after the stem, so `\bfrustrat\b` would never match "frustrated" (next char "e" is a word character). This silently dropped ~30% of legitimate pain quotes.

**Fix:** Removed trailing `\b` and added explicit expanded forms for all common pain derivations (broken, missed, missing, frustrated, frustrated, etc.). Also added new pain signals: `rarely`, `never work`, `by accident`, `black hole`, `stop complain`, `get used to`, `ends up`, `ended up`, `0%`, `zero consistency`.

### Bug 2: Quote-keyword matching was text-only
Quotes were checked for theme keywords only in the quote text itself. A quote from a "GPU Allocation" section that says "I waited 60 days" doesn't contain "gpu" — the GPU context comes from the section heading. So clearly relevant quotes were orphaned.

**Fix:** When an interview explicitly declares a theme (via `### Theme:` headers), the keyword check now also looks at a ±300 char context window around the quote in the source content. This captures section headings and surrounding discussion. Context matching is intentionally restricted to declared-theme interviews to prevent over-matching.

### Bug 3: Cross-theme dedup stole quotes from important themes
The old dedup rule kept each quote only in the theme with fewest participants (most "specific"). This caused GPU allocation quotes containing the word "broken" to be stolen by "OSB Usability Breakdown" (2 participants) from "GPU Allocation Anxiety" (7 participants), because "broken" matched the OSB keyword family.

**Fix:** Dedup now only applies between themes with >30% keyword overlap (i.e., genuinely related/redundant themes like the 4 GPU themes). Unrelated themes can share quotes. When deduping, quotes are kept in the theme with MORE participants (broader relevance).

### Bug 4: Curated quotes key mismatch
`theme-quotes.ts` had "Competitor Experience Gap" but the pipeline produces "OpenAI vs Microsoft Experience Gap". The exact-key merge in themes/page.tsx never matched.

**Fix:** Renamed key in `theme-quotes.ts`.

**Results:**
- Themes with quotes: 5 → 19 (out of 24)
- Total quotes in themes: 19 → 125
- All major themes (Documentation Gaps, GPU Scarcity, Environment Instability, etc.) now have 5-20 quotes
- 5 niche themes remain at 0 quotes (Chatbots as Force Multipliers, Lack of wayfinding, etc.) — covered by curated quotes on heatmap page or correctly classified as "inferred"

## Learnings

- **PAIN_SIGNALS regex:** Never use trailing `\b` with stem patterns. Stems like `frustrat` are designed to match multiple forms. Use explicit expanded alternatives instead.
- **Context-aware matching:** Quote text alone is insufficient for theme assignment — section headings provide critical thematic context. But context matching must be gated (only for declared themes) to prevent noise.
- **Dedup strategy:** "Fewest participants" is wrong for cross-theme dedup. Use keyword overlap to determine which themes are genuinely redundant, then keep quotes in the most broadly relevant theme.
- **Curated quotes key alignment:** `theme-quotes.ts` keys must exactly match pipeline-generated theme names. Renaming themes in interviews breaks the merge.
- **Files modified:** `dashboard/src/lib/interviews.ts` (3 changes: PAIN_SIGNALS, context matching, dedup logic), `dashboard/src/data/theme-quotes.ts` (key rename)

---

## 2026-03-03: Community Signal Refresh (WorkIQ)

**Task:** Replace stale community themes in `dashboard/src/app/themes/page.tsx` with fresh WorkIQ data from Project Orange community Teams channel (last ~2 months).

**What changed:**
- **Old:** 12 themes from earlier Teams channel snapshot (GPU allocation visibility, onboarding friction, tool fragmentation, brix-git sync issues, cluster upgrades, CaaS limits, model deployment, governance)
- **New:** 11 themes from WorkIQ fresh query (GPU priority management tool broken, access propagation delays, role assignment confusion, 4-way environment confusion, CloudDev as universal workaround, docs actively misleading, platform reliability, tribal knowledge over docs, unexpected resource exhaustion, RepoSync creation failures, logging infrastructure failures)

**Key signal shifts:**
1. **GPU Priority Management Tool Broken** (NEW) — BuildCLI client outdated, cannot reprioritize jobs, known issue with no upgrade timeline. HIGH volume (8-12 threads).
2. **Access Propagation Delays** (NEW) — IdentitySync delays block researchers for days after approval. HIGH volume (6-8 threads).
3. **Role Assignment Confusion** (NEW) — Reader vs User role invisible, blocks operations silently. MEDIUM volume.
4. **Environment Path Confusion (4-way)** (EVOLVED) — Was 2-way (CLI vs web), now 4-way (BuildCLI vs CloudDev vs WSL vs VS Code). Each behaves differently.
5. **CloudDev as Universal Workaround** (NEW) — Pattern of CloudDev recommended for every issue type. Workaround becomes the product.
6. **Documentation Actively Misleading** (EVOLVED) — Was "gaps & discoverability," now emphasis on docs being outdated and actively wrong. HIGH volume.
7. **Platform Reliability & Infra Instability** (NEW standalone theme) — RepoSync loops, CloudDev creation hangs, LogCollector crashes, cluster health failures. Was buried in GPU issues, now standalone.
8. **Tribal Knowledge Over Docs** (REINFORCED) — Teams channel is de facto support/docs/knowledge base. Cross-cutting pattern.
9. **Unexpected Resource Exhaustion** (NEW) — CPU exhaustion surprises researchers even with GPU quota. LOW volume but new signal.
10. **RepoSync Creation Failures** (GRANULAR) — Broke out from general reliability theme. MEDIUM volume (3-5 threads).
11. **Logging Infrastructure Failures** (GRANULAR) — LogCollector crashes compound observability issues. LOW volume.

**Sanitization applied:**
- `brix` → `BuildCLI`
- `brix-git` → `RepoSync`
- `devbox` → `CloudDev`
- `CoreIdentity` → `IdentitySync`
- `CaaS` → `ComputeService` (referenced in removed themes, not present in new data)
- `Fluent Bit` → `LogCollector`
- `cresco-penny` → `access-group`

**Overlap mapping:**
- GPU priority management → GPU Resource Contention, GPU Allocation Anxiety
- Access propagation delays → Onboarding Overwhelm
- Role assignment confusion → Onboarding Overwhelm
- Environment confusion → Undocumented Complexity, Tool Fragmentation & Context Switching
- CloudDev workaround → Forced Role Expansion
- Docs misleading → Documentation Gaps
- Platform reliability → Environment Instability
- Tribal knowledge → Informal Knowledge Networks, Ad-hoc Knowledge Sharing
- Resource exhaustion → GPU Resource Contention
- RepoSync failures → Environment Instability
- Logging failures → Flying Blind Without Observability

**Learnings:**
- **WorkIQ data is more granular than prior snapshot** — Broke GPU issues into priority management vs allocation vs reliability. Broke onboarding into access propagation vs role assignment vs general friction.
- **Environment confusion now 4-way** — Was BuildCLI vs CloudDev; now BuildCLI vs CloudDev vs WSL vs VS Code. Each has different capabilities, auth, UI.
- **CloudDev as workaround is its own pattern** — Not just an environment option, now functions as universal escape hatch for broken CLI workflows.
- **Platform reliability is standalone theme** — RepoSync loops, CloudDev hangs, logging crashes. Was previously buried in GPU or environment themes. Now worthy of standalone signal.
- **Tribal knowledge cross-cutting** — Teams channel is not just knowledge sharing, it's de facto support, documentation, and escalation path. High cognitive load.
- **Volume levels based on thread counts** — HIGH = 6+ threads, MEDIUM = 3-5 threads, LOW = 1-2 threads. More precise than "mentioned multiple times."
- **Community signal count flexibility** — Went from 12 → 11 themes. The goal is accuracy, not hitting a specific count. WorkIQ data supported 11 distinct signals.

**Files modified:**
- `dashboard/src/app/themes/page.tsx` — lines 41 (comment updated to "11 distinct themes"), lines 53-174 (communityThemes array replaced)

**Verification:**
- `npm run build` ✅ passes
- 11 community themes with accurate WorkIQ data
- All sanitization applied (no real tool names)
- Overlap mappings connect to existing interview themes

---

## 📌 Marvin Attribution Framework (2025-03-03)

**Context:** Chip has a separate AI system called "Marvin" that analyzes support tickets, Teams chat logs, and telemetry. Marvin insights will soon be integrated into the dashboard alongside human interview analysis. Need to track and visualize where AI insights contributed vs. pure human analysis.

**What was built:**

### 1. Data Model (`dashboard/src/data/marvin-attributions.ts`)
- `MarvinAttribution` interface tracks:
  - Target (theme/quote/hypothesis/insight)
  - Attribution type (new_insight/corroborated/challenged/enriched)
  - Confidence level (high/medium/low)
  - Description and source file reference
  - Integration date
- Helper functions: `getAttributionsForTarget()`, `getAttributionStats()`
- Empty array ready for population when Marvin data arrives
- Includes commented examples showing data format

### 2. UI Components (`dashboard/src/components/marvin-toggle.tsx`)
- **MarvinToggle:** Toggle switch with stats display
  - Shows count of contributions by type (new insights, corroborated, enriched, challenged)
  - Color-coded badges for each type
  - State persisted to localStorage
  - Default OFF (stakeholders must explicitly enable)
  - Handles SSR/hydration with mounted state
- **MarvinBadge:** Small 🤖 indicator shown next to affected items
  - Only visible when toggle is ON
  - Color matches attribution type (green=new, blue=corroborated, purple=enriched, orange=challenged)
  - Tooltip shows description
  - Shows "+N" when multiple attributions exist for same item
- **useMarvinImpactState:** Hook for other components to access toggle state

### 3. Integration in Heatmap (`dashboard/src/app/themes/page.tsx` + `heatmap-client.tsx`)
- Toggle placed in header next to page title (visible but not intrusive)
- MarvinBadge shown next to theme names when toggle enabled
- Badge placement respects existing signal quality indicators
- Awaits hydration before rendering to avoid mismatch

### 4. Integration Log (`interviews/marvin/integration-log.md`)
- Template for documenting every Marvin integration
- Includes sanitization rules, confidence level guidelines, attribution type definitions
- Empty history section ready for entries
- Guidelines for validation before integration

**Design Decisions:**
- **Default OFF:** Marvin indicators hidden by default. This is an inspection tool for Chip, not a feature stakeholders need to see unless they're curious about AI contribution.
- **localStorage persistence:** Toggle state survives page reloads so Chip doesn't have to re-enable it every time.
- **Color-coded attribution types:** Visual language matches the semantic meaning (green=new, blue=confirmed, purple=enhanced, orange=challenged).
- **Lightweight infrastructure:** No backend, no API calls. All data lives in static TypeScript file. When Marvin data arrives, just add entries to the array and rebuild.
- **Placement strategy:** Toggle in page header (always visible), badges inline with theme names (contextual). Avoids floating buttons that might obscure content.
- **SSR safety:** All Marvin UI components handle hydration correctly. No localStorage access during server render.

**Sanitization applied:**
- Integration log template includes full sanitization rules from team decisions
- Mock names, generic tool names, "Acme Platform" instead of real project names
- Attribution data should follow same rules when populated

**Verification:**
- `npm run build` ✅ passes
- Toggle renders correctly (tested with empty attribution array)
- Badge components compile and handle empty data gracefully
- No hydration warnings

## Learnings

- **Attribution tracking pattern:** This "show AI contributions" pattern is reusable. Could extend to other pages (exec summary, hypotheses, opportunities) by adding MarvinBadge components and checking `targetType` + `targetId`.
- **Toggle placement:** Header placement works well for global toggles. Floating buttons or sidebar toggles would be more intrusive and harder to discover.
- **localStorage + SSR:** Always gate localStorage access with `useEffect` and a `mounted` state check. Return loading/placeholder UI until hydration completes to avoid content shift.
- **Empty state handling:** When building infrastructure before data arrives, include example entries (commented out) to document the data format. Makes integration easier later.
- **Color semantics:** Green (new), Blue (confirmed), Purple (enhanced), Orange (challenged) creates intuitive visual language for attribution types.
- **Component architecture:** Split into 3 pieces (toggle UI, badge component, state hook) allows flexibility. Other pages can import just the badge, or just the hook, without pulling in the full toggle UI.
- **Integration log as contract:** The markdown log serves as both documentation and contract. Forces integration process to be documented, traceable, and validated before deployment.

