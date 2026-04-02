# Playmaker

Playmaker is an AI coaching hub that starts with 11-man football. The first release is text-first for game plans, play creation, playbook building, and scouting reports, while the platform is scaffolded early for deterministic play diagrams, generated play images, and near-term video analysis.

## Requirements

- `mise`
- `Docker` with `docker compose`
- `Tailscale` for tailnet access

## Locked stack

- `SvelteKit` + `Svelte 5`
- `Tailwind CSS v4`
- `Drizzle ORM`
- `Postgres`
- `Better Auth`
- `AI SDK` + `Vercel AI Gateway`
- `Ollama` for local AI routing
- `Bun workspaces`
- `Biome`
- `Docker Compose`
- `mise`

## Workspace layout

- `apps/web` - app shell, auth routes, and future coaching workspace UI
- `apps/web/Dockerfile` - Bun SSR image for local dev and production-style builds
- `packages/db` - Drizzle schema, migrations, and seed data
- `docs/prds` - product direction, delivery order, and future work planning
- `AGENTS.md` and `.agents/` - repo workflow guidance and agent references

## Getting started

1. Copy the example environment file:

```bash
cp .env.example .env
```

2. Update `.env` for your machine:

```dotenv
BETTER_AUTH_URL=https://<device>.<tailnet>.ts.net:1701
BETTER_AUTH_TRUSTED_ORIGINS=http://localhost:1701,https://<device>.<tailnet>.ts.net:1701
```

3. Install the toolchain and dependencies:

```bash
mise install
mise run install
```

4. Choose a development workflow:

- `mise run dev` for the web app on your host machine with Docker-managed support services
- `mise run dev:docker` for the entire stack in Docker with hot reload

Optional local AI model setup:

```bash
mise run ai:pull:text
mise run ai:pull:vision
mise run ai:pull:image
```

## Local development

Run the supporting services in Docker and the web app on your host machine.

Start:

```bash
mise run docker:up
mise run db:push
mise run seed
mise run dev
```

`mise run db:push` may prompt before applying schema changes. Accept the prompt, then run `mise run seed`.

App URLs:

- Web app: `http://localhost:1701`
- Mailpit: `http://localhost:1704`
- MinIO console: `http://localhost:1706`
- Ollama API: `http://localhost:1707`

Stop supporting services:

```bash
mise run docker:down
```

Reset local infrastructure data:

```bash
docker compose down -v
```

The app supports hot reload in this mode. Leave the Docker services running while you edit files locally.

## Full Docker development

Run the entire app stack inside Docker with hot reload.

Start:

```bash
mise run dev:docker
```

This task runs detached. Follow the app logs with:

```bash
docker compose logs -f web
```

In another shell, initialize the database if needed:

```bash
mise run db:push
mise run seed
```

`mise run db:push` may prompt before applying schema changes. Accept the prompt, then run `mise run seed`.

Open:

- Web app: `http://localhost:1701`
- Mailpit: `http://localhost:1704`
- MinIO console: `http://localhost:1706`
- Ollama API: `http://localhost:1707`

Stop:

```bash
mise run docker:down
```

Reset all Docker data:

```bash
docker compose down -v
```

The stack is safe to leave running during development. Code changes are picked up by the containerized Vite dev server.

## Tailscale access

Expose the web app to your tailnet after either local or full Docker development is running.

This repo uses its own dedicated app port so multiple projects can share one tailnet node without colliding on `443` or each other.

Start Tailscale Serve:

```bash
mise run tailscale:up
```

Check status:

```bash
mise run tailscale:status
```

Stop serving over Tailscale:

```bash
mise run tailscale:down
```

Open the app from another device on your tailnet:

```text
https://<device>.<tailnet>.ts.net:1701
```

Use the full `https://` URL. This setup serves HTTPS on port `1701`; `http://` requests to the tailnet hostname will fail.

## Auth setup

- Email/password auth uses `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `BETTER_AUTH_TRUSTED_ORIGINS`
- GitHub OAuth callback: `http://localhost:1701/api/auth/callback/github`
- Google OAuth callback: `http://localhost:1701/api/auth/callback/google`

## AI setup

- Local development defaults to `AI_EXECUTION_MODE=local`, which routes text, vision, and future image generation through Ollama.
- Hosted environments should set `AI_EXECUTION_MODE=production`, which routes generation through Gemini via AI Gateway.
- `AI_GENERATION_PROCESSING_MODE=inline` keeps early generation work on the request path; set it to `deferred` to leave jobs queued for a future internal runner endpoint or worker.
- `AI_LOCAL_TEXT_MODEL` defaults to `gemma3` for plans, reports, and structured football outputs.
- `AI_LOCAL_VISION_MODEL` defaults to `llava:latest` for near-term image understanding and future video frame analysis experiments.
- `AI_LOCAL_IMAGE_MODEL` defaults to `x/flux2-klein:4b` for future stylized play-image experiments.
- `AI_PRIMARY_MODEL` defaults to `google/gemini-2.5-pro` and `AI_FALLBACK_MODEL` can define a lower-cost hosted fallback.

## Core commands

- `mise run dev` - run the SvelteKit app locally with Bun
- `mise run dev:docker` - run the full stack in Docker with hot reloading
- `mise run ai:pull:text` - pull the local text model
- `mise run ai:pull:vision` - pull the local vision model
- `mise run ai:pull:image` - pull the local image model
- `mise run ai:logs` - follow Ollama logs
- `mise run check` - run Svelte and TypeScript checks
- `mise run lint` - run Biome linting
- `mise run test` - run Bun tests
- `mise run build` - produce the SSR build
- `mise run db:generate` - generate Drizzle migrations
- `mise run db:migrate` - apply migrations
- `mise run db:studio` - open Drizzle Studio

## Notes

- The dedicated local and tailnet app port is `1701` so it follows the project `17xx` port block and does not collide with sibling repos.
- The initial product lane is `11-man American football` only.
- Play diagrams are intended to be deterministic and schema-driven first, with stylized AI image variations layered on later.
- Video analysis is intentionally planned into the schema and orchestration model from the start, even though the MVP remains text-first.
