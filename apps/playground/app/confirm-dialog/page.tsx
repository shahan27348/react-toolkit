'use client';

import { alert, confirm } from '@react-toolkitshahan348/confirm-dialog';
import { useState, type ReactElement } from 'react';

export default function ConfirmDialogDemoPage(): ReactElement {
  const [result, setResult] = useState<string>('No action yet');

  return (
    <>
      <h1>Confirm Dialog</h1>
      <p className="lead">Await confirm() / alert() under the root ConfirmProvider.</p>

      <div className="pg-panel">
        <div className="pg-row">
          <button
            type="button"
            className="pg-btn pg-btn--primary"
            onClick={async () => {
              const ok = await confirm({
                title: 'Delete draft?',
                description: 'This cannot be undone.',
                confirmText: 'Delete',
                cancelText: 'Keep',
                destructive: true,
              });
              setResult(ok ? 'Confirmed delete' : 'Cancelled');
            }}
          >
            Await confirm()
          </button>
          <button
            type="button"
            className="pg-btn"
            onClick={async () => {
              await alert({
                title: 'All set',
                description: 'Your preferences were updated.',
                confirmText: 'OK',
              });
              setResult('Alert dismissed');
            }}
          >
            Await alert()
          </button>
        </div>
        <p className="pg-status">{result}</p>
      </div>
    </>
  );
}
