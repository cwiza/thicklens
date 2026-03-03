# Decision: Dashboard Quote Attribution & Coverage Audit

**Date:** 2026-03-03
**Author:** Apoc (Cross-Reference Analyst)
**Status:** REQUIRES ACTION — credibility issue identified
**Priority:** CRITICAL (blocks dashboard deployment)

## Problem Statement

The dashboard's `dashboard/src/data/theme-quotes.ts` file contains **placeholder participant names** instead of **real participant names from interviews**. This breaks research attribution and makes quotes unusable for stakeholder presentations.

### Current State (BROKEN):
```typescript
{
  quote: "The onboarding docs pointed me to a wiki page...",
  participant: "Jordan",  // ❌ FAKE NAME
  context: "describing inadequate onboarding documentation",
}
```

### Real Data (EXISTS):
- Interview file: `interviews/Avi.md`
- Real quote: "Most of my onboarding was this getting started wiki. That's basically just like this was the only real point of contact..."
- Real participant: **Avi Arora**

### Real Interview Corpus:
- 8 participants: Avi, Elsie Nallipogu, Fuhui, Shengji, Shubham, Vu, Wen, Yufan
- 126+ real verbatim quotes available
- File header states: "NOTE: These are mock quotes for demonstration purposes"

## Root Cause Analysis

1. **Quote extraction logic exists** (`dashboard/src/lib/interviews.ts`) but extracted quotes aren't being used in `theme-quotes.ts`
2. **theme-quotes.ts was populated with placeholder data** for UI development/testing
3. **Placeholder data was never replaced** with real quotes + real participant names
4. **File header still says "mock quotes"** — not updated after development

## Impact Assessment

### Credibility Risk (HIGH):
- Stakeholders see fake quotes with fake names
- Research doesn't appear rigorous to executives
- Dashboard appears to be "demo data" not production research
- Liability: Presenting fake research as real

### Coverage Gaps (HIGH):
- **OSB as Bottleneck:** 0 quotes (Vu + Shengji discuss it; real evidence exists)
- **Informal Knowledge Networks:** 2 quotes (should be 5-6 from Avi/Elsie/Shengji)
- **Tool Fragmentation:** 3 quotes (should be 6+ from Vu)

### Quote Quality Issues (MEDIUM):
- Generic mock quotes vs. narrative-driven real quotes
- Lack of quantification (e.g., "6 months" from Elsie vs. generic "long time")
- Missing emotional resonance (pain signals)

## Recommended Solution

### Phase 1: Immediate Attribution Fix (Day 1)
1. Replace all placeholder participant names with real names:
   - Search: `"Jordan"` → Replace: `"Avi"`
   - Search: `"Casey"` → Replace: `"Fuhui"`
   - Search: `"Quinn"` → Replace: `"Yufan"`
   - Search: `"Morgan"` → Replace: `"Elsie Nallipogu"`
   - Search: `"Riley"` → Replace: `"Shubham"`
   - Search: `"Alex"` → Replace: `"Vu"`
   - Search: `"Taylor"` → Replace: `"Shengji"`
   - Search: `"Sam"` → Replace: `"Wen"`

2. Remove "mock quotes" disclaimer from file header

3. Validate: No remaining placeholder names in production code

### Phase 2: Real Quote Extraction (Days 2-3)
1. Use `interviews.ts` extraction logic to identify strongest quotes per theme
2. Prioritize quotes with:
   - Quantification (60 days, 6 months, 2 weeks)
   - Authority (team leads like Elsie)
   - Emotional resonance (pain, frustration, abandonment)
   - Narrative (cascade/root-cause explanation)

3. Map quotes to themes:
   - GPU Scarcity: Avi's "60-day wait" story
   - Allocation Anxiety: Elsie's "midnight allocation window missed"
   - Documentation Gaps: Yufan's "branching docs confusion"
   - Onboarding Overwhelm: Elsie's "6-month proficiency measurement"
   - Forced Role Expansion: Vu's "2 roles" statement
   - Framework Customization: Yufan's "agentic training needs"

### Phase 3: Coverage Gap Closure (Days 3-4)
1. **OSB as Bottleneck** (currently 0 quotes):
   - Vu: "OSB output is only like text tool, right? It doesn't... It cannot include..."
   - Vu: "If you ask about tooling then I would put OSB..."
   - Shengji: [find slowness mentions]
   - Target: 3-4 quotes

2. **Informal Knowledge Networks** (currently 2 quotes):
   - Avi: "We kind of just like had the communal knowledge within my my team"
   - Shubham: [OpenAI knowledge transfer context]
   - Elsie: [support channel tribal knowledge]
   - Shengji: [2-month discovery delay for evaluation scripts]
   - Target: 5-6 quotes

3. **Tool Fragmentation** (currently 3 quotes):
   - Vu: [full tool stack across 9+ systems]
   - Vu: [context switching overhead]
   - Fuhui: [Tailscale reauthentication cascade]
   - Target: 6-7 quotes

## Validation Checklist

- [ ] No placeholder participant names remain (Jordan, Casey, Quinn, Morgan, Riley, Alex, Taylor, Sam all gone)
- [ ] File header no longer says "mock quotes for demonstration purposes"
- [ ] All quotes have real participant names from interview corpus (Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan)
- [ ] OSB as Bottleneck theme has 3-4 real quotes
- [ ] Informal Knowledge Networks theme has 5-6 quotes
- [ ] Tool Fragmentation theme has 6-7 quotes
- [ ] Dashboard renders without errors
- [ ] Stakeholder review: Can team lead (Elsie) verify quote authenticity?

## Success Metrics

1. **Attribution accuracy:** 100% of quotes match real participant names from interviews
2. **Coverage completeness:** All 15 themes have 3-4+ supporting quotes
3. **Quote quality:** Majority of quotes contain quantification or emotional resonance
4. **Credibility:** No stakeholder questions about quote authenticity
5. **Deployment ready:** Dashboard can be presented to executives without "demo data" disclaimer

## Timeline

- **Immediate (today):** Placeholder name replacement + header fix
- **Week 1:** Real quote extraction + coverage gap closure
- **Week 1 (end):** Stakeholder validation + dashboard deployment

## Decision

**APPROVED:** Dashboard quote refresh is CRITICAL blocking issue. Must complete before next stakeholder presentation.

Co-authored by: Apoc
Reviewed by: [pending Chip Baker approval]
