# Session Log: 2026-03-03 — Phantom Column Fix

**Requested by:** Chip Baker

## What Happened

Chip noticed a spurious "described" column in the heatmap that didn't correspond to any real participant. Switch investigated and found the root cause: the `extractParticipant()` function in `dashboard/src/lib/interviews.ts` was using overly permissive regex patterns that matched prose text instead of strict metadata fields.

### The Bug

Regex patterns like `/Interviewee[:\s]*\**\s*([A-Z]...)/i` were allowing zero colons via `[:\s]*`, which caused matches on non-metadata text:
- "The interviewee walked through end-to-end..." matched as "walked through end"
- "The participant describes their role..." matched as "described their end"

When displayed in the heatmap, the first word of these spurious matches ("described") became a phantom column.

### The Fix

Switch rewrote extraction to match ONLY markdown metadata fields with exact format requirements:
- Must start with `- **` (markdown metadata list item with bold)
- Colon must be INSIDE bold markers: `**Name:**` not `**Name**:`
- Extraction priority: Participant Name → Interviewee → Interview ID → Title parens → Filename fallback

### Directive Captured

**Interview files should keep the participant's name as the Interview ID.** User request: Do not rename interview files — they should remain named after the participant.

## Outcome

- Heatmap now correctly displays 9 participant columns: Avi Arora, Elsie Nallipogu, Fuhui Fang, Shengjie Ma, Shubham Tripathi, Vu Le, Wen Xiao, Yufan Huang, teamschat 210
- No spurious columns
- All participants extracted from proper metadata fields
- Build verified passing (25/25 pages generated)

## Files Modified

- `dashboard/src/lib/interviews.ts` — Rewrote `extractParticipant()` function

## Decisions Logged

1. **Decision: Strict Metadata-Only Participant Extraction** (2026-03-03, Switch, IMPLEMENTED)
2. **Directive: Interview File Naming** (2026-03-03, Chip Baker, ACTIVE)
