# curso-vibe-coding

Vibe coding course workspace.

- `luxe-estate/`: Next.js real estate app (Supabase data source).
- `luxu-real-state/`: static HTML/PNG design references.
- `src/`: framework agnostic TypeScript helpers shared with the app (`getPageNumbers`, used by the pagination component).

## Tooling

pnpm only (`packageManager` is pinned). The root is a pnpm workspace with `luxe-estate` as its package and a single `pnpm-lock.yaml`.

```bash
pnpm install
pnpm run test            # unit tests (Vitest)
pnpm run test:coverage   # unit tests with a 90% threshold on statements, branches, functions and lines
pnpm run test:e2e        # Playwright against the built app and a local Supabase stub
```

Tests live next to `package.json`: `test/unit` and `test/e2e`. The e2e run needs Chromium once: `pnpm exec playwright install chromium`.

## CI

`.github/workflows/{pull_request,push_release,security_scan}.yml` call the shared pipeline in `juv-dev/workflows@v1` (frontend variant).
