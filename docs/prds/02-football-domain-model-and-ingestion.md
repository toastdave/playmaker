# Football Domain Model And Ingestion

## Goal

Define a canonical football data model that can support coaching workflows, scouting, diagrams, and future video analysis without binding the product to any one external source.

## MVP scope

- Core football entities for organizations, teams, players, seasons, playbooks, plays, and play versions
- Public-data source adapters for player and team context
- Canonical storage for play structure, report structure, and source-backed claims
- Initial support for 11-man offense, defense, and special teams labels

## Requirements

- Football entities must be stored in internal tables before product logic reads them
- External source items must remain traceable to the internal record they inform
- Plays must support both human-readable summaries and structured diagram-ready data
- Source ingest jobs must be inspectable and retryable
- The first football schema should prioritize flexibility around formations, personnel, and tags over false precision

## Canonical entities

- `organizations` and `organization_members`
- `teams`, `players`, and `seasons`
- `playbooks`, `plays`, and `play_versions`
- `scouting_reports` and `report_sections`
- `media_assets`, `video_assets`, and `video_segments`
- `analysis_jobs` and `generated_artifacts`
- `external_sources`, `external_source_items`, and `ingest_jobs`

## Source posture

- Start with public football info for players, rosters, schedules, and team context
- Normalize all incoming data into shared internal shapes before it reaches the UI
- Preserve raw source payload snapshots for debugging and future backfills
- Keep the ingestion surface generic enough for future stat providers, film providers, or manual CSV uploads

## Acceptance criteria

- Teams, players, plays, and reports can be modeled without schema drift
- External mappings are durable and explainable
- Play structure can power both text generation and diagram rendering
- Video uploads can attach to existing teams, players, or reports later without schema rework

## Non-goals

- Full event-level play-by-play ingestion in v1
- Real-time live data processing in v1
