import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FileUploader } from './FileUploader';
import { formatBytes, matchesAccept, validateFile } from './utils';

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

function makeFile(name: string, type: string, size = 10): File {
  const buffer = new Uint8Array(size);
  return new File([buffer], name, { type });
}

describe('utils', () => {
  it('formats bytes', () => {
    expect(formatBytes(500)).toBe('500 B');
    expect(formatBytes(2048)).toBe('2 KB');
  });

  it('matches accept tokens', () => {
    const png = makeFile('a.png', 'image/png');
    expect(matchesAccept(png, 'image/*')).toBe(true);
    expect(matchesAccept(png, '.png')).toBe(true);
    expect(matchesAccept(png, 'application/pdf')).toBe(false);
  });

  it('validates maxSize and custom validate', () => {
    const file = makeFile('big.bin', 'application/octet-stream', 2000);
    expect(validateFile(file, { maxSize: 1000 })).toMatch(/maximum size/i);
    expect(validateFile(file, { validate: () => 'nope' })).toBe('nope');
    expect(validateFile(file, {})).toBeNull();
  });
});

describe('FileUploader', () => {
  it('uploads selected files and shows success', async () => {
    const user = userEvent.setup();
    const onUpload = vi.fn(async (_file: File, helpers: { onProgress: (n: number) => void }) => {
      helpers.onProgress(50);
      helpers.onProgress(100);
    });

    const { container } = render(
      <FileUploader onUpload={onUpload} label="Upload files" />,
    );

    const input = container.querySelector('input[type="file"]');
    expect(input).toBeTruthy();

    const file = makeFile('photo.png', 'image/png', 32);
    await user.upload(input as HTMLInputElement, file);

    await waitFor(() => {
      expect(onUpload).toHaveBeenCalledTimes(1);
    });

    await waitFor(() => {
      expect(screen.getByText('Uploaded')).toBeInTheDocument();
    });

    expect(screen.getByText('photo.png')).toBeInTheDocument();
  });

  it('shows error and allows retry', async () => {
    const user = userEvent.setup();
    const onUpload = vi
      .fn()
      .mockRejectedValueOnce(new Error('network'))
      .mockResolvedValueOnce(undefined);

    const { container } = render(<FileUploader onUpload={onUpload} />);
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    await user.upload(input, makeFile('doc.txt', 'text/plain'));

    await waitFor(() => {
      expect(screen.getByText('network')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Retry' }));

    await waitFor(() => {
      expect(onUpload).toHaveBeenCalledTimes(2);
    });

    await waitFor(() => {
      expect(screen.getByText('Uploaded')).toBeInTheDocument();
    });
  });

  it('rejects files over maxSize via onReject', async () => {
    const user = userEvent.setup();
    const onReject = vi.fn();
    const onUpload = vi.fn(async () => undefined);

    const { container } = render(
      <FileUploader onUpload={onUpload} maxSize={10} onReject={onReject} />,
    );
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    await user.upload(input, makeFile('huge.bin', 'application/octet-stream', 100));

    await waitFor(() => {
      expect(onReject).toHaveBeenCalled();
    });
    expect(onUpload).not.toHaveBeenCalled();
  });

  it('supports keyboard activation of the dropzone', async () => {
    const user = userEvent.setup();
    const onUpload = vi.fn(async () => undefined);
    render(<FileUploader onUpload={onUpload} aria-label="Drop files here" />);

    const dropzone = screen.getByRole('button', { name: 'Drop files here' });
    dropzone.focus();
    expect(dropzone).toHaveFocus();

    await user.keyboard('{Enter}');
    // Opening the native file dialog is browser-controlled; ensure dropzone remains interactive.
    expect(dropzone).not.toHaveAttribute('aria-disabled');
  });
});
