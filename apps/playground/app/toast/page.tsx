'use client';

import { toast } from '@react-toolkitshahan348/toast';
import type { ReactElement } from 'react';

export default function ToastDemoPage(): ReactElement {
  return (
    <>
      <h1>Toast</h1>
      <p className="lead">Fire each toast type plus a promise toast. Toaster is in the root layout.</p>

      <div className="pg-panel">
        <div className="pg-row">
          <button type="button" className="pg-btn" onClick={() => toast.success('Saved successfully')}>
            Success
          </button>
          <button type="button" className="pg-btn" onClick={() => toast.error('Something went wrong')}>
            Error
          </button>
          <button type="button" className="pg-btn" onClick={() => toast.warning('Check your input')}>
            Warning
          </button>
          <button type="button" className="pg-btn" onClick={() => toast.info('Heads up')}>
            Info
          </button>
          <button type="button" className="pg-btn" onClick={() => toast.loading('Workingâ€¦')}>
            Loading
          </button>
          <button
            type="button"
            className="pg-btn pg-btn--primary"
            onClick={() => {
              void toast.promise(
                new Promise<string>((resolve, reject) => {
                  setTimeout(() => {
                    if (Math.random() > 0.35) {
                      resolve('ok');
                    } else {
                      reject(new Error('boom'));
                    }
                  }, 1400);
                }),
                {
                  loading: 'Saving changesâ€¦',
                  success: 'Changes saved',
                  error: 'Could not save',
                },
              );
            }}
          >
            Promise toast
          </button>
          <button type="button" className="pg-btn" onClick={() => toast.clear()}>
            Clear all
          </button>
        </div>
      </div>
    </>
  );
}
