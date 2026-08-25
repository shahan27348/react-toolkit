import { afterEach, describe, expect, it, vi } from 'vitest';
import { compressImage, compressImages } from './compressImage';

function mockImageLoad(): void {
  class MockImage {
    onload: ((this: GlobalEventHandlers, ev: Event) => void) | null = null;
    onerror: ((this: GlobalEventHandlers, ev: Event) => void) | null = null;
    naturalWidth = 100;
    naturalHeight = 80;
    width = 100;
    height = 80;
    set src(_value: string) {
      queueMicrotask(() => {
        this.onload?.call(this as unknown as GlobalEventHandlers, new Event('load'));
      });
    }
  }

  vi.stubGlobal('Image', MockImage);
}

function mockCanvas(): void {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
    fillStyle: '',
    fillRect: vi.fn(),
    drawImage: vi.fn(),
  })) as never;

  HTMLCanvasElement.prototype.toBlob = vi.fn((cb: BlobCallback) => {
    cb(new Blob([new Uint8Array([1, 2, 3, 4, 5])], { type: 'image/jpeg' }));
  }) as never;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('compressImage', () => {
  it('compresses an image file and returns metadata', async () => {
    mockImageLoad();
    mockCanvas();

    const file = new File([new Uint8Array(200)], 'photo.png', { type: 'image/png' });
    const result = await compressImage(file, {
      quality: 0.7,
      maxWidth: 50,
      mimeType: 'image/jpeg',
      includePreview: true,
    });

    expect(result.width).toBe(50);
    expect(result.height).toBe(40);
    expect(result.originalSize).toBe(200);
    expect(result.compressedSize).toBe(5);
    expect(result.file.type).toBe('image/jpeg');
    expect(result.file.name).toBe('photo.jpg');
    expect(result.blob).toBeInstanceOf(Blob);
    expect(result.previewUrl).toMatch(/^blob:/);
    if (result.previewUrl) {
      URL.revokeObjectURL(result.previewUrl);
    }
  });

  it('rejects non-image files', async () => {
    const file = new File(['hello'], 'notes.txt', { type: 'text/plain' });
    await expect(compressImage(file)).rejects.toThrow(/Expected an image file/i);
  });

  it('compresses a batch and reports progress', async () => {
    mockImageLoad();
    mockCanvas();
    const onProgress = vi.fn();
    const files = [
      new File([new Uint8Array(20)], 'a.png', { type: 'image/png' }),
      new File([new Uint8Array(20)], 'b.png', { type: 'image/png' }),
    ];

    const results = await compressImages(files, { mimeType: 'image/webp' }, onProgress);
    expect(results).toHaveLength(2);
    expect(onProgress).toHaveBeenCalledWith(1, 2);
    expect(onProgress).toHaveBeenCalledWith(2, 2);
  });
});
