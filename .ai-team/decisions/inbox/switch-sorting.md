# Decision: Sorting Controls for Design Ideas Page

**Author:** Switch (Data Visualizer)
**Date:** 2025-01-20
**Status:** Implemented

## Context
The design ideas page had 16 cards with theme filtering but no way to sort. Users wanted to sort by complexity (severity) and group by theme.

## Decision
Added a sort control bar with three pill buttons:
- **Default** — original order (by ID)
- **Complexity** — toggleable direction. Click once for 🔴→🟢 (Significant first), click again for 🟢→🔴 (Lightweight first). Uses numeric weights (3/2/1).
- **Group by Theme** — alphabetical sort by primary theme, clustering related cards together

## Why This Approach
- **Toggle vs. two buttons:** A single Complexity button that toggles direction is cleaner than separate "asc"/"desc" buttons. The emoji arrow indicator (🔴→🟢) makes current state obvious.
- **Theme sort vs. theme filter:** The existing theme filter *hides* non-matching cards. The "Group by Theme" sort *reorders* all cards without hiding any — complementary, not redundant.
- **Pill UI:** Rounded-full pills with orange active state match the existing theme chip visual language.

## Alternatives Considered
- Dropdown select for sort mode — rejected because pills give immediate visibility of all options
- Separate ascending/descending buttons — rejected as too many controls for 3 complexity levels
