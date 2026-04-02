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

- Initial delivery is shipped. The workspace route exists, seeded football context can load when the database is available, the first typed game plan request flow is live, recent saved plans can reopen from history, and the first play lab route is in place.
- The remaining work in this phase is signed-in organization posture, richer entity views, and a broader dashboard shell around the game plan and play lab loops.

## Phase 2 - Text-first coaching generation

- Ship game plan generation
- Ship play generation and remix flows
- Persist outputs as structured artifacts with version history

Current status:

- Initial game plan generation and initial play generation are both shipped through structured request flows with durable history and fallback behavior when AI execution is unavailable.
- The next delivery in this phase should focus on connecting plans to generated concepts, broadening remix/version flows, and making saved artifacts easier to manage across the workspace.

## Phase 3 - Scouting and intelligence

- Ship player and team scouting reports backed by public info
- Add citations, confidence labels, and organization notes
- Add source adapters and ingest job visibility

## Phase 4 - Diagrams and play images

- Build deterministic diagram rendering from play versions
- Store diagram assets and attach them to playbooks
- Layer in optional AI-assisted play-image variants for presentation use

Current status:

- Initial deterministic diagram rendering is shipped in the play lab, driven directly from structured play data and persisted alongside play versions.
- The next delivery in this phase should focus on exportable diagram assets, storage-backed persistence, and optional stylized presentation layers.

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
