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
cp .env.example .env      # add your Krea token
bun run dev
```

Requires [Bun](https://bun.sh) (or Node 18+) and a [Krea.ai](https://www.krea.ai) API token.

## Before you submit

- Run the linter: `bun run lint`
- Confirm a production build succeeds: `bun run build`
- Never commit `.env`, API tokens, or other secrets. `.env` is gitignored — keep it that way.
- Do not commit build output (`dist/`) or `node_modules/`.
- Keep pull requests focused. One logical change per PR is easier to review.

## Reporting issues

Use the [issue tracker](https://github.com/TechTronixx/Lawnscape-ai/issues) and pick the bug-report or feature-request template. Include your OS, runtime version, and clear steps to reproduce.
