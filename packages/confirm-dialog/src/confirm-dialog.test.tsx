import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmProvider, confirm, alert } from './index';
import { __resetConfirmDialogStore } from './store';

afterEach(() => {
  cleanup();
  __resetConfirmDialogStore();
});

describe('confirm-dialog', () => {
  it('resolves true when confirm is clicked', async () => {
    const user = userEvent.setup();
    render(
      <ConfirmProvider>
        <div>app</div>
      </ConfirmProvider>,
    );

    const promise = confirm({
      title: 'Delete item?',
      description: 'This cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Keep',
      destructive: true,
    });

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Delete item?')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Delete' }));
    await expect(promise).resolves.toBe(true);
  });

  it('resolves false when cancel is clicked', async () => {
    const user = userEvent.setup();
    render(
      <ConfirmProvider>
        <div>app</div>
      </ConfirmProvider>,
    );

    const promise = confirm({
      title: 'Leave page?',
      confirmText: 'Leave',
      cancelText: 'Stay',
    });

    await screen.findByRole('dialog');
    await user.click(screen.getByRole('button', { name: 'Stay' }));
    await expect(promise).resolves.toBe(false);
  });

  it('resolves false on Escape', async () => {
    const user = userEvent.setup();
    render(
      <ConfirmProvider>
        <div>app</div>
      </ConfirmProvider>,
    );

    const promise = confirm({ title: 'Are you sure?' });
    await screen.findByRole('dialog');
    await user.keyboard('{Escape}');
    await expect(promise).resolves.toBe(false);
  });

  it('alert resolves when OK is clicked', async () => {
    const user = userEvent.setup();
    render(
      <ConfirmProvider>
        <div>app</div>
      </ConfirmProvider>,
    );

    const promise = alert({ title: 'Saved', description: 'Changes were saved.', confirmText: 'OK' });
    await screen.findByRole('dialog');
    await user.click(screen.getByRole('button', { name: 'OK' }));
    await expect(promise).resolves.toBeUndefined();
  });
});
