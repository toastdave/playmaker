# Agent Notes

This repo follows the same working style as sibling projects like `hidden_gems`, `tidy`, and `upstage`:

- `docs/prds` is the source of truth for product intent and sequencing
- `apps/web` owns the single app surface
- `packages/db` owns canonical schema and seed data
- AI provider routing should stay behind a small server-side abstraction layer
- New local infrastructure should prefer the existing Docker plus mise plus Tailscale pattern
