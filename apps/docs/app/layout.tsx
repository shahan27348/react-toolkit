import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DocsSidebar } from '../components/DocsSidebar';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'React Toolkit Docs',
    template: '%s · React Toolkit',
  },
  description: 'Documentation for the React Toolkit component packages.',
};

export default function RootLayout({ children }: { children: ReactNode }): ReactNode {
  return (
    <html lang="en">
      <body>
        <div className="docs-shell">
          <DocsSidebar />
          <main className="docs-main">{children}</main>
        </div>
      </body>
    </html>
  );
}
