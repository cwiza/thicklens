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
