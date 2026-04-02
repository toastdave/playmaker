# Current State And Next Sprint

## Current state

- Repo scaffold is in place with Bun workspaces, SvelteKit, Drizzle, Better Auth wiring, Docker Compose, mise, and Tailscale runbooks
- Local infrastructure ports follow a dedicated `14xx` block to avoid collisions with sibling projects
- The initial schema already anticipates organizations, football entities, scouting reports, generated artifacts, media assets, and future video analysis
- Product planning docs are in place for football-first generation, scouting, diagrams, and video roadmap work
- A real `/workspace` route now exists with a structured game plan request flow and a coach-facing output surface
- The first generation slice can fall back gracefully when AI routing is unavailable, persist generated artifacts when the database is running, and reopen saved plans from workspace history
- A real `/workspace/plays` route now exists with structured play generation, saved concept history, persisted play rows, and deterministic diagrams backed by structured play data

## Recommended immediate priorities

1. Add typed AI output schemas and UI for play generation and remixing.
2. Add exportable diagram assets and richer play version management.
3. Add the first public football source adapter and ingestion flow.
4. Expand the workspace shell toward signed-in organization and team management.
5. Add richer saved-plan and saved-play actions such as compare, rename, archive, and cross-linking.

## Recommended defaults

- Keep the MVP text-first and football-only.
- Store every meaningful AI output as structured JSON plus readable copy.
- Keep generation inline at first, but preserve job rows and processing metadata.
- Treat play diagrams as deterministic primary outputs and AI image styling as secondary.
- Delay full video processing until text flows and diagram contracts are stable.

## What shipped in this slice

- `workspace` is now the first real product route instead of a placeholder-only shell
- coaches can submit a structured weekly planning brief and receive a rendered football plan
- the AI execution path now falls back to a deterministic planner if model routing or JSON parsing fails
- generated plans can create job and artifact rows when the local database is available
- saved plans now reopen through workspace history and repopulate the planning brief for iteration
- the flow has been verified locally against Docker-backed Postgres with schema push, seed data, form submission, redirect, and history reload checks
- `workspace/plays` now generates structured play concepts, saves them into playbooks and play versions, and reloads saved concepts from history for remixing
- deterministic SVG diagrams now render directly from the structured play contract instead of generic image prompting
- the repo has moved to a dedicated `17xx` port block after confirming the original `14xx` ports collided with another local project
