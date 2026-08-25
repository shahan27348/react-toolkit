import type { ReactNode } from 'react';
import { CodeBlock } from '../../components/CodeBlock';

export default function InstallationPage(): ReactNode {
  return (
    <>
      <h1>Installation</h1>
      <p className="lead">
        Each package is published independently. Install only what you need, then import its CSS.
      </p>

      <h2>npm</h2>
      <CodeBlock>{`npm install @react-toolkit/toast
npm install @react-toolkit/confirm-dialog`}</CodeBlock>

      <h2>pnpm / yarn</h2>
      <CodeBlock>{`pnpm add @react-toolkit/toast
yarn add @react-toolkit/toast`}</CodeBlock>

      <h2>Peer dependencies</h2>
      <p>
        All packages expect <code>react</code> and <code>react-dom</code> <code>^18</code> or{' '}
        <code>^19</code> in your app.
      </p>

      <h2>Styles</h2>
      <p>
        Import the package stylesheet once at the root of your app (or in the route that uses the
        component):
      </p>
      <CodeBlock>{`import '@react-toolkit/toast/styles.css';`}</CodeBlock>

      <h2>Monorepo (this repo)</h2>
      <p>
        Apps depend on workspace packages with <code>&quot;workspace:*&quot;</code>. From the repo
        root:
      </p>
      <CodeBlock>{`pnpm install
pnpm --filter @react-toolkit/docs dev`}</CodeBlock>
    </>
  );
}
