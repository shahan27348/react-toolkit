# Contributing to React Toolkit

Thanks for helping improve React Toolkit. This guide covers local development, commits, pull requests, and how we build and test.

## Code of conduct

By participating, you agree to follow our [Code of Conduct](./CODE_OF_CONDUCT.md).

## Getting started

### Prerequisites

- **Node.js** 18 or newer (20 recommended; matches CI)
- **pnpm** (version pinned in root `package.json` via `packageManager`)

Enable Corepack if needed:

```bash
corepack enable
```

### Setup

```bash
pnpm install
```

This installs the **pnpm workspaces** monorepo. Packages live under `packages/`, shared tooling under `tooling/`, and demos under `apps/` / `examples/`.

### Common commands

| Command | Purpose |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Watch / develop packages (Turborepo) |
| `pnpm build` | Build all packages |
| `pnpm test` | Run tests |
| `pnpm lint` | Lint |
| `pnpm typecheck` | Type-check |
| `pnpm format` | Format with Prettier |
| `pnpm format:check` | Check formatting |

Run a script for a single package:

```bash
pnpm --filter @react-toolkitshahan348/toast test
pnpm --filter @react-toolkitshahan348/toast build
```

## Project layout

```
packages/          # Publishable @react-toolkitshahan348/* packages
apps/              # Optional apps / playgrounds
examples/          # Minimal usage snippets per package
tooling/           # Shared TypeScript / ESLint configs
.github/           # CI, issue, and PR templates
```

Each package typically includes:

- `src/` â€” implementation and tests
- `package.json` â€” name `@react-toolkitshahan348/<name>`, build and test scripts
- TypeScript build via `tsup` and tests via `vitest`

## Development workflow

1. Create a branch from `main` (or the default branch).
2. Make focused changes in the relevant package(s).
3. Add or update tests next to the code (`*.test.ts` / `*.test.tsx`).
4. Update examples under `examples/<package>/` when public APIs change.
5. Update `CHANGELOG.md` under `[Unreleased]` when the change is user-facing.
6. Run checks locally before opening a PR:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Commit style

Use clear, imperative commit messages. [Conventional Commits](https://www.conventionalcommits.org/) are preferred:

```
feat(toast): add promise toast helpers
fix(file-uploader): restore preview URLs on retry
docs(readme): document browser support
chore: bump vitest
refactor(command-palette): simplify fuzzy scoring
test(confirm-dialog): cover Escape cancellation
```

Guidelines:

- Scope with the package name when useful (`toast`, `signature-pad`, â€¦)
- Keep the subject under ~72 characters
- Explain *why* in the body when the change is non-obvious
- Do not commit secrets, credentials, or local env files

## Pull request process

1. Open a PR against the default branch using the [pull request template](./.github/PULL_REQUEST_TEMPLATE.md).
2. Fill in summary, test plan, and any breaking-change notes.
3. Ensure CI is green (lint, typecheck, test, build on Node 20).
4. Keep PRs focused â€” one concern per PR when practical.
5. Respond to review feedback; maintainers may ask for tests or docs updates.
6. Once approved and CI passes, a maintainer will merge.

### What reviewers look for

- Correct TypeScript types and exported public API
- Accessibility for interactive UI (keyboard, labels, focus)
- Tests for new behavior and bug fixes
- No unnecessary dependencies
- Changelog entry for user-facing changes

## Building and testing

```bash
# Entire monorepo (Turborepo)
pnpm build
pnpm test

# One package
pnpm --filter @react-toolkitshahan348/copy-button test
pnpm --filter @react-toolkitshahan348/copy-button build
```

Tests use **Vitest** with Testing Library for React components. Prefer testing behavior users rely on over implementation details.

## Reporting bugs and requesting features

Use the GitHub issue templates:

- Bug report
- Feature request

For security vulnerabilities, do **not** open a public issue â€” see [SECURITY.md](./SECURITY.md).

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
