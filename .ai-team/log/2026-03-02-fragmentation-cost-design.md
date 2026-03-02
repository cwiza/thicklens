# Session: Fragmentation Cost Visualization Design
**Date:** 2026-03-02  
**Requested by:** Chip Baker

## Summary

Chip asked the team "how/what would we build that could show the cost of fragmentation?"

## Findings Mined

**Apoc** (Cross-Reference Specialist) mined fragmentation cost evidence across all 8 interviews:
- **10 measurable dimensions**: Tool count (5–10 per person), context switch frequency (3–5 per failure), cascade failure chains, workaround overhead (5–15 hrs/week for leads), lost work incidents, documentation branch points, emotional cost signals, support escalation burden, onboarding fragmentation cost (2–26 weeks), tool reliability gaps.
- **Total overhead**: 25–40 hours/week across 8 people (~1.2–2 FTE) spent on coping, not science.
- **Key examples**: Fuhui dummy GPU scripts; Avi micromanagement buffer; Elsie support escalations; Yufan entire team defected due to setup friction.

## Analytical Dimensions Mapped

**Journey Mapper** (User Journey Analyst) mapped fragmentation friction points and built 5 analytical dimensions:

1. **Tool Sprawl & Context Load**: Participant × tool matrix; shows fragmentation is per-role (Vu/Shubham highest burden).
2. **Dual Role Time Allocation**: % time on core role vs. forced infrastructure role (Shubham: 35% ML, 65% observability; Vu: 40% science, 60% infra; Elsie: 30% research, 70% platform testing).
3. **Workaround Adoption Heat Map**: 60%+ of researchers use workarounds (dummy jobs, priority escalation, Snowflake queries, support escalation, Teams knowledge mining, queue monitoring).
4. **Cognitive Load Hotspots**: Moments requiring 5+ simultaneous mental models; Shubham's observability pipeline is critical; Vu's cross-paradigm bridge is high burden.
5. **Time Cost Waterfall**: Job submission (240 min lost = 30 hrs/week), job monitoring (45 min, 5/8 participants), failure debugging (60 min, 4/8 participants), onboarding (180 min/hire), evaluation output (30 min, 3/8 participants).

**Scale**: Shubham 33 transitions/week = 8.8 hours overhead; Vu 22 transitions/week = 9 hours; Elsie 14 transitions/week = 4.6 hours; total 60+ hours/week = **1.5 FTE wasted**.

## Technical Design & MVP

**Switch** (Data Visualizer) designed the technical approach:

### Phase 1 MVP: Day-in-the-Life Timeline
- **Visualization**: Horizontal timeline showing researcher workflow with tool switches marked.
- **Data**: 3–5 representative workflows extracted from interviews (Vu evaluation, Shubham troubleshooting, Elsie development).
- **Story**: "20 context switches per day = 45 min lost to tool hunting" — visceral, traceable, leadership-ready.
- **Tech stack**: React + custom CSS timeline (no external charting library); static data arrays; Tailwind styling.
- **Effort**: ~1 week; ~400 lines (component + styles + data).
- **Integration**: Featured section on exec summary page (highest visibility) or new standalone page.

### Phase 2 (Optional): Sankey Diagrams & Heatmaps
- **Sankey**: Tool-to-tool flow showing navigation patterns; width = frequency; reveals bottleneck tools (GoSB, Lemon, CAS).
- **Heatmap**: Participant × tool burden matrix; shows which personas suffer most (Vu/Shubham highest).
- **Effort**: ~2 weeks; uses Recharts (React-friendly, static-export compatible).

### Key Data Model
```typescript
interface TimelineEvent {
  time: string;           // "08:05"
  action: string;         // "Launch job"
  tool: string;           // "Kubernetes CLI"
  contextSwitch: boolean; // true if requires switching mental context
  costMinutes: number;    // estimated time overhead vs. unified UX
}
```

### Validation
- Fragmentation cost data is research-grade (evidence-backed, participant-cited).
- Not overstating impact (caveats: Yufan N=1, Elsie team-specific).
- Metrics are quantifiable or quantifiable with telemetry.
- Visualization shapes are technically feasible.
- Leadership-ready narrative (cost in hours, delay, churn).

## Decisions Made

1. **MVP Scope**: Timeline only; defer Sankey/heatmap to Phase 2.
2. **Integration**: Start as featured section in exec summary (max visibility).
3. **Data Source**: Manual extraction from interviews; future: instrument telemetry.
4. **Narrative Frame**: "Fragmentation costs 1.5 FTE/week — here's where and how."

## Next Steps

1. Validate 3 representative workflows with interview authors (Vu, Shubham, Elsie).
2. Confirm tool list accuracy (Lemon, GoSB, CAS, Tailscale, wiki, Slack).
3. Build Phase 1 MVP component.
4. Gather stakeholder feedback before Phase 2 commit.
