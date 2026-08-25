'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactElement } from 'react';

const links = [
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

export function PlaygroundSidebar(): ReactElement {
  const pathname = usePathname();

  return (
    <aside className="pg-sidebar">
      <Link href="/" className="pg-sidebar__brand">
        Toolkit Playground
      </Link>
      <div className="pg-sidebar__label">Demos</div>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="pg-sidebar__link"
          data-active={pathname === link.href ? 'true' : 'false'}
        >
          {link.label}
        </Link>
      ))}
    </aside>
  );
}
