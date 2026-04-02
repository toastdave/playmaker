# AGENTS.md

## Overview
Playmaker is an AI coaching hub that starts with 11-man football for game plans, play generation, playbooks, scouting reports, deterministic play diagrams, and near-term video analysis.
Build polished user-facing product experiences only; do not expose internal scaffolding, prompts, provider internals, or implementation details in the UI.
Use `docs/prds` for product requirements and `.agents/` for repo workflow guidance and references.

## Stack
- Bun workspaces
- SvelteKit 2 + Svelte 5
- Tailwind CSS v4 + shadcn-svelte conventions for UI
- Better Auth for authentication
- Drizzle ORM + PostgreSQL
- AI SDK + Vercel AI Gateway for hosted model access
- Ollama for local AI routing
- S3-compatible object storage for diagrams, uploads, and generated assets
- Docker Compose for local infrastructure
- mise for developer tasks
- Biome for formatting and linting
