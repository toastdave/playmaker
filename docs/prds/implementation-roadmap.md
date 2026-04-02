# Implementation Roadmap

## Phase 0 - Foundation and planning

- Lock stack, repo conventions, and port assignments
- Create PRDs, docs, and agent guidance
- Scaffold the monorepo, app shell, DB package, Docker, object storage, local AI, and Tailscale workflow

## Phase 1 - Football workspace foundation

- Build the signed-in workspace shell
- Add organizations, teams, players, playbooks, plays, and report views
- Establish typed AI request and output boundaries

Current status:

- Initial delivery is shipped. The workspace route exists, seeded football context can load when the database is available, the first typed game plan request flow is live, and recent saved plans can reopen from history.
- The remaining work in this phase is signed-in organization posture, richer entity views, and a broader dashboard shell around the game plan loop.

## Phase 2 - Text-first coaching generation

- Ship game plan generation
- Ship play generation and remix flows
- Persist outputs as structured artifacts with version history

Current status:

- Initial game plan generation is shipped through a structured request flow with explainable output sections, durable saved-plan history, and fallback behavior when AI execution is unavailable.
- The next delivery in this phase should focus on play generation and remix flows that share the same artifact and persistence model.

## Phase 3 - Scouting and intelligence

- Ship player and team scouting reports backed by public info
- Add citations, confidence labels, and organization notes
- Add source adapters and ingest job visibility

## Phase 4 - Diagrams and play images

- Build deterministic diagram rendering from play versions
- Store diagram assets and attach them to playbooks
- Layer in optional AI-assisted play-image variants for presentation use

## Phase 5 - Async orchestration hardening

- Move long-running generation work off the request path when needed
- Add retry, cancellation, and diagnostics support
- Preserve provider and execution metadata for supportability

## Phase 6 - Video analysis

- Add upload flows for film assets
- Segment clips and create tagged findings
- Enrich scouting reports with video-backed analysis

## Phase 7 - Expansion

- Add collaboration and sharing
- Expand self-scout and historical comparison flows
- Evaluate additional sports once football workflows are strong enough to generalize
