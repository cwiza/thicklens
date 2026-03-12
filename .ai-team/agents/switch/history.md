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
## 📋 Archived Work (Pre-2026-03)

**2026-02-27 to 2026-03-02:**
- Fragmentation Cost Visualization: Designed Day-in-the-Life timeline and optional Sankey/Heatmap visualizations
- Dashboard simplification initiated: Theme definitions, persona integration, community signal layers
- Quote extraction pipeline: Fixed participant name extraction from markdown metadata
- Marvin attribution framework: Analyzed interview authorship patterns
- Community signal refresh: Integrated WorkIQ Teams data into dashboard
- Exec Summary page removed: Focused dashboard on research findings

**Key conventions established:**
- Theme definitions static, not auto-generated
- Persona clusters matched by first-name lookup
- Community data static in page.tsx (security: no Teams data in GitHub)
- Signal quality tracked via participant quote counts
- Severity-driven heatmap with manual curation override

---

## 📌 Marvin Attribution Integration (2026-03-03)

**Task:** Populate `marvin-attributions.ts` with real attribution data mapping Marvin's comprehensive insights analysis to existing dashboard themes.

**Context:** Marvin is an external AI system that analyzed support tickets, Teams chat logs, and telemetry. Its insights summary (`interviews/marvin/M-insights-summary3-3.md`) contains 9 major sections with ~140 citations covering onboarding, documentation, tooling, GPU management, community support, usability, customization, and data sharing.

**What Was Built:**

### 33 Attribution Entries Created

**Coverage by attribution type:**
- **14 corroborated (42%)** — Marvin independently validated existing interview themes
- **16 enriched (49%)** — Marvin added depth, nuance, or new dimensions to themes
- **3 new_insight (9%)** — Marvin identified patterns not captured in interviews
- **0 challenged** — No contradictions found (strong alignment between AI and human analysis)

**Confidence distribution:**
- **28 high (85%)** — Backed by comprehensive 9-section analysis with 140 citations
- **5 medium (15%)** — Limited sample or suggestive patterns (e.g., ~10% GPU usability, 6-month learning curve)
- **0 low** — All insights had at least medium confidence

**All 15 interview themes received attribution:**
1. Onboarding Overwhelm (3) — Environment conflicts, discontinued high-touch support
2. Documentation Gaps (3) — External partner code lag, deprecation tracking needs
3. Informal Knowledge Networks (1) — Experienced team member dependency
4. Ad-hoc Knowledge Sharing (2) — Channel access gaps, siloed information
5. Flying Blind Without Observability (3) — Unified notifications missing, noisy logs, EvalBench issues
6. Forced Role Expansion (2) — Fragmented workflow, workaround scripts as hacks
7. Undocumented Complexity (1) — Branch management friction
8. GPU Scarcity & Unpredictability (2) — Midnight allocation checks, script workarounds
9. GPU Allocation Anxiety (1) — Chronic monitoring burden validated
10. GPU Resource Contention (4) — Priority inflation, cluster fragmentation, ~10% GPU quality issues, slow cross-region transfers
11. Environment Instability (1) — Network/auth restart issues
12. Emotional Cost of Tooling (2) — 'Tester' perception, expectation gap
13. OpenAI vs Microsoft Experience Gap (1) — Better integrated tooling independently cited
14. Slowness during execution and monitoring (2) — EvalBench speed issues, 6-month learning curve

**New cross-cutting insights identified:**
- **Data Sharing & Collaboration** (marvin-029, marvin-030) — Manual download/upload workflows, slow cross-region transfers, manual versioning
- **Customization & Flexibility** (marvin-031) — Advanced teams need framework control, strategic churn risk
- **Example-Driven Adoption** (marvin-032) — Lack of complex workflow examples blocks adoption
- **High-Touch Support** (marvin-033) — Desire for regular interactive platform sessions

### Mapping Process

Followed systematic 9-section review:
1. **Onboarding Experience** → Onboarding Overwhelm (3 attributions)
2. **Documentation Gaps** → Documentation Gaps + Informal Knowledge Networks (4 attributions)
3. **Tooling and Workflow Pain Points** → Flying Blind Without Observability + Forced Role Expansion + Undocumented Complexity (5 attributions)
4. **GPU and Resource Management** → All 3 GPU themes (8 attributions) ← most enriched section
5. **Community, Support, Knowledge Sharing** → Ad-hoc Knowledge Sharing + Informal Networks (3 attributions)
6. **Usability and Product Maturity** → Emotional Cost + OpenAI Gap + Slowness + Environment Instability (4 attributions)
7. **Customization and Flexibility** → New insights (2 attributions)
8. **Data Sharing and Collaboration** → NEW THEME GAP (2 new insights)
9. **Summary / What Users Want** → High-touch support (1 attribution)

### Key Findings

**Strong alignment, no contradictions:**
Marvin analysis corroborated interview findings with zero contradictions. 42% of attributions were "corroborated" type—this validates that human interview analysis and AI external analysis independently converged on same themes.

**GPU themes received most depth:**
8 attributions across 3 GPU themes reflect Marvin's detailed GPU management section. This includes:
- Priority inflation ("race to the top" with everyone setting critical)
- Cluster fragmentation (cross-region complexity, access delays, security alerts)
- Quality issues (~10% GPUs unusable)
- Midnight allocation checking patterns
- Script workarounds to maximize utilization windows

**Data sharing emerged as research gap:**
Marvin Section 7 identified data sharing/collaboration as significant pain point not covered by interview themes:
- Users must manually download → send via Teams → re-upload for sharing
- Dataset versioning managed ad hoc by teams (error-prone)
- Cross-region transfers slow and trigger security alerts
- Desire for shared containers like external productivity tools

This is now tracked as cross-cutting insight (marvin-029, marvin-030). If more evidence emerges, promote to full theme.

**Documentation strongly validated:**
Marvin independently confirmed fragmented, outdated docs with strong user desire for detailed guides—adding specific insights about lag behind external partner code changes and need for deprecation tracking.

