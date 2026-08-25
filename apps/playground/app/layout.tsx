import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PlaygroundSidebar } from '../components/PlaygroundSidebar';
import { Providers } from '../components/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'React Toolkit Playground',
    template: '%s · Playground',
  },
  description: 'Interactive demos for React Toolkit packages.',
};

export default function RootLayout({ children }: { children: ReactNode }): ReactNode {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="pg-shell">
            <PlaygroundSidebar />
            <main className="pg-main">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
