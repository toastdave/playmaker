# Scouting And Intelligence

## Goal

Deliver player and team scouting reports that start with public information, explain their reasoning, and become materially stronger once film and uploaded assets are available.

## MVP scope

- Team scouting reports from public data and manually entered context
- Player scouting reports from public data and role-aware analysis
- Structured report sections, citations, and confidence labels
- Saved organization notes layered on top of generated report content

## Requirements

- Reports must distinguish sourced facts from inferred coaching takeaways
- Every material claim should preserve supporting source references when available
- Confidence should be visible so weak public-data claims do not masquerade as certainty
- Report sections should be durable enough to accept later enrichment from video findings
- Reports should share a schema with game plans and playbooks where sensible, rather than becoming a disconnected AI surface

## Report sections

- executive summary
- offensive or defensive identity
- personnel highlights
- strengths and stress points
- tendency notes
- matchup implications
- recommended counters or emphasis points

## Intelligence principles

1. Explain the reason for each major takeaway.
2. Start with useful heuristics before pretending to have perfect data.
3. Keep source-backed facts separate from coach-facing interpretation.
4. Improve reports with richer signals instead of hiding gaps behind vague AI language.

## Future enrichment

- attach tagged film clips to report sections
- merge formation and tendency detections into report snapshots
- add organization-specific scout notes and confidence overrides
- use player and team history to produce self-scout and opponent-plan comparisons

## Acceptance criteria

- A user can generate and save a player or team report
- Report sections remain structured and editable
- Citations and confidence signals survive persistence
- Future video findings can attach to an existing report without schema changes

## Non-goals

- Fully automated recruiting databases in v1
- Proprietary film ingestion integrations in v1
