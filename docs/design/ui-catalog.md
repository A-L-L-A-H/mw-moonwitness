---
title: 'MoonWitness UI component catalog'
description: 'The catalog is an interactive consumer of the public @moonwitness/ui API. It demonstrates all 21 public component modules, representative typed icons, theme tokens, long labels, form errors, empty/loading/error states, and the real Radix keyboard flows.'
audience: 'developer'
status: 'active'
owner: 'design'
lastVerified: '2026-12-03'
tags: ['design', 'catalog', 'api', 'test', 'docs']
generated: false
---

# MoonWitness UI component catalog

The catalog is an interactive consumer of the public
[`@moonwitness/ui`](https://unpkg.com/@moonwitness/ui@12.0.0/README.md) API. It demonstrates all 21
public component modules, representative typed icons, theme tokens, long labels,
form errors, empty/loading/error states, and the real Radix keyboard flows.
Examples use fabricated data and do not contact the API or require credentials.

## Run and build

```sh
bun --filter @moonwitness/ui-catalog dev
bun --filter @moonwitness/ui-catalog build
bun --filter @moonwitness/ui-catalog test
```

The static preview base defaults to `/moonwitness-xiv/components/`, matching the
repository-name subpath used by GitHub Pages. Override it with
`MW_UI_CATALOG_BASE_PATH` when testing another mount path. Browser tests serve
the built output at that nested path and check responsive layout, theme
switching, filtering, fragment navigation, tabs, and dialog keyboard/focus
behavior.

WCAG 2.1 A/AA scans, the visual contract baseline, and the 512 KiB JavaScript /
64 KiB CSS budget checks ship with the UI Catalog app, which now lives outside
this repository.

The build output is `apps/ui-catalog/dist`. The docs portal build includes this
output at `/components/` and links it from the Project navigation. GitHub Pages
publication and trusted-source activation are tracked separately in M6.07. See
[ADR 0002](../decisions/0002-ui-catalog.md) for the framework choice.
