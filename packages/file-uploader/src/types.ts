import type { CSSProperties, ReactNode } from 'react';

export type UploadStatus = 'idle' | 'uploading' | 'success' | 'error' | 'disabled';

export interface UploadFileItem {
  id: string;
  file: File;
  status: Exclude<UploadStatus, 'disabled'>;
  progress: number;
  error: string | null;
  previewUrl: string | null;
}

export interface UploadHelpers {
  /** Report upload progress from 0–100. */
  onProgress: (percent: number) => void;
}

export type OnUpload = (file: File, helpers: UploadHelpers) => Promise<void>;

export type FileValidateFn = (file: File) => string | null;

export interface FileUploaderSlots {
  /** Override dropzone content. */
  dropzone?: (state: {
    isDragActive: boolean;
    disabled: boolean;
    openFileDialog: () => void;
  }) => ReactNode;
  /** Override a single file row. */
  fileItem?: (
    item: UploadFileItem,
    actions: {
      remove: () => void;
      retry: () => void;
    },
  ) => ReactNode;
}

export interface FileUploaderProps {
  /** MIME types / extensions accepted by the file input (e.g. "image/*,.pdf"). */
  accept?: string;
  /** Maximum file size in bytes. */
  maxSize?: number;
  /** Maximum number of files allowed. Default: unlimited when multiple. */
  maxFiles?: number;
  /** Allow selecting more than one file. Default: true. */
  multiple?: boolean;
  /** Disable all interactions. */
  disabled?: boolean;
  /** Custom per-file validation. Return an error message or null. */
  validate?: FileValidateFn;
  /**
   * Developer-provided upload function. No network calls are made by this package.
   * Call `helpers.onProgress(0–100)` to drive the progress UI.
   */
  onUpload: OnUpload;
  /** Called when the internal file list changes. */
  onChange?: (files: UploadFileItem[]) => void;
  /** Called when a file fails validation before upload. */
  onReject?: (file: File, reason: string) => void;
  className?: string;
  style?: CSSProperties;
  /** Accessible name for the dropzone. Default: "File upload dropzone". */
  'aria-label'?: string;
  /** Dropzone hint text. */
  label?: string;
  /** Secondary hint under the label. */
  hint?: string;
  /** Auto-start upload when files are added. Default: true. */
  autoUpload?: boolean;
  slots?: FileUploaderSlots;
}
