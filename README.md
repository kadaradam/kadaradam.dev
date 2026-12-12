# kadaradam.dev

My personal site, built with [Astro](https://astro.build).

## Getting started

Requires [mise](https://mise.jdx.dev).

```sh
mise install     # Node, pnpm and repo tools, pinned in mise.toml
mise run setup   # dependencies, Playwright's browsers, git hooks
mise run dev     # http://localhost:4321
```

## Tasks

| Task                  | What it does                                           |
| --------------------- | ------------------------------------------------------ |
| `mise run dev`        | Dev server                                             |
| `mise run build`      | Static build into `dist/`                              |
| `mise run preview`    | Serve the build                                        |
| `mise run cv`         | Rebuild the CV PDF from `cv/cv.typ`                    |
| `mise run fix`        | Format and apply safe lint fixes                       |
| `mise run check:fast` | Lint, format, spelling and type checks                 |
| `mise run check`      | Everything CI runs: fast checks, build, e2e tests      |
| `mise run deploy`     | Check, then deploy to Cloudflare                       |

## Deploying

CI deploys every push to `main` once `mise run check` passes. To deploy by hand, run `pnpm wrangler login` once, then `mise run deploy`.

## Updating the CV

The CV source is [`cv/cv.typ`](cv/cv.typ): layout helpers at the top, the content as plain text below. Edit a job or a bullet, then run `mise run cv` to rebuild `public/cv-adam-kadar.pdf` and commit both files. The build fails if the CV no longer fits on one page.

## Contributing

Branch from `main`, use [Conventional Commits](https://www.conventionalcommits.org), and open a PR. CI must be green to merge. Agent instructions live in [AGENTS.md](AGENTS.md); decisions in [docs/adr](docs/adr).
