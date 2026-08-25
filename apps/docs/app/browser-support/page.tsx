import type { ReactNode } from 'react';

export default function BrowserSupportPage(): ReactNode {
  return (
    <>
      <h1>Browser support</h1>
      <p className="lead">
        Packages target modern evergreen browsers. They use standard DOM APIs and ES modules.
      </p>

      <h2>Supported</h2>
      <ul>
        <li>Chrome, Edge, Firefox, Safari — current and previous major</li>
        <li>iOS Safari and Chrome for Android — recent versions</li>
      </ul>

      <h2>API notes</h2>
      <ul>
        <li>
          <strong>Clipboard</strong> (<code>copy-button</code>) — requires a secure context
          (HTTPS or localhost) for the Async Clipboard API; a fallback path is used when needed.
        </li>
        <li>
          <strong>Canvas</strong> (<code>signature-pad</code>, <code>image-compressor</code>) —
          needs a capable canvas implementation; works in all modern browsers.
        </li>
        <li>
          <strong>Pointer events</strong> — preferred for signature input; mouse/touch are covered.
        </li>
        <li>
          <strong>localStorage</strong> — used optionally by product tour and command palette for
          persistence; features degrade gracefully if storage is unavailable.
        </li>
      </ul>

      <h2>Not targeted</h2>
      <p>Internet Explorer and other legacy browsers without ES module or modern DOM support.</p>
    </>
  );
}
