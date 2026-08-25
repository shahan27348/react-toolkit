import { ConfirmProvider, confirm, alert } from '@react-toolkitshahan348/confirm-dialog';

/**
 * Minimal confirm / alert usage.
 * Wrap your tree in `<ConfirmProvider />`, then `await confirm()` / `await alert()`.
 */
export function ConfirmDialogExample() {
  return (
    <ConfirmProvider>
      <ConfirmDialogDemo />
    </ConfirmProvider>
  );
}

function ConfirmDialogDemo() {
  async function handleDelete() {
    const ok = await confirm({
      title: 'Delete item?',
      description: 'This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      destructive: true,
    });
    if (ok) {
      console.log('Deleted');
    }
  }

  async function handleInfo() {
    await alert({
      title: 'All set',
      description: 'Your changes were saved locally.',
      confirmText: 'OK',
    });
  }

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button type="button" onClick={handleDelete}>
        Delete
      </button>
      <button type="button" onClick={handleInfo}>
        Show alert
      </button>
    </div>
  );
}
