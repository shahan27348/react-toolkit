'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactElement } from 'react';

const guideLinks = [
  { href: '/', label: 'Introduction' },
  { href: '/installation', label: 'Installation' },
  { href: '/quick-start', label: 'Quick start' },
  { href: '/browser-support', label: 'Browser support' },
  { href: '/accessibility', label: 'Accessibility' },
  { href: '/customization', label: 'Customization' },
  { href: '/faq', label: 'FAQ' },
] as const;

const packageLinks = [
  { href: '/packages/file-uploader', label: 'File Uploader' },
  { href: '/packages/image-compressor', label: 'Image Compressor' },
  { href: '/packages/product-tour', label: 'Product Tour' },
  { href: '/packages/command-palette', label: 'Command Palette' },
  { href: '/packages/toast', label: 'Toast' },
  { href: '/packages/confirm-dialog', label: 'Confirm Dialog' },
  { href: '/packages/activity-log', label: 'Activity Log' },
  { href: '/packages/password-strength', label: 'Password Strength' },
  { href: '/packages/signature-pad', label: 'Signature Pad' },
  { href: '/packages/copy-button', label: 'Copy Button' },
] as const;

function NavLink({ href, label }: { href: string; label: string }): ReactElement {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link href={href} className="docs-sidebar__link" data-active={active ? 'true' : 'false'}>
      {label}
    </Link>
  );
}

export function DocsSidebar(): ReactElement {
  return (
    <aside className="docs-sidebar">
      <Link href="/" className="docs-sidebar__brand">
        React Toolkit
      </Link>

      <div className="docs-sidebar__section">
        <div className="docs-sidebar__label">Guides</div>
        {guideLinks.map((link) => (
          <NavLink key={link.href} href={link.href} label={link.label} />
        ))}
      </div>

      <div className="docs-sidebar__section">
        <div className="docs-sidebar__label">Packages</div>
        {packageLinks.map((link) => (
          <NavLink key={link.href} href={link.href} label={link.label} />
        ))}
      </div>
    </aside>
  );
}
