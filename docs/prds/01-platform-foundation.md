# Platform Foundation

## Goal

Create the technical foundation for a fast-moving SvelteKit monolith that can support AI generation, structured football data, storage-backed media, auth, and future async processing without forcing an early service split.

## MVP scope

- Monorepo structure with `apps/web` and `packages/db`
- Bun-native SSR output, local Docker services, detached full-stack Docker dev, and mise task runners
- Environment handling, database schema ownership, local seeding, object storage, and Tailscale preview support
- Shared design tokens, a branded app shell, and starter auth routes
- AI runtime conventions that default to Ollama locally and Gemini via AI Gateway in hosted environments

## Requirements

- Local, full Docker, and tailnet preview setups work from a fresh clone with documented commands
- Core environments exist for local, preview, and production
- Database changes are versioned and repeatable
- The app shell is opinionated enough to guide future workspace and dashboard work
- AI routing can switch between local and hosted providers without rewriting product workflows
- The media layer supports diagrams first and uploaded video soon after

## Engineering rules

1. Canonical records live in Postgres.
2. Third-party payloads stay behind source adapters.
3. AI outputs should prefer structured JSON plus readable copy.
4. Deterministic diagram rendering should sit alongside, not behind, generic image prompting.
5. Async job boundaries should exist before video analysis depends on them.
6. The app remains a monolith until operational pain proves otherwise.

## Task breakdown

- Lock workspace conventions, scripts, and package versions
- Set up Biome, strict TypeScript checks, and baseline tests
- Containerize Postgres, object storage, mail testing, local AI, and SSR app runtime
- Add environment variables for auth, storage, AI routing, and future job processing
- Build the initial SvelteKit shell with public and auth routes
- Seed baseline football entities and example workspace data
- Add CI-ready commands for install, check, lint, test, and build

## Acceptance criteria

- A new developer can start the app locally in under 15 minutes
- The app builds with Bun SSR output
- Schema, seeds, and local services run without manual patching
- Local AI requests can be exercised against Ollama without requiring production credentials
- The dedicated local and Tailscale port stays in the `14xx` block with no sibling collision

## Non-goals

- Production infra provisioning
- Dedicated worker autoscaling on day one
- A separate API service for the MVP
