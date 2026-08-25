import { Toaster, toast } from '@react-toolkit/toast';

/**
 * Minimal toast usage.
 * Mount `<Toaster />` once near the root; call `toast.*` from anywhere.
 */
export function ToastExample() {
  return (
    <>
      <Toaster position="top-right" />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => toast.success('Saved successfully')}>
          Success
        </button>
        <button type="button" onClick={() => toast.error('Something went wrong')}>
          Error
        </button>
        <button
          type="button"
          onClick={() =>
            toast('Heads up', {
              type: 'info',
              description: 'Client-side only — no API keys required.',
            })
          }
        >
          Info
        </button>
        <button
          type="button"
          onClick={() =>
            toast.promise(fakeSave(), {
              loading: 'Saving…',
              success: 'Saved!',
              error: 'Save failed',
            })
          }
        >
          Promise toast
        </button>
      </div>
    </>
  );
}

function fakeSave(): Promise<{ id: string }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.2) resolve({ id: '1' });
      else reject(new Error('network'));
    }, 800);
  });
}
