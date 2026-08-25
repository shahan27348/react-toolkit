import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ImageCompressor } from './ImageCompressor';

vi.mock('./compressImage', async () => {
  const actual = await vi.importActual<typeof import('./compressImage')>('./compressImage');
  return {
    ...actual,
    compressImages: vi.fn(async (files: File[]) =>
      files.map((file, index) => ({
        file: new File([new Uint8Array(4)], `out-${String(index)}.jpg`, { type: 'image/jpeg' }),
        blob: new Blob([new Uint8Array(4)], { type: 'image/jpeg' }),
        originalSize: file.size,
        compressedSize: 4,
        width: 10,
        height: 8,
        previewUrl: 'blob:mock-preview',
      })),
    ),
    revokeCompressPreview: vi.fn(),
  };
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('ImageCompressor', () => {
  it('renders picker controls', () => {
    render(<ImageCompressor />);
    expect(screen.getByRole('button', { name: 'Choose images' })).toBeInTheDocument();
    expect(screen.getByLabelText('Compression quality')).toBeInTheDocument();
    expect(screen.getByLabelText('Output format')).toBeInTheDocument();
  });

  it('compresses selected images and shows before/after', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const { container } = render(<ImageCompressor onComplete={onComplete} />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File([new Uint8Array(40)], 'shot.png', { type: 'image/png' });
    await user.upload(input, file);

    expect(await screen.findByText(/Saved/i)).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalled();
    expect(screen.getByAltText('Original shot.png')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Download out-0.jpg/i })).toBeInTheDocument();
  });
});
