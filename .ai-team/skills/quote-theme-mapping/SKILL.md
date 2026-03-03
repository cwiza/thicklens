# Skill: Quote-to-Theme Mapping & Cross-Cutting Evidence Detection

## Purpose

This skill identifies the most impactful quotes from interview transcripts and maps them to research themes, with special attention to:
1. **Cross-cutting quotes** (belong to multiple themes, show root causes)
2. **Convergent signals** (multiple participants corroborate same theme)
3. **Under-quoted themes** (evidence exists but wasn't extracted)
4. **Quote quality** (narrative-driven, quantified, emotionally resonant)

## When to Use

- **During theme analysis:** Ensure all themes have supporting quotes
- **Dashboard curation:** Selecting quotes for stakeholder-facing analysis
- **Gap analysis:** Identifying themes that need deeper interview mining
- **Cross-reference analysis:** Finding connections between themes via shared quotes

## Process

### Step 1: Extract All Verbatim Quotes
From interview markdown files, extract all blockquote sections (marked with `>` in markdown). Each quote should:
- Be 25+ characters (filter out metadata/timestamps)
- Not be a question (filter out interviewer prompts)
- Not be a heading or formatting metadata
- Contain attributed speech or first-person statement

**Example extraction:**
```
From: > "Most of my onboarding was this getting started wiki..."
Extract: "Most of my onboarding was this getting started wiki..."
```

### Step 2: Identify Theme Keywords
For each theme, create a list of keywords and related terms:
```
Theme: "GPU Scarcity & Unpredictability"
Keywords: ["gpu", "wait", "allocation", "60 day", "two minute", "variance", "inconsistent"]

Theme: "Documentation Gaps"
Keywords: ["doc", "wiki", "guide", "branch", "setup", "unclear", "undocumented"]
```

Use **KEYWORD_SYNONYMS** to catch variants:
```
- "instability" → catch "unreliable", "unstable", "flaky", "brittle"
- "overwhelm" → catch "overwhelming", "overwhelmed", "daunting"
- "fragmentation" → catch "fragmented", "scattered", "siloed"
```

### Step 3: Match Quotes to Themes
For each quote, check if it contains:
1. At least one theme keyword (case-insensitive regex match)
2. A **pain signal** (frustration, emotional resonance, quantification)

Example pain signals:
```
"I've been waiting. I had one machine that I waited for for 60 days before"
↓ matches keyword "60 day"
↓ matches pain signal "waited...60 days" (extreme quantification)
→ Assign to "GPU Scarcity & Unpredictability"
```

### Step 4: Detect Cross-Cutting Quotes
If a quote matches **multiple** themes, it's cross-cutting. Flag it:

**Example:** Yufan's "tedious setup" quote
```
Text: "It was like very tedious to get get through all this setup"
Matches themes:
  1. Documentation Gaps (keyword: "setup", signal: unclear path)
  2. Emotional Cost of Tooling (keyword: "tedious", signal: pain)
  3. Framework Customization (context: setup complexity blocks customization)

Action: Mark as cross-cutting. This quote shows how documentation
gaps cascade into emotional cost and framework blocking.
```

### Step 5: Identify Convergent Signals
If **multiple participants** mention the same theme, flag convergence strength:

**Example:** GPU Midnight Allocation Trap
```
Participant 1 (Elsie):
"The GPUs got allocated to me at midnight... by the time I woke up at 
6 AM, I missed a six-hour window"

Participant 2 (Avi):
"When your GPUs get deallocated or killed... it's like a race to the top"

Signal: CONVERGENT — affects global teams with timezone spread
Confidence: HIGH (2+ participants, specific quantification)
```

### Step 6: Detect Under-Quoted Themes
Compare theme frequency in interview corpus vs. quotes in `theme-quotes.ts`:

```
Theme: OSB as Bottleneck
Interview mentions: Vu (3 times), Shengji (2 times) = 5 total references
Quotes in dashboard: 0
Status: ⚠️ CRITICAL GAP — extract 3-4 quotes

Theme: GPU Scarcity
Interview mentions: Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan = 8/8
Quotes in dashboard: 17
Status: ✓ STRONG COVERAGE
```

## Quote Quality Rubric

**Strong Quote** (useful for stakeholder presentations):
- ✓ Quantified (numbers: 60 days, 6 months, 2 weeks)
- ✓ Emotionally resonant (pain signal: frustration, guilt, abandonment)
- ✓ Attributed to authority (team lead, domain expert)
- ✓ Narrative/explanatory (shows cause → effect, not just symptom)
- ✓ Specific, not generic

**Example strong quote:**
```
"We have measured anywhere from like up to six months for someone to get 
proficient and feel comfortable in orange. And even then we still find 
things that we're like, OK, maybe we should have done it this way versus 
that way." — Elsie Nallipogu (team lead)

✓ Quantified (6 months)
✓ Emotional (frustration: "should have done it this way")
✓ Authority (team lead with measurement)
✓ Narrative (measurement → ongoing discovery)
```

**Weak Quote** (generic, not useful):
```
"The documentation doesn't cover half the flags we actually need to use." — Casey

✗ Not quantified (what flags? which half?)
✗ Generic complaint (no emotional depth)
✗ Unknown authority (who is Casey? role?)
✗ Surface symptom, not root cause
```

## Mapping to Theme-Quotes Structure

Once quotes are selected, structure them for dashboard:

```typescript
export const themeQuotes: Record<string, ThemeQuote[]> = {
  "GPU Scarcity & Unpredictability": [
    {
      quote: "I've been waiting. I had one machine that I waited for for 60 days before.",
      participant: "Avi",  // ← REAL name from interviews
      context: "describing extreme variance in GPU allocation wait times",
    },
    {
      quote: "I once waited 60 days for a machine. Other times I request one and it shows up in two minutes. There's zero consistency.",
      participant: "Avi",
      context: "quantifying 60x variance in allocation speed",
    },
    // ... 3-4 more quotes from this theme
  ],
  // ... other themes
}
```

## Deduplication Rules

When the same quote appears in multiple themes:
1. **Only dedup between themes with >30% keyword overlap** (genuinely redundant themes like GPU Scarcity vs GPU Allocation Anxiety)
2. **Between overlapping themes, keep quote in the one with MORE participants** (broader relevance)
3. **Non-overlapping themes can share quotes** — a quote about GPU frustration can appear in both "GPU Scarcity" and "Emotional Cost of Tooling"
4. **Flag cross-cutting quotes** with notation like `[CROSS-CUTTING]`

Example:
```
Avi's GPU wait quote:
- Appears in: GPU Scarcity + GPU Allocation Anxiety (overlapping themes)
- GPU Scarcity has 7 participants, Anxiety has 7 → stays in first (tie)
- Also appears in: Emotional Cost of Tooling (non-overlapping) → stays in both
```

## Validation Checklist

- [ ] All quotes are actual verbatims from interview markdown files
- [ ] All participant names are real names from interview corpus (no placeholders)
- [ ] Each theme has 3-5 supporting quotes (at minimum)
- [ ] Cross-cutting quotes are identified and marked
- [ ] Convergent signals documented (multi-participant corroboration)
- [ ] Under-quoted themes flagged for additional mining
- [ ] Quote quality rubric applied (mostly strong quotes, <10% weak filler)
- [ ] Dashboard renders without errors

## Example Output

```
QUOTE ANALYSIS SUMMARY
================================

Theme: GPU Scarcity & Unpredictability
Quotes: 17 ✓ STRONG COVERAGE
Participants: Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan (8/8)
Convergence: HIGH — all participants mention
Top quotes:
  1. Avi: "60 days vs 2 minutes... zero consistency" [QUANTIFIED + AUTHORITATIVE]
  2. Elsie: "Midnight allocation... missed 6-hour window" [SPECIFIC + IMPACT]
  3. Avi: "Race to the top... everyone marks critical" [BEHAVIORAL INSIGHT]

Theme: OSB as Bottleneck
Quotes: 0 ⚠️ CRITICAL GAP
Participants mentioned: Vu (3x), Shengji (2x)
Real quotes available:
  - Vu: "OSB output is only text tool... doesn't include metadata"
  - Vu: "If you ask about tooling... I'd put OSB at top"
  - Shengji: [slowness references in evaluation context]
Action: Extract 3-4 quotes from Vu/Shengji
```

## Cross-Reference Analyst Notes

This skill is foundational for the Apoc role. Use it to:
1. Validate theme coverage before stakeholder presentations
2. Detect under-documented issues that need deeper interviewing
3. Find cascade patterns (single root cause affecting multiple themes)
4. Identify which participants are high-signal authorities per theme
5. Build credibility by showing multi-participant corroboration

The pattern prevents:
- Weak coverage where key themes have only 1-2 quotes
- Using fake/placeholder quotes in production
- Losing sight of convergent signals (what multiple participants agree on)
- Missing cross-cutting issues that show systemic root causes
