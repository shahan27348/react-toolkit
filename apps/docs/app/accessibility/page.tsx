import type { ReactNode } from 'react';

export default function AccessibilityPage(): ReactNode {
  return (
    <>
      <h1>Accessibility</h1>
      <p className="lead">
        Components aim for keyboard use, focus management, and sensible ARIA where overlays and
        interactive widgets are involved.
      </p>

      <h2>General practices</h2>
      <ul>
        <li>Prefer visible labels and meaningful <code>aria-label</code> overrides where provided</li>
        <li>Keep focus order logical; overlays restore focus on close where applicable</li>
        <li>Do not remove outline styles without providing an equivalent focus indicator</li>
        <li>Test with keyboard only and with a screen reader for critical flows</li>
      </ul>

      <h2>By package</h2>
      <ul>
        <li>
          <strong>Toast</strong> — live region announcements; dismissible controls are keyboard
          reachable
        </li>
        <li>
          <strong>Confirm Dialog</strong> — modal dialog pattern with Escape and backdrop cancel
        </li>
        <li>
          <strong>Command Palette</strong> — dialog + listbox-style navigation with arrow keys
        </li>
        <li>
          <strong>File Uploader</strong> — labeled dropzone and file input; status text for progress
        </li>
        <li>
          <strong>Password Strength</strong> — meter semantics and rule checklist
        </li>
        <li>
          <strong>Copy Button</strong> — button with state change announced via label swap
        </li>
        <li>
          <strong>Signature Pad</strong> — labeled drawing surface; provide clear/undo controls in
          your UI
        </li>
        <li>
          <strong>Product Tour</strong> — focusable step actions; skip and finish available
        </li>
        <li>
          <strong>Activity Log</strong> — semantic list/timeline content; supply clear event text
        </li>
        <li>
          <strong>Image Compressor</strong> — labeled file picker and progress feedback
        </li>
      </ul>
    </>
  );
}
