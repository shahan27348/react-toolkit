import type { FileValidateFn } from './types';

let idCounter = 0;

export function createFileId(): string {
  idCounter += 1;
  return `rt-file-${String(idCounter)}-${String(Date.now())}`;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return '0 B';
  }
  if (bytes < 1024) {
    return `${String(bytes)} B`;
  }
  const units = ['KB', 'MB', 'GB', 'TB'] as const;
  let value = bytes / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(value >= 10 || unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

export function isImageFile(file: File): boolean {
  return file.type.startsWith('image/');
}

export function createPreviewUrl(file: File): string | null {
  if (!isImageFile(file)) {
    return null;
  }
  return URL.createObjectURL(file);
}

export function revokePreviewUrl(url: string | null): void {
  if (url) {
    URL.revokeObjectURL(url);
  }
}

/**
 * Match a file against an HTML `accept` attribute value.
 * Supports MIME types, wildcards (`image/*`), and extensions (`.pdf`).
 */
export function matchesAccept(file: File, accept: string | undefined): boolean {
  if (!accept || accept.trim() === '' || accept.trim() === '*') {
    return true;
  }

  const tokens = accept
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);

  if (tokens.length === 0) {
    return true;
  }

  const fileName = file.name.toLowerCase();
  const fileType = file.type.toLowerCase();

  return tokens.some((token) => {
    if (token.startsWith('.')) {
      return fileName.endsWith(token);
    }
    if (token.endsWith('/*')) {
      const prefix = token.slice(0, -1);
      return fileType.startsWith(prefix);
    }
    return fileType === token;
  });
}

export function validateFile(
  file: File,
  options: {
    accept?: string;
    maxSize?: number;
    validate?: FileValidateFn;
  },
): string | null {
  if (!matchesAccept(file, options.accept)) {
    return `File type not accepted: ${file.name}`;
  }
  if (options.maxSize !== undefined && file.size > options.maxSize) {
    return `File exceeds maximum size of ${formatBytes(options.maxSize)}`;
  }
  if (options.validate) {
    return options.validate(file);
  }
  return null;
}

export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(100, Math.max(0, Math.round(value)));
}
