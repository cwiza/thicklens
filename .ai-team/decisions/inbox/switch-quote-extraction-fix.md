### 📌 Decision: Quote Extraction Pipeline Overhauled

**Date:** 2026-07-09
**By:** Switch (Data Visualizer)
**Status:** SHIPPED

**What changed:**

The theme extraction pipeline in `dashboard/src/lib/interviews.ts` was only surfacing 19 of 145 extracted quotes to themes. Three bugs were fixed:

1. **PAIN_SIGNALS regex** — trailing `\b` broke stem matching (e.g., `frustrat` couldn't match "frustrated"). Fixed by removing trailing boundary and adding explicit expanded forms.
2. **Context-aware keyword matching** — quotes now check ±300 char surrounding context (not just quote text) when the interview declares a theme. A quote from a "GPU Allocation" section no longer needs the word "gpu" in the quote itself.
3. **Cross-theme dedup** — old logic stole quotes from important themes. Now only deduplicates between themes with >30% keyword overlap, keeping quotes in the most broadly relevant theme.
4. **Curated quotes key mismatch** — "Competitor Experience Gap" renamed to "OpenAI vs Microsoft Experience Gap" in `theme-quotes.ts`.

**Impact:** Themes with quotes went from 5 → 19. Total quotes in themes went from 19 → 125. All major themes now have supporting evidence visible in the dashboard.

**What team members should know:**
- The curated quotes in `theme-quotes.ts` still use sanitized participant names (Jordan, Morgan, etc.). They serve as a fallback enrichment layer on the heatmap page only. Other pages (exec-summary, analysis, opportunities) use pipeline quotes exclusively.
- If new themes are added to interviews, their names must stay consistent with `theme-quotes.ts` keys for the merge to work.
- Pain signal detection is now more permissive — new signals include `rarely`, `never work`, `by accident`, `ends up`, `0%`. If this causes false positives in future data, tighten the regex.
