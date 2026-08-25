import { CopyButton } from '@react-toolkitshahan348/copy-button';

/**
 * Minimal CopyButton usage.
 * Uses the Clipboard API in the browser â€” no backend required.
 */
export function CopyButtonExample() {
  const text = 'Hello world';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <code>{text}</code>
      <CopyButton
        text={text}
        copyLabel="Copy"
        copiedLabel="Copied!"
        onCopy={() => console.log('Copied')}
        onError={(err) => console.error(err)}
      />
    </div>
  );
}
