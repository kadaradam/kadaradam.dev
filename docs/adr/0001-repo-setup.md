# 1. Repository setup

- Status: accepted
- Date: 2026-12-05

## Context

kadaradam.dev is a small personal portfolio: a static site that will become a PWA. Most changes will be made by AI agents, so the repo needs one fast, deterministic way to prove a change works, and little to configure.

## Decision

- **Astro 7, static output**, TypeScript `strictest`. TypeScript stays on 6.x because `@astrojs/check` does not support 7 yet.
- **mise** pins Node (LTS), pnpm and repo tools, and its tasks are the single entry point for humans, agents and CI. `mise run check` is the definition of done.
- **Biome** for formatting and linting, with its experimental full `.astro` support turned on. Without it Biome reads only the frontmatter, leaving markup unformatted and reporting template-used variables as unused. Its Markdown formatter is off because it breaks YAML frontmatter, and it skips `.claude/`, which Claude Code writes in its own format. `astro check` covers types. As a guardrail for agents, every Biome run uses `--error-on-warnings`, a dozen anti-slop rules are raised to `error`, a GritQL plugin bans `as unknown as T`, and `check:fast` fails on broad `biome-ignore` and `@ts-expect-error` comments, because suppressions and casts are an agent's cheapest way to get green.
- **Playwright** runs one smoke test against the production build. Unit tests (Vitest) come when there is logic worth testing.
- **lefthook** runs Biome and typos on staged files and enforces Conventional Commits with a regex, without commitlint.
- **Supply chain**: pnpm installs only versions at least 3 days old, refuses trust downgrades, and blocks dependency build scripts (pnpm's default). Renovate uses the same 3-day delay, pins GitHub Actions to SHAs, automerges non-major dev-dependency updates on green CI, and leaves majors for review.
- **GitHub**: public repo; `main` is protected by a ruleset that requires a PR and green CI and allows squash merges only.
- **Agents**: `AGENTS.md` is the single source of instructions, and `CLAUDE.md` imports it. The Astro docs MCP server is configured in `.mcp.json`. Claude Code formats every edited file with Biome through a hook.
- **Hosting**: Cloudflare (Workers static assets). GitHub Actions deploys `main` and gives each same-repo PR a Worker Preview on workers.dev, deleted when the PR closes.

## Consequences

- A new tool or check goes into `mise.toml`, so local runs and CI stay identical.
- Dependency updates arrive at least 3 days after release.
- If Biome's experimental `.astro` support misbehaves, turn off `html.experimentalFullSupportEnabled` and add per-file overrides for the unused-variable rules.
