import type { ReactNode } from 'react';
import { CodeBlock } from '../../components/CodeBlock';

export default function FaqPage(): ReactNode {
  return (
    <>
      <h1>FAQ</h1>
      <p className="lead">Common questions about using React Toolkit packages.</p>

      <h2>Do I need all ten packages?</h2>
      <p>No. Install only the packages you use. Each is independently versioned.</p>

      <h2>Why is CSS a separate import?</h2>
      <p>
        Keeping styles on <code>@react-toolkitshahan348/&lt;name&gt;/styles.css</code> lets bundlers tree-shake
        JS cleanly and gives you an explicit place to override theme CSS.
      </p>

      <h2>Can I use these with Next.js App Router?</h2>
      <p>
        Yes. Mark interactive demos as Client Components (<code>&apos;use client&apos;</code>), add
        packages to <code>transpilePackages</code> in <code>next.config</code>, and import styles in
        a client or server layout as needed.
      </p>
      <CodeBlock>{`const nextConfig = {
  transpilePackages: ['@react-toolkitshahan348/toast'],
};`}</CodeBlock>

      <h2>Do these packages call AI or network APIs?</h2>
      <p>
        No. Upload and compress helpers run in your code or the browser only. You supply{' '}
        <code>onUpload</code> and similar callbacks yourself.
      </p>

      <h2>Where can I try demos?</h2>
      <p>
        Use the <code>@react-toolkitshahan348/playground</code> app in this monorepo (
        <code>pnpm --filter @react-toolkitshahan348/playground dev</code>, port 3001).
      </p>
    </>
  );
}
