import type { ReactNode } from 'react';

export function CodeBlock({ children }: { children: string }): ReactNode {
  return (
    <div className="code-block">
      <pre>
        <code>{children.trim()}</code>
      </pre>
    </div>
  );
}