### Sanitization Applied

All attribution descriptions follow team rules:
- Mock names: Jordan, Morgan, Riley, Casey, Taylor, Alex, Sam, Quinn
- Generic tools: BuildCLI, RepoSync, CloudDev, MetricsHub, ComputeGrid, JobScheduler, EvalBench, DataWarehouse
- Project name: "Acme Platform" (not real codename)
- External references: "external partner" or "external platform" (not real company names)

### Files Modified

1. **`dashboard/src/data/marvin-attributions.ts`**
   - Removed commented example entries
   - Added 33 real attribution entries with proper typing
   - All entries have unique IDs (marvin-001 through marvin-033)

2. **`interviews/marvin/integration-log.md`**
   - Added complete integration history entry under "## Integration History"
   - Documented attribution breakdown, coverage, key findings, sanitization

3. **`.ai-team/decisions/inbox/switch-marvin-integration.md`**
   - Created decision document with full breakdown and learnings

4. **`.ai-team/agents/switch/history.md`** (this file)
   - Added integration learnings to "## Learnings" section
   - Added this "## 📌 Marvin Attribution Integration" section

### Verification

- ✅ `npm run build` passes with no TypeScript errors
- ✅ All 33 attributions correctly typed with required fields
- ✅ Integration log captures full breakdown
- ✅ Decision document documents strategy and findings
- ✅ History updated with learnings

### Dashboard Impact

When stakeholders enable "Show Marvin Impact" toggle on `/themes` page:
- 🤖 badges appear next to 15 theme names
- Badge colors indicate type: green (new), blue (confirmed), purple (enhanced), orange (challenged)
- Badge counts show multiple contributions per theme
- Toggle stats display: "33 contributions: 14 corroborated, 16 enriched, 3 new insights"

This makes AI-human collaboration visible and auditable—stakeholders can inspect where insights originated.

### Next Steps

1. **Stakeholder review:** Validate attribution mappings with Chip
2. **Gap evaluation:** Consider promoting "Data Sharing & Collaboration" to full theme if more evidence emerges
3. **UI expansion:** Add MarvinBadge to other pages (exec summary, hypotheses, opportunities)
4. **Continuous integration:** When new Marvin analyses arrive, follow same section-by-section mapping process

## Learnings

- **Attribution integration workflow:** Read external analysis section-by-section → map to existing themes → identify new insights → assign attribution types → rate confidence → verify sanitization → document in log
- **42% corroborated = strong alignment:** High percentage of "corroborated" attributions indicates AI and human analysis independently converged—validates research quality
- **GPU complexity requires most enrichment:** Complex, multi-dimensional themes (GPU management) benefit most from external analysis—8 attributions added nuance across 3 GPU themes
- **Data sharing as gap:** External analysis can identify themes missed in interviews—Marvin Section 7 revealed collaboration friction not captured by interview focus
- **No forced challenges:** When data aligns, it's okay to have zero "challenged" attributions—trust the evidence, don't manufacture disagreement
- **Cross-cutting insights as staging:** Use `targetType: "insight"` for patterns that don't fit theme structure yet—promote to theme if evidence grows
- **Integration log as audit trail:** Markdown log creates transparent record of every AI contribution—what changed, how, why, with what confidence
- **3-4 attributions per section:** Comprehensive external analysis (9 sections, 140 citations) generates ~3-4 attributions per section—right granularity for signal without noise
- **Confidence tied to evidence depth:** High confidence (85% of attributions) reflects comprehensive source analysis; medium for limited samples or suggestive patterns
- **Theme coverage universality:** All 15 themes received at least one attribution—demonstrates Marvin analysis had broad coverage, not narrow focus
- **Click-to-expand pattern for dense cards:** When cards contain 5+ data fields, start collapsed with only key identifiers (title, badges, indicator) visible. Use Set<number> to track expanded IDs, allow multiple cards open simultaneously. Smooth transition with max-height/opacity combo. Chevron SVG with rotate-90 transform provides clear affordance.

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

📌 Team update (2026-03-03): Marvin insights integrated — 33 attributions, 3 new themes, follow-up questions rewritten

---

## Learnings — Marvin Toggle Visibility Fix (2026-03-03)

**Bug:** "Show Marvin Impact" toggle produced no visible change — only a tiny 🤖 badge next to theme names that users couldn't notice.

**Root cause:** MarvinBadge rendered inline at 10px with just "🤖 M" text — no row-level visual change, no summary, no way to see the overall picture.

**Fix implemented (3 changes):**

1. **Row highlighting in heatmap** — Added `getMarvinThemeType()` helper that checks `marvinAttributions` for each theme and returns the dominant attribution type. Theme rows get a colored left-border + background tint when toggle is ON:
   - `corroborated` → blue-400 border + blue-50 bg
   - `enriched` → purple-400 border + purple-50 bg
   - `new_insight` → green-400 border + green-50 bg
   - `challenged` → orange-400 border + orange-50 bg
   - Uses a `MARVIN_ROW_STYLES` constant map for clean lookup

2. **Summary panel** — Gradient banner between legend and table. Shows counts per type, color legend, and lists new insights (most interesting Marvin contributions). Uses `getAttributionStats()` and filters `marvinAttributions` for `new_insight` type.

3. **MarvinBadge enlargement** — Changed from `px-2 py-0.5 text-xs font-medium` with "🤖 M" to `px-2.5 py-1 text-xs font-semibold shadow-sm` with "🤖 {label}" (full type name). Much more noticeable.

**Key pattern:** The `.map()` on sorted themes was changed from arrow expression `(theme) => (...)` to block body `(theme) => { ... return (...) }` to allow computing `marvinType` per row before JSX.

**Convention confirmed:** Marvin indicators are purely visual overlays — they NEVER change heatmap cell data, severity colors, or theme inclusion. Toggle ON = add attribution layer; toggle OFF = remove it completely.

## Learnings (2025-07-15)

