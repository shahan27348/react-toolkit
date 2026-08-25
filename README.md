# React Toolkit

A collection of production-ready React components and utilities.

**Recommended repository name:** [`react-toolkit`](https://github.com/)

Fully **client-side** — no AI services, API keys, or backend accounts required. Every package runs in the browser (or your own upload handlers) so you stay in control of data and infrastructure.

Built as a **pnpm workspaces** monorepo orchestrated with **Turborepo**.

## Features

- **Modular packages** — install only what you need under the `@react-toolkit/*` scope
- **TypeScript-first** — typed APIs and modern React patterns
- **Accessible by default** — keyboard support, ARIA roles, and focus management where it matters
- **Zero mandatory backends** — file uploads, toasts, dialogs, compression, and more stay on the client unless you wire your own network layer
- **Monorepo DX** — shared tooling, parallel builds, and a single command surface via Turborepo

## Installation

Install packages individually from npm. Peer dependency: **React 18+** (React 19 supported).

```bash
npm install @react-toolkit/file-uploader
npm install @react-toolkit/image-compressor
npm install @react-toolkit/product-tour
npm install @react-toolkit/command-palette
npm install @react-toolkit/toast
npm install @react-toolkit/confirm-dialog
npm install @react-toolkit/activity-log
npm install @react-toolkit/password-strength
npm install @react-toolkit/signature-pad
npm install @react-toolkit/copy-button
```

Or with pnpm / yarn:

```bash
pnpm add @react-toolkit/toast
yarn add @react-toolkit/toast
```

## Packages

| Package | Description | npm |
| --- | --- | --- |
| `@react-toolkit/file-uploader` | Drag-and-drop file uploader with progress, previews, and validation | `npm install @react-toolkit/file-uploader` |
| `@react-toolkit/image-compressor` | Browser-based image compression with resize and WebP support | `npm install @react-toolkit/image-compressor` |
| `@react-toolkit/product-tour` | Step-by-step product tour and onboarding | `npm install @react-toolkit/product-tour` |
| `@react-toolkit/command-palette` | Accessible Cmd/Ctrl+K command palette | `npm install @react-toolkit/command-palette` |
| `@react-toolkit/toast` | Promise-aware toast notifications | `npm install @react-toolkit/toast` |
| `@react-toolkit/confirm-dialog` | Promise-based confirm and alert dialogs | `npm install @react-toolkit/confirm-dialog` |
| `@react-toolkit/activity-log` | Activity and audit log timeline | `npm install @react-toolkit/activity-log` |
| `@react-toolkit/password-strength` | Accessible password strength meter | `npm install @react-toolkit/password-strength` |
| `@react-toolkit/signature-pad` | Digital signature pad (mouse, touch, pen) | `npm install @react-toolkit/signature-pad` |
| `@react-toolkit/copy-button` | Accessible copy-to-clipboard button | `npm install @react-toolkit/copy-button` |

## Examples

Minimal usage snippets live in [`examples/`](./examples):

| Example | Path |
| --- | --- |
| File uploader | [`examples/file-uploader/example.tsx`](./examples/file-uploader/example.tsx) |
| Image compressor | [`examples/image-compressor/example.tsx`](./examples/image-compressor/example.tsx) |
| Product tour | [`examples/product-tour/example.tsx`](./examples/product-tour/example.tsx) |
| Command palette | [`examples/command-palette/example.tsx`](./examples/command-palette/example.tsx) |
| Toast | [`examples/toast/example.tsx`](./examples/toast/example.tsx) |
| Confirm dialog | [`examples/confirm-dialog/example.tsx`](./examples/confirm-dialog/example.tsx) |
| Activity log | [`examples/activity-log/example.tsx`](./examples/activity-log/example.tsx) |
| Password strength | [`examples/password-strength/example.tsx`](./examples/password-strength/example.tsx) |
| Signature pad | [`examples/signature-pad/example.tsx`](./examples/signature-pad/example.tsx) |
| Copy button | [`examples/copy-button/example.tsx`](./examples/copy-button/example.tsx) |

### Quick start

```tsx
import { Toaster, toast } from '@react-toolkit/toast';

function App() {
  return (
    <>
      <Toaster />
      <button type="button" onClick={() => toast.success('Saved!')}>
        Notify
      </button>
    </>
  );
}
```

## Documentation

- Per-package APIs: see each package under [`packages/`](./packages) (`src/index.ts` and types)
- Usage samples: [`examples/`](./examples)
- Contributing guide: [`CONTRIBUTING.md`](./CONTRIBUTING.md)
- Security policy: [`SECURITY.md`](./SECURITY.md)
- Changelog: [`CHANGELOG.md`](./CHANGELOG.md)

## Developing locally

Prerequisites: **Node.js 18+** (CI uses 20) and **pnpm** (see `packageManager` in `package.json`).

```bash
pnpm install
pnpm dev
pnpm build
pnpm test
pnpm lint
pnpm typecheck
```

| Command | Description |
| --- | --- |
| `pnpm install` | Install workspace dependencies |
| `pnpm dev` | Run package `dev` tasks via Turborepo |
| `pnpm build` | Build all packages |
| `pnpm test` | Run unit tests |
| `pnpm lint` | Lint the monorepo |
| `pnpm typecheck` | Type-check all packages |

## Browser support

Targets modern evergreen browsers:

- Chrome / Edge (latest 2)
- Firefox (latest 2)
- Safari (latest 2)

Features that rely on specific Web APIs (Clipboard, Canvas, `localStorage`, File / Blob APIs) require a supporting environment. Server-side rendering is supported for components that do not touch those APIs until mount or user interaction.

## Contributing

Contributions are welcome. Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) and follow the [`Code of Conduct`](./CODE_OF_CONDUCT.md).

## License

[MIT](./LICENSE) © React Toolkit Contributors
