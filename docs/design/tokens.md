---
title: 'MoonWitness design tokens'
description: 'The reusable token package owns the palette, semantic light/dark mapping, typography, layout scales, motion policy, and contrast contract. Read the published token guide and package instructions.'
audience: 'developer'
status: 'active'
owner: 'design'
lastVerified: '2026-12-03'
tags: ['design', 'tokens']
generated: false
---

# MoonWitness design tokens

The reusable token package owns the palette, semantic light/dark mapping, typography, layout scales, motion policy, and contrast contract. Read the [published token guide](https://unpkg.com/@moonwitness/ui@12.0.0/TOKENS.md) and [package instructions](https://unpkg.com/@moonwitness/ui@12.0.0/README.md).

The Board imports `@moonwitness/ui/styles/tokens.css`; its Tailwind theme maps those values without redefining the palette. CI calculates semantic text and control contrast from the actual token source, including the light and dark mappings.
