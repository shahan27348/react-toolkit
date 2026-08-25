import Link from 'next/link';
import type { ReactNode } from 'react';

const demos = [
  { href: '/file-uploader', label: 'File Uploader' },
  { href: '/image-compressor', label: 'Image Compressor' },
  { href: '/product-tour', label: 'Product Tour' },
  { href: '/command-palette', label: 'Command Palette' },
  { href: '/toast', label: 'Toast' },
  { href: '/confirm-dialog', label: 'Confirm Dialog' },
  { href: '/activity-log', label: 'Activity Log' },
  { href: '/password-strength', label: 'Password Strength' },
  { href: '/signature-pad', label: 'Signature Pad' },
  { href: '/copy-button', label: 'Copy Button' },
] as const;

export default function PlaygroundHomePage(): ReactNode {
  return (
    <>
      <h1>Playground</h1>
      <p className="lead">
        Interactive demos for every <code>@react-toolkitshahan348/*</code> package. Pick a component from the
        sidebar or below.
      </p>
      <div className="pg-panel">
        <ul>
          {demos.map((demo) => (
            <li key={demo.href}>
              <Link href={demo.href}>{demo.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
