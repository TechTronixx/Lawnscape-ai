# Contributing to Lawnscape AI

Thanks for your interest in improving Lawnscape AI. This guide covers the branch workflow, local setup, and what to check before you open a pull request.

## Branch workflow

- `main` — stable, released code. Do not commit directly.
- `development` — active development. Branch off this and target it in pull requests.

```bash
git checkout development
git pull
git checkout -b feature/your-change
```

Open your pull request against `development`. Changes are merged to `main` when a release is cut.

## Local setup

```bash
bun install
bunx cf auth login        # free Cloudflare account
bun run dev
```

Requires [Bun](https://bun.sh) (or Node 22+) and a free [Cloudflare](https://dash.cloudflare.com/sign-up) account.

## Before you submit

- Run the linter: `bun run lint`
- Run the tests: `bun run test`
- Confirm a production build succeeds: `bun run build`
- If you changed a page or a link, click through the site: `bun run preview`, then `bun run test:visitor`
- Never commit API tokens or other secrets, and never put one in a variable that starts with `VITE_`, because those are visible to every visitor.
- Do not commit build output (`.cloudflare/`) or `node_modules/`.
- Keep pull requests focused. One logical change per PR is easier to review.

## Reporting issues

Use the [issue tracker](https://github.com/TechTronixx/Lawnscape-ai/issues) and pick the bug-report or feature-request template. Include your OS, runtime version, and clear steps to reproduce.
