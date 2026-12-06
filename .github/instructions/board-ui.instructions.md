---
applyTo: 'apps/board/**,apps/ui-catalog/**'
---

# Board Frontend & UI Instructions

When working on the Next.js Board (`apps/board`) or UI Catalog (`apps/ui-catalog`):

1. **Bundle Budget & Performance**:
   - Monitor client bundle size; always verify budget after UI or dependency changes:
     ```bash
     bun --filter @moonwitness/board typecheck
     bun --filter @moonwitness/board lint
     bun run board:budget
     ```
2. **Design System & Accessibility**:
   - Use shared design tokens and accessible primitives. Never hardcode arbitrary hex colors or bypass keyboard/ARIA semantics.
   - UI components must not directly import `@moonwitness/api` internals or read auth tokens directly from `localStorage` without the client layer.
3. **Visual & E2E Testing**:
   - For user journey or routing changes, run targeted Playwright specs:
     ```bash
     bun run test:e2e
     ```
   - Never blindly pass `--update-snapshots` to make a visual diff test pass; inspect the actual visual diff first.
