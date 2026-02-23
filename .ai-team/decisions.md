# Team Decisions

> Shared knowledge that all agents read before starting work.

## Project Scope

- **Domain:** UX research for Project Orange, an internal ML training platform
- **Data source:** Markdown interview summaries in `interviews/` folder
- **Users being studied:** ML researchers who use Orange for GPU-based training jobs
- **Key themes emerging:** GPU reliability, onboarding friction, tool fragmentation, documentation gaps, monitoring complexity

## Conventions

- All analysis must cite specific participants and include verbatim quotes
- Pain points are clustered by theme, not by participant
- Severity is assessed as High/Medium/Low based on frequency + user impact
- New interviews will be added over the coming weeks — analysis must be re-runnable
- The dashboard reads from `interviews/*.md` directly — no database

## Interview Corpus (as of 2026-02-13)

| File | Participant | Focus |
|------|------------|-------|
| `Elsie Nallipogu.md` | Elsie Nallipogu | Platform friction, GPU reliability, testing gaps, support |
| `Wen` | Wen | End-to-end workflow walkthrough, tool fragmentation, monitoring |
| `example-interview.md` | Customer A (example) | Document discovery pain points |
