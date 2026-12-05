# kadaradam.dev

Personal portfolio: a static Astro site, later a PWA, hosted on Cloudflare. The toolchain is pinned in `mise.toml`; run work through `mise run <task>` (`mise tasks` lists them).

## Definition of done

`mise run check` is green. It is exactly what CI runs: Biome, typos, actionlint, `astro check`, build, then the Playwright tests against `dist/` in Chromium and WebKit. Use `mise run check:fast` while iterating and `mise run fix` to apply formatting and safe lint fixes.

## Workflow

- Work on a branch and open a PR into `main`. PRs are squash-merged, so the PR title becomes the commit on `main`.
- Commit messages and PR titles follow Conventional Commits: `feat(seo): add sitemap`. A lefthook `commit-msg` hook enforces it.
- Add an e2e test under `e2e/` for each user-visible behaviour worth guarding.
- Comments carry only the *why* the code can't show (a constraint, a gotcha, a non-obvious unit), in one line. Names and structure carry the *what*; the commit message or PR carries what changed.

## Astro

- Look up Astro APIs with the `astro-docs` MCP server before writing Astro code: this is Astro 7, newer than most training data.
- Start the dev server with `pnpm astro dev --background`; manage it with `pnpm astro dev status|logs|stop`.
- Output is static, with no adapter. The canonical URL is `site` in `astro.config.mjs`.

## Gotchas

- TypeScript stays on 6.x: `@astrojs/check` supports TypeScript ^5 and ^6 only.
- pnpm installs only versions published at least 3 days ago (`pnpm-workspace.yaml`). On `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`, pick the newest version that is old enough.
- pnpm blocks dependency build scripts. A new dependency that needs one goes into `allowBuilds` in `pnpm-workspace.yaml`, and the PR says why.
- Biome's full `.astro` support is experimental (`html.experimentalFullSupportEnabled`). When it misformats a template, wrap the snippet in `<!-- biome-ignore format: <reason> -->` and note it in the PR.
- Fix lint errors; don't add `biome-ignore` lint suppressions, run `biome lint --suppress`, or loosen `biome.json` to get green. If a rule is wrong for a case, stop and ask. Run `pnpm biome explain <rule>` when a diagnostic is unclear.

## Agent skills

### Issue tracker

Local markdown under `.scratch/`, gitignored. See `docs/agents/issue-tracker.md`.

### Triage labels

Canonical names, unchanged. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