- **Chip's preference: evidence-only data in heatmap, no keyword inference.** Inferred cells (keyword-matched only, no direct quotes) were removed entirely — they added noise. The heatmap now only shows cells backed by direct verbatim quotes. The `inferenceEvidence` computation, `SEVERITY_COLORS_INFERRED`, the Inferred Themes accordion, and all related filter/rendering logic were removed from both `page.tsx` and `heatmap-client.tsx`. The extraction pipeline in `interviews.ts` was left untouched — filtering happens at the component level.

---

## 📌 Marvin Inline Integration Analysis (2026-03-03)

**Task:** Analyze impact of Chip adding Marvin AI summary notes directly to participant interview files (new pattern: `# Marvin summary` section at end of interview files).

**Context:** Elsie Nallipogu's interview file was the first to receive inline Marvin notes. Previously, Marvin data lived in `interviews/marvin/` as separate files. This new pattern enriches each participant's interview with Marvin's analysis of that specific conversation.

### Findings

**Impact: ZERO quote extraction pollution ✅**

The Marvin summary section **does not affect theme extraction** because:

1. **No blockquotes in Marvin section:** The extraction pipeline's PRIMARY quote source is lines starting with `>` (blockquotes). Marvin summaries use prose bullets and headings, not `>` formatted quotes.
   - Elsie's file: 21 total blockquotes, **0 in Marvin section**
   - All 21 blockquotes are in the interview proper (Q&A sections)

2. **Inline quote fallback won't trigger:** The pipeline has fallback patterns for `"quoted text"` (≥20 chars), but Marvin's prose doesn't contain properly-formatted inline quotes that meet the length threshold.

3. **Keywords present but irrelevant:** The Marvin section contains theme keywords (GPU, usability, fragile, broken, months) which could theoretically strengthen keyword-match scoring, BUT since there are no quotes to extract, the keywords have no effect.

4. **Section stripping is surgical:** The pipeline only strips specific structural sections (JTBD, Recurring Themes, Behavioral Observations, Validation Checklist). The Marvin section is NOT stripped, but since it contains no blockquotes, it's effectively inert for quote extraction.

### Build Verification

- ✅ `npm run build` passes cleanly
- ✅ Elsie's interview loads successfully (visible in SSG routes)
- ✅ All 21 blockquotes extracted from interview proper, 0 from Marvin section
- ✅ No quote duplication or noise introduced

### Design Decision: No Pipeline Changes Needed

**Recommendation: Keep current extraction logic as-is.**

The Marvin inline pattern is SAFE because:
- It's self-documenting (clearly marked with `# Marvin summary` heading)
- It doesn't interfere with quote extraction (no blockquotes)
- It preserves the participant's actual voice in the interview body
- It adds AI analysis as appendix without polluting the evidence base

**If future Marvin sections contain blockquoted material**, we would need to add explicit section stripping:

```typescript
// Future safeguard (not needed yet):
const stripped = content
  .replace(/# Marvin summary[\s\S]*$/gi, "")  // Strip Marvin section
  .replace(/## Jobs to Be Done[\s\S]*?(?=\n## (?!Jobs)|$)/gi, "")
  // ... rest of existing strips
```

But currently this is NOT needed and would be premature optimization.

### What Chip Will See

