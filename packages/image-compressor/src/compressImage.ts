import type {
  CompressImageOptions,
  CompressImageResult,
  CompressMimeType,
  CompressProgressCallback,
} from './types';

const DEFAULT_QUALITY = 0.8;
const DEFAULT_MIME: CompressMimeType = 'image/jpeg';

function extensionForMime(mime: CompressMimeType): string {
  switch (mime) {
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    case 'image/jpeg':
    default:
      return 'jpg';
  }
}

function buildFileName(originalName: string, mime: CompressMimeType, override?: string): string {
  if (override) {
    return override;
  }
  const base = originalName.replace(/\.[^.]+$/, '') || 'image';
  return `${base}.${extensionForMime(mime)}`;
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve(img);
    };
    img.onerror = () => {
      reject(new Error('Failed to load image for compression'));
    };
    img.src = src;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: CompressMimeType,
  quality: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Canvas export failed'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality,
    );
  });
}

function computeTargetSize(
  width: number,
  height: number,
  maxWidth?: number,
  maxHeight?: number,
): { width: number; height: number } {
  let targetW = width;
  let targetH = height;

  if (maxWidth !== undefined && targetW > maxWidth) {
    const ratio = maxWidth / targetW;
    targetW = maxWidth;
    targetH = Math.round(targetH * ratio);
  }

  if (maxHeight !== undefined && targetH > maxHeight) {
    const ratio = maxHeight / targetH;
    targetH = maxHeight;
    targetW = Math.round(targetW * ratio);
  }

  return {
    width: Math.max(1, targetW),
    height: Math.max(1, targetH),
  };
}

/**
 * Compress a single image file in the browser using canvas.
 * Does not call any external APIs.
 */
export async function compressImage(
  file: File,
  options: CompressImageOptions = {},
): Promise<CompressImageResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error(`Expected an image file, received type "${file.type || 'unknown'}"`);
  }

  const quality = options.quality ?? DEFAULT_QUALITY;
  const mimeType = options.mimeType ?? DEFAULT_MIME;
  const objectUrl = URL.createObjectURL(file);

  try {
    const image = await loadImageElement(objectUrl);
    const naturalWidth = image.naturalWidth || image.width;
    const naturalHeight = image.naturalHeight || image.height;

    if (!naturalWidth || !naturalHeight) {
      throw new Error('Unable to determine image dimensions');
    }

    const { width, height } = computeTargetSize(
      naturalWidth,
      naturalHeight,
      options.maxWidth,
      options.maxHeight,
    );

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('2D canvas context is unavailable');
    }

    if (mimeType === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(image, 0, 0, width, height);

    const blob = await canvasToBlob(canvas, mimeType, quality);
    const outName = buildFileName(file.name, mimeType, options.fileName);
    const outFile = new File([blob], outName, {
      type: mimeType,
      lastModified: Date.now(),
    });

    const result: CompressImageResult = {
      file: outFile,
      blob,
      originalSize: file.size,
      compressedSize: blob.size,
      width,
      height,
    };

    if (options.includePreview) {
      result.previewUrl = URL.createObjectURL(blob);
    }

    return result;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Compress multiple images sequentially. Optionally reports progress.
 */
export async function compressImages(
  files: readonly File[],
  options: CompressImageOptions = {},
  onProgress?: CompressProgressCallback,
): Promise<CompressImageResult[]> {
  const results: CompressImageResult[] = [];
  const total = files.length;

  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    if (!file) {
      continue;
    }
    const result = await compressImage(file, options);
    results.push(result);
    onProgress?.(i + 1, total);
  }

  return results;
}

export function revokeCompressPreview(result: CompressImageResult): void {
  if (result.previewUrl) {
    URL.revokeObjectURL(result.previewUrl);
  }
}
