# Current State And Next Sprint

## Current state

- Repo scaffold is in place with Bun workspaces, SvelteKit, Drizzle, Better Auth wiring, Docker Compose, mise, and Tailscale runbooks
- Local infrastructure ports follow a dedicated `14xx` block to avoid collisions with sibling projects
- The initial schema already anticipates organizations, football entities, scouting reports, generated artifacts, media assets, and future video analysis
- Product planning docs are in place for football-first generation, scouting, diagrams, and video roadmap work

## Recommended immediate priorities

1. Finish the app shell with a real football workspace route and signed-in dashboard posture.
2. Build the first structured request flow for game plan generation.
3. Add typed AI output schemas and persistence for plans, plays, and reports.
4. Implement a deterministic diagram contract for play versions.
5. Add the first public football source adapter and ingestion flow.

## Recommended defaults

- Keep the MVP text-first and football-only.
- Store every meaningful AI output as structured JSON plus readable copy.
- Keep generation inline at first, but preserve job rows and processing metadata.
- Treat play diagrams as deterministic primary outputs and AI image styling as secondary.
- Delay full video processing until text flows and diagram contracts are stable.
