# Ecosystem Unification v3 — T05 Release Evidence Update

Date: 2026-12-08

## Measured state

- `mw-web-avatar` `dev` tip `f6b510fa12439f399d01641fbc5d31f75ae87db5`: CI run `48058989013` completed `success` (`gh run list --repo A-L-L-A-H/mw-web-avatar --branch dev --limit 2`). Previous `1952a6e` run `48056845520` failed at host-port healthcheck and is superseded.
- `mw-moonwitness` `dev` tip `d4d07a91e63fa7bdd80887f183c14cb7d816d16c`:
  - CI run `48060044088` and PR run `48060054032`: observed `in_progress`/`queued`, no conclusion yet.
  - Gitleaks run `48060044100` completed `success`.
  - Documentation Pages run `48060041834` completed `failure`; `gh run view` reported `This run likely failed because of a workflow file issue`.
  - `actionlint .github/workflows/pages.yml` reported `.github/workflows/pages.yml:310:9: step must run script with "run" section or run action with "uses" section [syntax-check]`. The remaining actionlint findings are custom `default` runner labels, not workflow syntax errors.
  - `bun run docs:links` completed locally with `8 pass, 0 fail`; prerequisite `bun scripts/check-docs.mjs` checked 552 Markdown files and all local links/anchors resolved.
- Promotion PR `A-L-L-A-H/mw-moonwitness#117` remains open; `ci-gate` checks for `d4d07a91` were queued at last observation. It is not merged.

## Change applied

- Remove the empty `Build documentation package UI` step from `.github/workflows/pages.yml` so Documentation Pages can reach its jobs again. A removed no-op step is the smallest fix; no UI build is introduced because `@moonwitness/ui` has no `build` script.
- T05 checklist status records the measured CI state and explicitly keeps promotion owner-gated until `ci-gate` is green on the exact SHA.

## Commands used

```sh
gh run list --repo A-L-L-A-H/mw-web-avatar --branch dev --limit 2
gh run list --repo A-L-L-A-H/mw-moonwitness --branch dev --limit 24 --json databaseId,headSha,workflowName,status,conclusion,createdAt
gh run view 48060041834 --repo A-L-L-A-H/mw-moonwitness
gh pr view 117 --repo A-L-L-A-H/mw-moonwitness --json headRefOid,baseRefName,title,url,statusCheckRollup
actionlint .github/workflows/pages.yml
bun run docs:links
```

## Not done

- No merge of PR #117, no push to `main`, no release tag, no Coolify deploy.
- CI conclusions for `d4d07a91` were not final when this evidence was recorded; they must be quoted from a later `gh run view` before promotion.
