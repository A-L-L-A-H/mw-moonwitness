# MoonWitness web-avatar

`apps/web-avatar` is the AVATAR public website, migrated from the `mw-avatar` repository into the MoonWitness monorepo. It is a Next.js 16 App Router application with a bilingual (EN/ID) marketing site and the RADAR Live Workbench preview.

## Relationship to MoonWitness

The app keeps its own brand (AVATAR identity, now published as `@moonwitness/ui` + `@moonwitness/assets`) but follows MoonWitness workspace conventions: Bun workspaces, shared lint/format/typecheck rules, and the root port contract. The RADAR Go daemons remain in the archived `mw-avatar` repository; this app runs against the in-memory analytics fallback unless a `RADAR_API_URL` daemon is provided.

## Run locally

From the repository root:

```sh
bun install
bun run dev:avatar
```

The app runs at `http://localhost:3001` (see the [port contract](../../docs/port-contract.md)). Start the root stack with `bun run dev` when other workspaces are needed.

## Build and checks

```sh
bun --filter @moonwitness/web-avatar typecheck
bun --filter @moonwitness/web-avatar build
bun run lint
bun run format:check
```

The production build uses `output: 'standalone'` with `outputFileTracingRoot` set to the monorepo root.

## Routes

| Route                                                               | Purpose                              |
| ------------------------------------------------------------------- | ------------------------------------ |
| `/`                                                                 | Redirects to `/en`                   |
| `/[locale]`                                                         | AVATAR homepage (EN/ID)              |
| `/[locale]/products`, `/[locale]/products/radar`                    | Product catalog and RADAR page       |
| `/[locale]/services`, `/[locale]/services/{connect,host,build,run}` | Service families                     |
| `/[locale]/workshop`, `/[locale]/about`, `/[locale]/contact`        | Workshop, manifesto, contact         |
| `/api/radar`                                                        | Server-side RADAR analytics endpoint |

## Environment

Copy `.env.example` and configure only what you need. `RADAR_API_URL` and `RADAR_API_TOKEN` are optional; leave them empty to use the honest in-memory fallback. Never commit `.env.local` or other local environment files.

## Brand and documentation

The AVATAR brand identity, voice, blueprint, and website specification are preserved as references in the MoonWitness design area:

- [AVATAR Brand Identity Reference](../../docs/design/avatar-brand-identity.md)
- [AVATAR Voice & Website Copy Reference](../../docs/design/avatar-voice-website-copy.md)
- [AVATAR Master Brand & Business Blueprint Reference](../../docs/design/avatar-blueprint.md)
- [AVATAR Public Website Specification Reference](../../docs/design/avatar-website-spec.md)

Brand assets live in [`public/brand`](public/brand). Shared design tokens and AVATAR primitives live in the published `@moonwitness/ui` package (`@moonwitness/ui/styles/tokens.css`).
