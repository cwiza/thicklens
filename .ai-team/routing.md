# Work Routing

How to decide who handles what.

## Routing Table

| Work Type | Route To | Examples |
|-----------|----------|----------|
| Pain point analysis | Pain Analyst | "What are the top pain points?", "How many people mentioned GPU issues?", clustering pains |
| Journey/workflow mapping | Journey Mapper | "Map Wen's workflow", "Where do users context-switch?", friction identification |
| Opportunity prioritization | Opportunity Ranker | "What should we fix first?", "Quick wins?", ranking UX opportunities |
| Evidence review & critique | Counter-Analyst | "Is this finding reliable?", "Challenge the assumptions", flag weak evidence |
| Cross-interview analysis | Pain Analyst + Journey Mapper | Fan out — both analyze, Opportunity Ranker synthesizes |
| New interview added | Pain Analyst + Journey Mapper | Re-analyze corpus, update findings |
| "Analyze everything" | All analysts | Fan out all four analysts in parallel, Counter-Analyst reviews after |
| Session logging | Scribe | Automatic — never needs routing |

## Rules

1. **Eager by default** — spawn all agents who could usefully start work, including anticipatory downstream work.
2. **Scribe always runs** after substantial work, always as `mode: "background"`. Never blocks.
3. **Quick facts → coordinator answers directly.** Don't spawn an agent for "how many interviews do we have?"
4. **"Analyze" or "Team, ..." → fan-out.** Spawn Pain Analyst + Journey Mapper in parallel, then chain Opportunity Ranker, then Counter-Analyst reviews.
5. **New interview detected** — re-run Pain Analyst and Journey Mapper to incorporate new data.
6. **Counter-Analyst runs after other analysts** — needs their findings as input to critique.
