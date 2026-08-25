import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, cleanup, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CopyButton } from './CopyButton';

const copyTextToClipboard = vi.hoisted(() => vi.fn<(text: string) => Promise<void>>());

vi.mock('./clipboard', () => ({
  copyTextToClipboard,
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('CopyButton', () => {
  it('copies text and shows success state', async () => {
    const user = userEvent.setup();
    const onCopy = vi.fn();
    copyTextToClipboard.mockResolvedValue(undefined);

    render(
      <CopyButton text="hello world" onCopy={onCopy} copyLabel="Copy" copiedLabel="Copied!" />,
    );

    await user.click(screen.getByRole('button', { name: 'Copy' }));

    await waitFor(() => {
      expect(copyTextToClipboard).toHaveBeenCalledWith('hello world');
    });

    expect(onCopy).toHaveBeenCalledWith('hello world');
    expect(screen.getByRole('button', { name: 'Copied!' })).toHaveAttribute('data-state', 'copied');
    expect(screen.getByRole('button', { name: 'Copied!' })).toHaveClass('rt-copy-button--copied');
  });

  it('calls onError when clipboard write fails', async () => {
    const user = userEvent.setup();
    const onError = vi.fn();
    copyTextToClipboard.mockRejectedValueOnce(new Error('denied'));

    render(<CopyButton text="secret" onError={onError} />);

    await user.click(screen.getByRole('button', { name: 'Copy' }));

    await waitFor(() => {
      expect(onError).toHaveBeenCalled();
    });

    expect(onError.mock.calls[0]?.[0]).toBeInstanceOf(Error);
    expect(screen.getByRole('button', { name: 'Copy' })).toHaveAttribute('data-state', 'idle');
  });
});