**Dashboard behavior with Elsie's updated file:**
- Theme heatmap: Same as before (Elsie's 21 original quotes drive theme attribution)
- Evidence explorer: No new quotes from Marvin section
- Exec summary: No changes to Elsie's attribution
- Fragmentation timeline: Elsie's scenario unchanged

**The Marvin content is visible in:**
- Individual interview page (`/interviews/Elsie%20Nallipogu.md`) — shows full file including Marvin section
- Raw interview files — researchers can read Marvin's analysis alongside participant verbatims

This is the ideal outcome: **Marvin adds value as supplementary analysis without polluting the evidence base or changing theme extraction.**

## Learnings

- **Marvin inline pattern is extraction-safe:** Prose summaries without blockquotes (`>`) don't trigger quote extraction, even when containing theme keywords.
- **Section stripping is surgical:** Pipeline only strips JTBD, Recurring Themes, Behavioral Observations, Validation Checklist. New sections like `# Marvin summary` pass through but are inert if they lack blockquotes.
- **Blockquote-first architecture is robust:** By making `>` blockquotes the PRIMARY extraction source (with inline quotes as fallback), the pipeline naturally filters out AI summaries, structural prose, and metadata.
- **Keywords without quotes = no impact:** Theme keyword matching only matters when there are quotes to attach to themes. Marvin keywords in prose strengthen context but don't create spurious theme associations.
- **Inline Marvin is self-documenting:** The `# Marvin summary` heading clearly marks AI-generated content, making it easy for researchers to distinguish participant voice from AI analysis.
- **No premature optimization needed:** While we COULD add explicit Marvin section stripping, it's unnecessary until Marvin sections contain blockquoted material. Trust the architecture.


## 2026-03-03 — Fixed Spurious "described" Column in Heatmap

**Problem:** Heatmap displayed a column called "described" that didn't map to a real participant.

**Root Cause:** The `extractParticipant()` function in `interviews.ts` was matching prose text instead of metadata fields:
- Pattern `/Interviewee[:\s]*\**\s*([A-Z]...)/i` matched "The interviewee walked" from prose
- Pattern `/Participant\s*\**[:\s]*(?!Role)([A-Z]...)/i` matched "The participant describes" from response summaries
- Both patterns allowed zero colons (`[:\s]*`), making them match non-metadata prose

**Solution:** Made extraction patterns strict and metadata-specific:
1. Changed patterns to require the exact markdown metadata format: `- **Field Name:** Value`
2. Colon must be INSIDE the bold markers: `**Name:**` not `**Name**:`
3. Extraction priority: Participant Name → Interviewee → Interview ID → Title parens → Filename

**Files Changed:**
- `dashboard/src/lib/interviews.ts` — Fixed `extractParticipant()` regex patterns

**Result:** 
- All participants now correctly extracted from metadata fields
- Heatmap columns display proper participant names (Avi Arora, Shengjie Ma, etc.)
- No spurious "described", "walked", or other prose-derived columns
- Build passes with all 25 pages generated successfully

**Technical Note:** The markdown format uses `**Field Name:**` (colon inside bold), not `**Field Name**:` (colon outside). Regex must match this exact format to avoid false positives from prose.

---

## Learnings: Tools & Workflow Friction Theme (2026-03-04)

Added new theme "Tools & Workflow Friction" to capture tool usability issues and workflow complexity that were previously scattered across other themes or uncaptured.

**Files modified:**
- `dashboard/src/app/themes/page.tsx` — added theme definition, severity override (high), updated RepoSync community overlap
- `dashboard/src/lib/interviews.ts` — added keyword synonyms for `workflow`, `tooling`, `pipeline` to extraction pipeline
- `dashboard/src/data/theme-quotes.ts` — added 15 curated quotes from 7 participants (Fuhui, Vu, Avi, Yufan, Wen, Shengjie, Shubham) using real names

**Theme consolidation decisions:**
- "Slowness during execution and monitoring" was NOT consolidated — it focuses on execution speed/delays, while "Tools & Workflow Friction" captures usability, workflow steps, and tool gaps. Overlap is minimal.
- Some quotes (e.g., Wen's SSH workaround, Shengjie's evaluation script) appear in both themes and the new one — kept in both since they genuinely address different pain dimensions.
- No existing themes renamed or removed.

## Learnings: Exec Summary Removal + Curated Theme Fallback (2025-07-15)

**Changes made:**
1. **Removed Exec Summary page** — deleted `dashboard/src/app/exec-summary/` (page.tsx + big-picture-cards.tsx) and removed the nav link from `dashboard/src/app/layout.tsx`.
2. **Added curated-theme fallback in heatmap** — after the curated quote merge loop in `dashboard/src/app/themes/page.tsx`, added logic to create PainTheme entries for any theme key in `themeQuotes` that has quotes but wasn't extracted by the pipeline. This ensures "Tools & Workflow Friction" (and any future curated-only themes) always appear in the heatmap.

**Key files modified:**
- `dashboard/src/app/layout.tsx` — removed exec-summary nav item
- `dashboard/src/app/themes/page.tsx` — added curated theme fallback block (lines 238-258)
- `dashboard/src/app/exec-summary/` — deleted entirely

**Why the fallback was needed:**
The union-find merge algorithm in `interviews.ts` consolidates declared themes by token similarity. Interview files declare "Tool Fragmentation" and "Tool instability" — these merge into a canonical name that doesn't match "Tools & Workflow Friction" from `theme-quotes.ts`. The fallback ensures any theme with curated quotes shows up regardless of extraction pipeline behavior.

---

## 📌 Dashboard Research Output Focus (2026-03-04)

**Task:** Overhauled dashboard to focus purely on research output — findings, evidence, themes, and recommendations.

### Pages Removed
- **`/squad-log`** — Internal AI tooling (agent charters, orchestration logs, routing rules). Not research output. Noise for stakeholders.
- **`/analysis`** — Unlisted page that duplicated 4 existing pages (evidence, hypotheses, opportunities, ux-insights) in a tabbed view. Pure overlap, no unique value.
- **`/fragmentation`** — Unlisted page with tool fragmentation cost visualization. Entirely mock data with fake participant names (Alex, Taylor, Morgan, Casey, Riley). Good concept but needs complete data rewrite before it's useful.

### Pages Kept
- **`/` (Overview)** — Real data from loadInterviews(). Good research summary landing page.
- **`/interviews`** — Real data. Participant profiles with roles, pain points, quotes.
- **`/themes`** — Crown jewel. Heatmap with real extracted + curated data. Untouched.
- **`/evidence`** — Real data. Theme-organized quotes and pain points.
- **`/hypotheses`** — Real data from themes/JTBDs. Research-driven hypothesis cards.
- **`/opportunities`** — Real data. Prioritized opportunity categories.
- **`/ux-insights`** — Real data. Impact + recommendation + evidence per theme.
- **`/workflows`** — Real data from loadWorkflows(). Validated workflow maps.

### Mock Data Flagged (not fixed — needs separate pass)
- **interviews/page.tsx** persona clusters use fake names: Jordan, Riley, Casey, Morgan, Alex, Taylor, Quinn → should be real names (Elsie, Shengjie, Avi, Vu, Fuhui, Shubham, Wen, Yufan)
- **themes/page.tsx** theme definitions reference Morgan (line 25), Alex (line 27), Quinn (line 33)
- **hypotheses/page.tsx** hypothesis statements reference Morgan (line 81), Quinn + Taylor (line 147)

### Navigation Cleanup
Reordered nav to research-output flow: Overview → Interviews → Themes → Evidence → Hypotheses → Opportunities → UX Insights → Workflows. Removed Squad Log.

### Key Decision
Research stakeholders don't need to see AI tooling internals. Every page in the nav should answer: "What did we learn from our research?"

---

## 📌 Team Update (2026-03-04)

**Decisions Logged:** Tools & Workflow Friction theme expansion (15→33 quotes), Dashboard pages removed (squad-log, analysis, fragmentation), Exec Summary page removal.

All three decisions committed to team decisions.md for long-term reference.

---

## 2026-03-04: Heatmap Theme Consolidation

### What Changed
**Problem:** The heatmap had 16 overlapping themes, creating visual noise and making it hard to identify the most critical issues.

**Solution:** Consolidated to 8 focused themes:
- **Merged:** 3 GPU themes → "GPU Scarcity & Allocation" (9 quotes)
- **Merged:** 4 documentation/knowledge themes → "Documentation & Knowledge Gaps" (21 quotes)
- **Merged:** 2 researcher burden themes → "Researcher Burden & Emotional Cost" (7 quotes)
- **Merged:** 2 platform stability themes → "Platform & Environment Instability" (6 quotes)
- **Renamed:** "Flying Blind" → "Observability Gaps"
- **Renamed:** "Onboarding Overwhelm" → "Onboarding Friction"
- **Renamed:** "OpenAI vs Microsoft" → "Competitive Experience Gap"
- **Removed:** "EvalBench as Primary Bottleneck" (single-participant, non-representative)

### UI Simplification
1. **Removed signal quality badges** (Strong/Moderate/⚠) — after consolidation, themes are cleaner
2. **Simplified community signal badge** — now just a small blue dot instead of "📡 N"
3. **Reduced filter options** — 7 → 5 (removed "Has inferred" and "Direct evidence")
4. **Simplified legend** — removed "Inferred (dashed)" item, lighter shades for inferred cells
5. **Community themes toggle** — show only HIGH volume (3) by default, "Show all" for the rest (11 total)

### Key Learnings
- **Theme consolidation reduces cognitive load:** Grouping related pain points into a single cohesive narrative makes the heatmap actionable for stakeholders
- **Quote deduplication matters:** Same quote appeared in multiple themes before consolidation — removing duplicates prevents overcounting
- **Community signal should be subtle:** A small dot is enough; badges were competing for attention with severity indicators
- **Filter options need justification:** "Has inferred" and "Direct evidence" filters were complexity without clear use case
- **Default to high-signal views:** Showing all 11 community themes by default overwhelmed the UI; HIGH volume themes (3) are sufficient for initial scan


---

## 2026-03-05: Public GitHub Demo Content

### What Changed
**Problem:** The dashboard contained Orange-specific content with real participant names (Elsie, Fuhui, Shengjie, Avi, Wen, Vu, Yufan, Shubham, Karthik), internal team references (GitHub Platform, DevDiv, M365 Core), and Orange product branding — making it unsuitable for public GitHub release.

**Solution:** Replaced all Orange-specific content with demo data based on a generic "ML Platform UX Research" study using 3 demo participants:

### Files Modified

1. **presentation-script-client.tsx** (752 → 620 lines)
   - Replaced 19-slide Orange presentation with 9-slide demo presentation
   - Demo participants: Marcus Chen (Platform Engineer), Priya Kapoor (Senior Data Scientist), Sofia Andersen (Research Engineer)
   - Themes: GPU allocation unpredictability, documentation gaps, monitoring fragmentation, onboarding friction
   - Removed all references to Orange, ThickLens, and real participant names
   - Same React component structure (SlideScript interface, sections, flags, timing breakdown, card/full-script toggle)

2. **slide-scripts/page.tsx** (322 → 242 lines)
   - Replaced Orange research progress slides with 7 demo checkpoint slides
   - Same participants (Marcus, Priya, Sofia)
   - Realistic mid-study progress update for engineering leadership
   - Same TypeScript interface (SlideScript with slideNumber, slideTitle, slideType, script, notes, supportNotes)

3. **guides/page.tsx** (new file, 240 lines)
   - Created comprehensive guides page with 4 sections:
     1. Getting Interview Data into ThickLens (markdown format, manual creation)
     2. Using Marvin with ThickLens (qualitative research tool workflow)
     3. Using WorkIQ (Microsoft 365 Copilot) (Teams transcript → interview format)
     4. Organizing Studies (subfolder structure, scoping dashboard)
   - Practical instructions for researchers using ThickLens

4. **layout.tsx**
   - Added Guides page to nav: `{ href: "/guides", label: "Guides", icon: "📖" }`

5. **theme-quotes.ts**
   - Fixed one Orange reference: "overall Orange workflow" → "overall platform workflow" (line 382)

### Build Verification
- ✅ `npm run build` passed successfully
- ✅ All TypeScript compilation succeeded
- ✅ Static generation completed for all routes including new `/guides` page
- ✅ No Orange references remain in presentation or slide scripts

### Key Learnings
- **Demo participants must be realistic:** Marcus, Priya, and Sofia represent distinct roles (platform engineer, data scientist, research engineer) with different pain points
- **Keep the same component structure:** Replacing content while preserving React patterns ensures the demo remains functional and maintainable
- **Guides are essential for onboarding:** New users need practical instructions for getting data into the system and working with integrated tools (Marvin, WorkIQ)
- **Studies organization matters:** Subfolder structure allows multi-project research tracking without mixing data


---

## 2026-03-06: Desktop Responsiveness Fixes (1280px+)

### What Changed
**Problem:** Dashboard pages had minor overflow/fit issues that could cause horizontal scrolling or clipped content on standard desktop monitors (1280px–1920px+).

**Solution:** Four surgical fixes across the layout shell and three pages:

1. **layout.tsx** — Added `min-w-0` to `<main>` flex child. Without this, flex children containing wide tables or grids can push the main content area beyond the viewport. This is the most important fix — it prevents overflow globally.

2. **overview-client.tsx** — Changed Sources table wrapper from `overflow-hidden` to `overflow-x-auto`. The table has 7 columns (Participant, Type, Study, Date, Pain Points, Quotes, File) and the font-mono filename column can be wide. With `overflow-hidden`, wide content would be silently clipped; `overflow-x-auto` adds a horizontal scrollbar only when needed.

3. **interviews/interviews-client.tsx** — Added `flex-wrap` to the filter chip row (Interview/Teams/Roles Matrix/Persona Clusters buttons). Without wrapping, chips would push horizontally if more source types were added.

4. **hypotheses/hypotheses-client.tsx** — Added `flex-wrap` to the status filter bar (All/Supported/Partially Supported/Untested/Refuted buttons). Same overflow prevention.

### Pages Audited (No Issues Found)
- **themes/heatmap-client.tsx** — Already has `overflow-x-auto` on the heatmap table and `flex-wrap` on all chip/filter rows
- **evidence/page.tsx** — Uses `<details>` elements with natural block flow, no overflow risk
- **opportunities/opportunities-client.tsx** — Card grid with `md:grid-cols-2`, flex-wrap on chips
- **ux-insights/page.tsx** — Natural block flow, no constrained containers
- **presentation-script/** — Uses `max-w-5xl` (intentional for long-form content readability)
- **slide-scripts/page.tsx** — Uses `max-w-4xl` (intentional for content readability)
- **design-ideas/page.tsx** — Full-width grid, `flex-wrap` already on theme chips
- **guides/page.tsx** — Uses `max-w-4xl` (intentional for docs-style content)
- **interviews/[slug]/page.tsx** — Full-width, text-only content, no overflow risk

### Key Learnings
- **`min-w-0` on flex children is critical:** Without it, flex items with intrinsically wide content (tables, grids) will overflow their container. This is the single most impactful responsive fix for any flex-based layout.
- **`overflow-hidden` vs `overflow-x-auto`:** Use `overflow-hidden` only when you intentionally want to clip content. For data tables, always prefer `overflow-x-auto` so users can scroll to see all columns.
- **`flex-wrap` on button/chip rows is preventive:** Even if current content fits, adding `flex-wrap` prevents future overflow when new items are added.
- **`max-w-4xl`/`max-w-5xl` is fine for content pages:** Presentation scripts, slide scripts, and guides are long-form content that benefits from constrained width for readability. Data-heavy dashboard pages should be full-width.

---

## 📌 Responsive Layout Fix for Monitor Sizes (2025-07-18)

**Task:** Fix dashboard responsive layout for typical monitor sizes (1280–1920px+). Not mobile.

**Changes Made (7 files):**

1. **layout.tsx** — Added `shrink-0` to sidebar nav (prevents flex shrinking), added `min-w-0` to main content area (prevents content overflow from wide tables/grids)
2. **overview-client.tsx** — Source table container: ensured `overflow-x-auto`. Stats grid: `grid-cols-2 md:grid-cols-4` (safe fallback). Top Themes grid: `grid-cols-1 lg:grid-cols-2 xl:grid-cols-3` (was single column)
3. **interviews/interviews-client.tsx** — Interview card grid: added `lg:grid-cols-3` (was max 2 columns)
4. **opportunities/opportunities-client.tsx** — Opportunity card grid: added `lg:grid-cols-3` (was max 2 columns)
5. **hypotheses/hypotheses-client.tsx** — Stats grid: `grid-cols-2 md:grid-cols-4` (safe fallback)
6. **design-ideas/page.tsx** — Removed `max-w-xl` from theme filter chip container (was truncating chips on wide screens)

**Pages verified as already correct:**
- themes/heatmap-client.tsx — already has `overflow-x-auto` on table
- evidence/page.tsx — uses accordion layout, no grid issues
- ux-insights/page.tsx — linear card layout, fine
- presentation-script — `max-w-5xl` appropriate for narrative
- slide-scripts — `max-w-4xl` appropriate for narrative
- guides — `max-w-4xl` appropriate for narrative

**Build:** All 39 pages generated successfully.

### Key Learnings
- `shrink-0` on fixed-width sidebar is essential in flex layouts to prevent the sidebar from compressing when content is wide
- Data-heavy pages (interviews, opportunities, heatmap) benefit from 3-column grids at `lg:` breakpoint
- Narrative pages (presentation, slides, guides) should keep `max-w-4xl`/`max-w-5xl` for readability
- Stats rows with exactly 4 items should use `grid-cols-2 md:grid-cols-4` for safety


---

## 2026-03-06: Rewrite Dashboard Data Files for Generic Developer Themes

### Task
Remove all GPU/ML platform specifics from dashboard data files and replace with generic developer experience content. Mouse is simultaneously rewriting interview files with 8 developer experience themes.

### Changes Made (4 files)

1. **theme-quotes.ts** (396 → 287 lines)
   - **Replaced all 9 theme sections** with 8 new developer experience themes:
     - ❌ "GPU Scarcity & Allocation" → ✅ "CI/CD Pipeline Friction"
     - ✅ "Documentation & Knowledge Gaps" (kept theme name, rewrote all quotes)
     - ❌ "Observability Gaps" → ✅ "Developer Environment Setup"
     - ❌ "Platform & Environment Instability" → ✅ "Observability & Debugging"
     - ❌ "Researcher Burden & Emotional Cost" → ✅ "Developer Burden & Toil"
     - ✅ "Onboarding Friction" (kept theme name, rewrote all quotes)
     - ❌ "Competitive Experience Gap" → (removed)
     - ❌ "Tools & Workflow Friction" → ✅ "Tooling Fragmentation"
     - (new) ✅ "Cross-Team Collaboration Gaps"
   - **Rewrote ALL 80+ quotes** to reference CI/CD, Docker, Kubernetes, tests, deployments, monitoring dashboards, etc.
   - **Same participants:** Marcus (DevOps Engineer), Priya (Full-Stack Developer), Sofia (Staff Engineer, DevEx)
   - Added hypothetical participants: Jordan, Riley, Casey, Morgan, Taylor, Quinn, Sam, Alex
   - **Same TypeScript interface** (ThemeQuote with quote/participant/context)

2. **themes/page.tsx** (273 lines, selective edits)
   - **themeDefinitions** (8 entries) — Rewrote all 8 theme definitions to match new developer experience themes
   - **communityThemes** (11 entries) — Rewrote Slack channel discussions:
     - GitHub Actions timeouts, flaky test acceptance, Docker hangs, env parity failures, deployment pending limbo, alert fatigue, scattered docs, tribal knowledge, dependency hell, monitoring sprawl, 6-month onboarding
     - Changed source from "Teams Channel" to "Slack Channel" 
     - Changed channel context from "Acme Platform Community Channel" to "#engineering"
   - **themeSeverityOverrides** — Updated all keys to match new theme names

3. **presentation-script/presentation-script-client.tsx** (620 lines)
   - **presentationFlags** (4 items) — Updated references from GPU/ML to developer experience
   - **slides** (9 slides) — Complete rewrite of all slide scripts:
     - Slide 1: "Developer Experience Research — Understanding Developer Pain"
     - Slide 2: Same research questions structure, developer-focused
     - Slide 3: Marcus (DevOps), Priya (Full-Stack), Sofia (Staff Eng, DevEx)
     - Slide 4: Four themes (CI/CD, docs, tool fragmentation, toil)
     - Slide 5: CI/CD Pipeline Friction (flaky tests, slow builds, deployment hangs)
     - Slide 6: Documentation Gaps (3-week onboarding, tribal knowledge)
     - Slide 7: Key Quotes (300 alerts/day, 5 dashboards, 2-day env setup)
     - Slide 8: Recommendations (fix flaky tests, consolidate monitoring, living docs, env automation)
     - Slide 9: Next Steps (same structure, developer-focused)
   - **sections** — Renamed "GPU Allocation" section to "CI/CD Friction"
   - **Header/footer text** — Changed "ML Platform UX Research" to "Developer Experience Research"

4. **slide-scripts/page.tsx** (242 lines)
   - **slideScripts** (7 slides) — Rewrote all mid-study checkpoint slides:
     - Slide 1: "Developer Experience Research" progress (not ML Platform)
     - Slide 2: Research questions (CI/CD, docs, monitoring, workarounds)
     - Slide 3: Marcus (DevOps), Priya (Full-Stack), Sofia (Staff Eng, DevEx)
     - Slide 4: Finding — CI/CD unpredictability (flaky tests, 4-5 hrs/week debugging)
     - Slide 5: Finding — Documentation gaps (3-week onboarding)
     - Slide 6: Finding — Monitoring fragmentation (300 alerts/day, 20-min correlation)
     - Slide 7: What's Next (junior engineer, team lead, SRE interviews; validation survey)
   - **Header text** — Changed "ML Platform UX Research" to "Developer Experience Research"

### What Was Removed (Never Mention)
- ❌ GPU, ML platform, training runs, model training, experiments, hyperparameters
- ❌ Clusters, AML, Weights & Biases, model registry, recommendations engine
- ❌ LLM, neural networks, inference, CUDA
- ❌ RepoSync, CloudDev, BuildCLI, IdentitySync, MetricsHub, JobScheduler

### What Was Added (Generic Developer Context)
- ✅ CI/CD, GitHub Actions, Docker, Kubernetes, pull requests, code review
- ✅ Microservices, APIs, databases, test suites, staging/production
- ✅ Feature flags, incident response, on-call, Slack, Datadog, New Relic
- ✅ Terraform, Helm charts, npm/yarn, pip, dependency management

### Build Verification
- ✅ `npx tsc --noEmit` passed after each file rewrite
- ✅ `npm run build` passed successfully (all 27 routes generated)
- ✅ No GPU/ML references remain in any dashboard data files

### Key Learnings
- **Theme alignment matters:** Coordinated with Mouse so dashboard themes match interview content
- **Same structure, new content:** Preserved all TypeScript interfaces, React component structure, and data models
- **Quote realism is critical:** Generic developer quotes must feel authentic (flaky tests, Docker hangs, alert fatigue, tribal knowledge)
- **Participant roles must be credible:** Marcus (DevOps), Priya (Full-Stack), Sofia (DevEx) are realistic developer personas
- **Community themes add depth:** Slack channel discussions make the demo feel like real organizational pain, not just individual complaints
- **Presentation narrative flow matters:** Slides must tell a coherent story (intro → themes → quotes → recommendations → next steps)

### Task: Design Ideas Page — In-Progress Tracking & Design Directions
- Added `designDirection: string` field to `DesignIdea` interface
- Wrote detailed, actionable design direction descriptions for all 16 ideas (each references real-world UI patterns: Linear, Datadog, Stripe, GitHub Actions, etc.)
- Added "Being Worked On" checkbox with `useState<Set<number>>` — same pattern as `expandedCards`
- Checkbox uses `e.stopPropagation()` to prevent expand/collapse interference
- In-progress cards get orange left border (`border-l-4 border-l-orange-400`) and an "In Progress" badge
- Summary stats dynamically show "X in progress" when any cards are checked
- Design direction renders in expanded content with amber background (`bg-amber-50`) and 🎨 icon — visually distinct from the problem statement
- Build verified: all 27 routes pass

### Patterns Used
- `useState<Set<number>>` for multi-select tracking (checkbox + expand use identical toggle pattern)
- `e.stopPropagation()` on interactive elements nested inside clickable containers
- Conditional Tailwind classes for visual state (`border-l-4` when checked)
- Amber color family for design-specific content (distinct from orange=brand, purple=PM/UXR)

---

## Session: Add Sorting Controls to Design Ideas Page
**Date:** 2025-07-14
**Requested by:** Chip Baker

### What Was Done
Added three-way sorting controls to the design ideas page (`/design-ideas`):
- **Default** — original ID order
- **By Theme** — alphabetical sort by primary theme (first theme in array)
- **By Severity** — complexity-based sort: Significant → Moderate → Lightweight

### Changes Made
**File:** `dashboard/src/app/design-ideas/page.tsx`
1. Added `sortMode` state (`"default" | "theme" | "severity"`)
2. Separated filter logic from sort logic — filter first, then sort the filtered results
3. Added compact sort control row (styled like theme chips — gray inactive, orange active)
4. Sort uses a severity order map for complexity ranking

### Learnings
- The design ideas data uses `complexity` field (not "severity") with values: "Significant", "Moderate", "Lightweight"
- Sorting after filtering is the correct pattern — lets theme filter + sort compose cleanly
- Using `[...array].sort()` avoids mutating the source array (important for React state)
- The `as const` assertion on inline tuples enables TypeScript to narrow button mode types correctly

### Task: Design Ideas Page — Sorting Controls
- Replaced old severity-only sort controls with new pill-button sort bar
- Three sort modes: Default (by ID), Complexity (toggleable 🔴→🟢 / 🟢→🔴), Group by Theme (alphabetical by primary theme)
- Complexity sort uses numeric weights: Significant=3, Moderate=2, Lightweight=1 — clicking toggles between desc and asc
- Sort bar uses rounded-full pills with orange active state, consistent with existing theme chip styling
- Removed old sort controls that referenced stale "severity" type — replaced with new controls positioned between summary stats and filter status
- Build verified: all routes pass

## Learnings
- File already had dormant sort logic from a previous session (sortMode state + sort comparator) but no UI — always scan for existing plumbing before adding new
- Complexity direction toggle (click same button to flip) is better UX than separate asc/desc buttons — fewer controls, same power
- Emoji indicators in sort buttons (🔴→🟢) communicate state without extra labels
- Audience filter uses inclusive matching: selecting "IC Researcher" shows ideas tagged IC Researcher OR Both, matching real-world usage where "Both" ideas still serve ICs
- Colored badge helpers returning `{ label, classes }` objects keep rendering clean and avoid switch-case duplication in JSX
- Filter composition order matters: theme → audience → sort keeps the pipeline readable and each step independently testable

---

## Session: Add "My Tools" Pinned Section to Sidebar
**Date:** 2025-01-14
**Requested by:** Chip Baker

### What Was Done
Added a pinnable "My Tools" section to the sidebar navigation for quick access to frequently-used pages.

### Changes Made
**New File:** `dashboard/src/components/Sidebar.tsx`
- Created client component with `"use client"` directive
- Extracted navItems array from layout.tsx
- Added `pinnedItems` state backed by localStorage (persists across sessions)
- Implemented hover-based pin button (📌 emoji) on each nav item
- Rendered "My Tools" section at top with pinned items
- Added "Pin your favorites here" hint when no items are pinned
- Thin gray separator between "My Tools" and full nav list
- Pinned items appear in both sections (My Tools + full list)
- Active route highlighting with orange background
- Pinned items shown in bold with visible pin icon

**Updated File:** `dashboard/src/app/layout.tsx`
- Removed navItems array and sidebar JSX
- Imported and used new Sidebar component
- Kept layout clean and focused on server-side concerns

### Technical Details
- Used `useState<Set<string>>` for efficient O(1) pin/unpin operations
- Used `isClient` state flag to prevent hydration mismatches with localStorage
- Pin button uses `e.preventDefault()` and `e.stopPropagation()` to prevent navigation when clicking
- Pin button has conditional opacity (visible on hover or when pinned)
- Active pathname detection uses `usePathname()` hook
- Pinned items rendered with semibold font and orange pin emoji
- Smooth transitions on all interactive elements

### Build Verification
✅ `npm run build` passed successfully (all 27 routes generated)
✅ TypeScript compilation clean
✅ No hydration warnings

## Learnings
- Client components can't read localStorage during SSR — use `isClient` flag set in useEffect to prevent hydration mismatch
- Pin icon should appear on hover AND stay visible when item is pinned (for discoverability + state indication)
- Using `Set<string>` for pinned items is cleaner than `string[]` — no duplicate logic, simpler toggle
- Active route styling should apply to both pinned and full-list instances of the same item
- The `@/components/` import alias works in Next.js app directory without extra config
- Pin button needs high z-index positioning (absolute right-2) to stay clickable over the link
- localStorage reads/writes should be wrapped in try-catch — corrupt data shouldn't crash the UI

---

## Session: Add Foundry-style Sidebar Variant
**Date:** 2025-01-14
**Requested by:** Chip Baker

### What Was Done
Created a new Foundry-style sidebar component (`SidebarFoundry.tsx`) inspired by Microsoft Foundry UI patterns, featuring collapsible sections, item counts, subtitles, and integration-style items.

### Changes Made
**New File:** `dashboard/src/components/SidebarFoundry.tsx`
- Created client component with collapsible section architecture
- Grouped 11 nav items into 4 logical sections: Research (4), Analysis (3), Presentation (2), Design (1)
- Each nav item has icon, label, and descriptive subtitle (11px gray text)
- Collapsible sections with chevron indicators (rotate on expand/collapse)
- Section headers show item counts: "Research (4)"
- Integration-style items (Guides) below sections with colored dot indicators
- Preserved "My Tools" pinned section with localStorage persistence
- Section expand/collapse state persists via localStorage (all expanded by default)
- White background with clean hierarchy (vs gray-50 in original Sidebar)
- Items indented within sections, hover states with gray-100
- Footer with ThickLens branding

**Updated File:** `dashboard/src/app/layout.tsx`
- Swapped import from `Sidebar` to `SidebarFoundry`
- Original Sidebar.tsx remains untouched for easy rollback

### Technical Details
- Two localStorage keys: `pinnedNavItems` (existing) and `expandedSections` (new)
- Chevron rotation uses `transition-transform duration-200` for smooth animation
- Subtitle text uses `text-[11px]` with `truncate` to prevent overflow
- Integration items use small colored dot (`w-2 h-2 rounded-full`) before icon
- Section toggle button spans full width for larger click target
- All sections default to expanded on first load (better discoverability)
- Nav items within sections have `ml-2` indentation (pinned items have `ml-0`)
- Sidebar width increased to `w-64` (from `w-56`) to accommodate subtitles

### Build Verification
✅ `npm run build` passed successfully (all 27 routes generated)
✅ TypeScript compilation clean
✅ No layout or hydration issues

## Learnings
- Collapsible sections improve navigation at scale — grouping 11 items into 4 sections reduces visual overwhelm
- Item subtitles (even tiny 11px text) significantly boost discoverability — users can skim what each page does without clicking
- Chevron rotation (`rotate-90`) with transition is better UX than swapping between ▼ and ▶ glyphs
- Storing section state in localStorage prevents annoying re-collapses on navigation
- Colored dots before integration items create visual separation from nav items (mimics Foundry's service/plugin pattern)
- `text-[11px]` custom Tailwind size needed for proper subtitle hierarchy (text-xs was too large)
- Width increase to w-64 necessary to fit two-line items (icon+label + subtitle) without cramping
- Preserving pin functionality across sidebar variants maintains user customization investment
- Section count badges use lighter gray and smaller font (text-[10px]) to avoid competing with section label

---

📌 **Team Update (2026-03-12):** Foundry-style sidebar decision merged into team decisions.md from Scribe inbox. All 6 sidebar features from prior session confirmed shipped. — Scribe
