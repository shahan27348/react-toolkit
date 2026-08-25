'use client';

import { CopyButton } from '@react-toolkitshahan348/copy-button';
import type { ReactElement } from 'react';

import '@react-toolkitshahan348/copy-button/styles.css';

const SAMPLE = 'npm install @react-toolkitshahan348/copy-button';

export default function CopyButtonDemoPage(): ReactElement {
  return (
    <>
      <h1>Copy Button</h1>
      <p className="lead">Copy sample text to the clipboard.</p>
      <div className="pg-panel">
        <code style={{ display: 'block', marginBottom: '0.75rem' }}>{SAMPLE}</code>
        <CopyButton text={SAMPLE} copyLabel="Copy install command" copiedLabel="Copied!" />
      </div>
    </>
  );
}
