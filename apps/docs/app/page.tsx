import Link from 'next/link';
import type { ReactNode } from 'react';
import { CodeBlock } from '../components/CodeBlock';

export default function IntroductionPage(): ReactNode {
  return (
    <>
      <h1>React Toolkit</h1>
      <p className="lead">
        A collection of production-ready React components and utilities — file uploads, toasts,
        confirm dialogs, command palettes, and more. No AI APIs. ESM packages with CSS that you
        import once.
      </p>

      <h2>What you get</h2>
      <ul>
        <li>Ten focused packages under <code>@react-toolkit/*</code></li>
        <li>React 18 and 19 peer support</li>
        <li>TypeScript types shipped from <code>dist</code></li>
        <li>Styles via <code>@react-toolkit/&lt;name&gt;/styles.css</code></li>
        <li>Accessible defaults with room to customize</li>
      </ul>

      <h2>Packages</h2>
      <ul>
        <li>
          <Link href="/packages/file-uploader">File Uploader</Link> — drag-and-drop uploads with
          progress
        </li>
        <li>
          <Link href="/packages/image-compressor">Image Compressor</Link> — browser-side resize and
          compress
        </li>
        <li>
          <Link href="/packages/product-tour">Product Tour</Link> — step-by-step onboarding
        </li>
        <li>
          <Link href="/packages/command-palette">Command Palette</Link> — Cmd/Ctrl+K fuzzy search
        </li>
        <li>
          <Link href="/packages/toast">Toast</Link> — promise-aware notifications
        </li>
        <li>
          <Link href="/packages/confirm-dialog">Confirm Dialog</Link> — promise-based confirm/alert
        </li>
        <li>
          <Link href="/packages/activity-log">Activity Log</Link> — timeline of user events
        </li>
        <li>
          <Link href="/packages/password-strength">Password Strength</Link> — meter and rule checks
        </li>
        <li>
          <Link href="/packages/signature-pad">Signature Pad</Link> — mouse, touch, and pen
        </li>
        <li>
          <Link href="/packages/copy-button">Copy Button</Link> — clipboard with feedback
        </li>
      </ul>

      <h2>Install one package</h2>
      <CodeBlock>{`npm install @react-toolkit/toast`}</CodeBlock>

      <p>
        Then see <Link href="/installation">Installation</Link> and{' '}
        <Link href="/quick-start">Quick start</Link>, or open the playground app for live demos.
      </p>
    </>
  );
}
