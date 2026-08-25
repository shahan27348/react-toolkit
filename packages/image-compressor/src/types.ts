export type CompressMimeType = 'image/jpeg' | 'image/png' | 'image/webp';

export interface CompressImageOptions {
  /** Output quality for lossy formats (0–1). Default: 0.8. */
  quality?: number;
  /** Maximum output width in CSS pixels. */
  maxWidth?: number;
  /** Maximum output height in CSS pixels. */
  maxHeight?: number;
  /** Output MIME type. Default: image/jpeg. */
  mimeType?: CompressMimeType;
  /** Include an object URL preview of the compressed result. Default: false. */
  includePreview?: boolean;
  /** Optional output file name. Defaults to the source name with a matching extension. */
  fileName?: string;
}

export interface CompressImageResult {
  file: File;
  blob: Blob;
  originalSize: number;
  compressedSize: number;
  width: number;
  height: number;
  previewUrl?: string;
}

export type CompressProgressCallback = (completed: number, total: number) => void;
