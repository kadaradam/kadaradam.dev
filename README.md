# kadaradam.dev

My personal site, built with [Astro](https://astro.build).

## Getting started

Requires [mise](https://mise.jdx.dev).

```sh
mise install     # Node, pnpm and repo tools, pinned in mise.toml
mise run setup   # dependencies, Playwright's Chromium, git hooks
mise run dev     # http://localhost:4321
```

## Tasks

| Task                  | What it does                                           |
| --------------------- | ------------------------------------------------------ |
| `mise run dev`        | Dev server                                             |
| `mise run build`      | Static build into `dist/`                              |
| `mise run preview`    | Serve the build                                        |
| `mise run fix`        | Format and apply safe lint fixes                       |
| `mise run check:fast` | Lint, format, spelling and type checks                 |
| `mise run check`      | Everything CI runs: fast checks, build, e2e smoke test |

## Contributing

Branch from `main`, use [Conventional Commits](https://www.conventionalcommits.org), and open a PR. CI must be green to merge. Agent instructions live in [AGENTS.md](AGENTS.md); decisions in [docs/adr](docs/adr).
