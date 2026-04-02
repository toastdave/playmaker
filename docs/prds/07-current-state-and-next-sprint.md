# Current State And Next Sprint

## Current state

- Repo scaffold is in place with Bun workspaces, SvelteKit, Drizzle, Better Auth wiring, Docker Compose, mise, and Tailscale runbooks
- Local infrastructure ports follow a dedicated `14xx` block to avoid collisions with sibling projects
- The initial schema already anticipates organizations, football entities, scouting reports, generated artifacts, media assets, and future video analysis
- Product planning docs are in place for football-first generation, scouting, diagrams, and video roadmap work
- A real `/workspace` route now exists with a structured game plan request flow and a coach-facing output surface
- The first generation slice can fall back gracefully when AI routing is unavailable and can persist a generated artifact when the database is running

## Recommended immediate priorities

1. Deepen persistence so generated plans reopen in a real workspace history.
2. Add typed AI output schemas and UI for play generation and remixing.
3. Implement a deterministic diagram contract for play versions.
4. Add the first public football source adapter and ingestion flow.
5. Expand the workspace shell toward signed-in organization and team management.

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
