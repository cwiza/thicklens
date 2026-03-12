# Decision: "My Tools" Pinned Navigation Section

**Date:** 2025-01-14  
**Made by:** Switch (Data Visualizer)  
**Context:** Dashboard sidebar had 11 nav items — too many to scan quickly for frequently-used pages

## What We Decided
Add a "My Tools" pinned section to the sidebar where users can pin their favorite dashboard pages for quick access.

## Why
- **11 nav items** is too many to scan efficiently — power users need shortcuts to their top 3-4 pages
- **Persistent pins** (localStorage) mean users set it once and benefit every session
- **Non-destructive** — pinned items appear in both "My Tools" AND the full nav list (no confusion about "where did my page go?")

## Implementation Details
- **Client component required** — pinning is interactive and uses localStorage, so extracted sidebar into `Sidebar.tsx` with `"use client"`
- **Hover-reveal pin button** — reduces visual clutter while keeping the action discoverable
- **Set-based state** — `useState<Set<string>>` for O(1) pin/unpin operations
- **Hydration safety** — `isClient` flag prevents localStorage reads during SSR
- **Dual rendering** — pinned items rendered in "My Tools" section AND in their original position (bold + pin icon visible)

## Alternatives Considered
- **Reordering instead of duplicating** — rejected because it breaks mental model ("where did Themes go?")
- **Pin-only (remove from main nav)** — rejected because users might forget what's available to pin
- **Drag-to-reorder** — overkill for 11 items, and doesn't solve the "too many items" problem

## Files Changed
- Created: `dashboard/src/components/Sidebar.tsx`
- Updated: `dashboard/src/app/layout.tsx` (now imports Sidebar component)

## Outcome
Users can now pin 3-5 favorite pages at the top of the sidebar. Pins persist across sessions via localStorage. The full nav list remains intact below for discoverability.
