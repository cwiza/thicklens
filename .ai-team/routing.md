# Work Routing

How to decide who handles what.

## Routing Table

| Work Type | Route To | Examples |
|-----------|----------|----------|
| Pain point analysis | Pain Analyst | "What are the top pain points?", "How many people mentioned GPU issues?", clustering pains |
| Journey/workflow mapping | Journey Mapper | "Map Wen's workflow", "Where do users context-switch?", friction identification |
| Opportunity prioritization | Opportunity Ranker | "What should we fix first?", "Quick wins?", ranking UX opportunities |
| Evidence review & critique | Counter-Analyst | "Is this finding reliable?", "Challenge the assumptions", flag weak evidence |
| Cross-interview analysis | Pain Analyst + Journey Mapper + Apoc | Fan out — analysts analyze, Apoc cross-references, Opportunity Ranker synthesizes |
| Cross-reference patterns | Apoc | "What connects these?", persona clusters, pain cascades, workaround networks |
| Dashboard implementation | Switch | "Update the dashboard", "Add a chart for...", "Fix the heatmap", theme pipeline changes |
| Research narratives | Mouse | Exec summaries, theme definitions, stakeholder briefs, impact statements |
| New interview added | Pain Analyst + Journey Mapper | Re-analyze corpus, update findings |
| "Analyze everything" | All analysts + Apoc | Fan out all analysts in parallel, Counter-Analyst reviews after, Apoc cross-references |
| Prompt/question evaluation | Tank | "Are our interview questions good?", "How can we improve our research prompts?", prompt quality review |
| Knowledge gaps & blind spots | Oracle | "What don't we know?", "Where's our evidence thin?", "What should we ask next?", research coverage gaps |
| Dashboard UX review | Niobe | "Does this look consistent?", "Review the dashboard", UI polish, accessibility checks |
| "Improve the dashboard" | Mouse → Switch | Mouse writes content, Switch implements in code |
| Session logging | Scribe | Automatic — never needs routing |

## Rules

1. **Eager by default** — spawn all agents who could usefully start work, including anticipatory downstream work.
2. **Scribe always runs** after substantial work, always as `mode: "background"`. Never blocks.
3. **Quick facts → coordinator answers directly.** Don't spawn an agent for "how many interviews do we have?"
4. **"Analyze" or "Team, ..." → fan-out.** Spawn Pain Analyst + Journey Mapper in parallel, then chain Opportunity Ranker, then Counter-Analyst reviews.
5. **New interview detected** — re-run Pain Analyst and Journey Mapper to incorporate new data.
6. **Counter-Analyst runs after other analysts** — needs their findings as input to critique.
7. **Oracle runs after analysts + Apoc** — needs existing findings to assess what's missing vs. what's known.
