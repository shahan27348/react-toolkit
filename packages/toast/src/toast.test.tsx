import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { __createStore, store } from './store';
import { toast } from './toast';
import { Toaster } from './Toaster';

describe('toast store', () => {
  it('adds, updates, dismisses, and clears toasts', () => {
    const local = __createStore();

    const id = local.add({
      id: 'a',
      message: 'Hello',
      type: 'info',
      duration: 4000,
      position: 'top-right',
      dismissible: true,
      createdAt: Date.now(),
      dismissed: false,
    });

    expect(id).toBe('a');
    expect(local.getSnapshot()).toHaveLength(1);

    local.update('a', { message: 'Updated', type: 'success' });
    expect(local.getSnapshot()[0]?.message).toBe('Updated');
    expect(local.getSnapshot()[0]?.type).toBe('success');

    local.dismiss('a');
    expect(local.getSnapshot()[0]?.dismissed).toBe(true);

    local.clear();
    expect(local.getSnapshot()).toHaveLength(0);
  });

  it('queues toasts beyond maxVisible and promotes after removal', () => {
    const local = __createStore();
    local.setMaxVisible(2);

    local.add({
      id: '1',
      message: 'One',
      type: 'info',
      duration: 4000,
      position: 'top-right',
      dismissible: true,
      createdAt: 1,
      dismissed: false,
    });
    local.add({
      id: '2',
      message: 'Two',
      type: 'info',
      duration: 4000,
      position: 'top-right',
      dismissible: true,
      createdAt: 2,
      dismissed: false,
    });
    local.add({
      id: '3',
      message: 'Three',
      type: 'info',
      duration: 4000,
      position: 'top-right',
      dismissible: true,
      createdAt: 3,
      dismissed: false,
    });

    expect(local.getSnapshot().map((t) => t.id)).toEqual(['1', '2']);

    local.remove('1');
    expect(local.getSnapshot().map((t) => t.id)).toEqual(['2', '3']);
  });

  it('notifies subscribers', () => {
    const local = __createStore();
    const listener = vi.fn();
    const unsubscribe = local.subscribe(listener);

    local.add({
      id: 'sub',
      message: 'Hi',
      type: 'info',
      duration: 1000,
      position: 'top-right',
      dismissible: true,
      createdAt: Date.now(),
      dismissed: false,
    });

    expect(listener).toHaveBeenCalled();
    unsubscribe();
    listener.mockClear();

    local.clear();
    expect(listener).not.toHaveBeenCalled();
  });
});

describe('toast API + Toaster', () => {
  beforeEach(() => {
    store.clear();
    store.setMaxVisible(5);
    store.setDefaultPosition('top-right');
    store.setDefaultDuration(4000);
  });

  afterEach(() => {
    cleanup();
    store.clear();
  });

  it('renders success, error, warning, and info toasts', async () => {
    render(<Toaster />);

    act(() => {
      toast.success('Saved');
      toast.error('Failed');
      toast.warning('Careful');
      toast.info('Heads up');
    });

    expect(await screen.findByText('Saved')).toBeInTheDocument();
    expect(screen.getByText('Failed')).toBeInTheDocument();
    expect(screen.getByText('Careful')).toBeInTheDocument();
    expect(screen.getByText('Heads up')).toBeInTheDocument();

    expect(document.querySelector('.rt-toast--success')).toBeTruthy();
    expect(document.querySelector('.rt-toast--error')).toBeTruthy();
    expect(document.querySelector('.rt-toast--warning')).toBeTruthy();
    expect(document.querySelector('.rt-toast--info')).toBeTruthy();
  });

  it('supports description, action, className, and style', async () => {
    const onAction = vi.fn();
    render(<Toaster />);

    act(() => {
      toast('Primary', {
        description: 'Secondary copy',
        className: 'custom-toast',
        style: { borderColor: 'rgb(255, 0, 0)' },
        action: { label: 'Undo', onClick: onAction },
        duration: Infinity,
      });
    });

    expect(await screen.findByText('Primary')).toBeInTheDocument();
    expect(screen.getByText('Secondary copy')).toBeInTheDocument();

    const node = document.querySelector('.custom-toast') as HTMLElement | null;
    expect(node).toBeTruthy();
    expect(node?.style.borderColor).toBe('rgb(255, 0, 0)');

    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('dismisses via close button and toast.dismiss', async () => {
    render(<Toaster />);

    let id = '';
    act(() => {
      id = toast('Dismiss me', { duration: Infinity });
    });

    expect(await screen.findByText('Dismiss me')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }));

    await waitFor(() => {
      expect(store.getSnapshot().some((t) => t.id === id && !t.dismissed)).toBe(false);
    });

    act(() => {
      toast('Keep briefly', { duration: Infinity });
    });
    expect(await screen.findByText('Keep briefly')).toBeInTheDocument();

    act(() => {
      toast.dismiss();
    });

    await waitFor(() => {
      expect(store.getSnapshot().every((t) => t.dismissed)).toBe(true);
    });
  });

  it('handles toast.promise success and error', async () => {
    render(<Toaster />);

    const successPromise = Promise.resolve({ ok: true });
    let successResult: { ok: boolean } | undefined;

    await act(async () => {
      successResult = await toast.promise(successPromise, {
        loading: 'Loading…',
        success: (data) => `Done ${String(data.ok)}`,
        error: 'Nope',
      });
    });

    expect(successResult).toEqual({ ok: true });
    expect(await screen.findByText('Done true')).toBeInTheDocument();

    const failure = Promise.reject(new Error('boom'));
    // Prevent unhandled rejection noise in some runners
    failure.catch(() => undefined);

    await act(async () => {
      await expect(
        toast.promise(failure, {
          loading: 'Working…',
          success: 'OK',
          error: (err) => (err instanceof Error ? err.message : 'fail'),
        }),
      ).rejects.toThrow('boom');
    });

    expect(await screen.findByText('boom')).toBeInTheDocument();
  });

  it('updates an existing toast by id', async () => {
    render(<Toaster />);

    act(() => {
      toast.loading('Please wait', { id: 'job-1' });
    });

    expect(await screen.findByText('Please wait')).toBeInTheDocument();

    act(() => {
      toast.success('Finished', { id: 'job-1' });
    });

    expect(await screen.findByText('Finished')).toBeInTheDocument();
    expect(screen.queryByText('Please wait')).not.toBeInTheDocument();
    expect(store.getSnapshot()).toHaveLength(1);
  });

  it('renders into the configured position', async () => {
    render(<Toaster position="bottom-left" />);

    act(() => {
      toast('Bottom left toast', { duration: Infinity });
    });

    expect(await screen.findByText('Bottom left toast')).toBeInTheDocument();
    expect(document.querySelector('.rt-toaster--bottom-left')).toBeTruthy();
  });

  it('clears all toasts with toast.clear', async () => {
    render(<Toaster />);

    act(() => {
      toast('A', { duration: Infinity });
      toast('B', { duration: Infinity });
    });

    expect(await screen.findByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();

    act(() => {
      toast.clear();
    });

    expect(store.getSnapshot()).toHaveLength(0);
  });
});
