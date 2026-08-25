import type { CSSProperties } from 'react';

export interface Point {
  x: number;
  y: number;
  pressure: number;
}

export type Stroke = Point[];

export interface SignaturePadHandle {
  clear: () => void;
  undo: () => void;
  redo: () => void;
  isEmpty: () => boolean;
  toDataURL: (type?: string, quality?: number) => string;
  toBlob: (type?: string, quality?: number) => Promise<Blob>;
  toSVG: () => string;
  getStrokes: () => Stroke[];
}

export interface SignaturePadProps {
  /** Logical canvas width in CSS pixels. Default: 400. */
  width?: number;
  /** Logical canvas height in CSS pixels. Default: 200. */
  height?: number;
  /** Stroke width in CSS pixels. Default: 2.5. */
  penWidth?: number;
  /** Stroke color. Default: #0f172a. */
  penColor?: string;
  /** Canvas background. Use "transparent" (default) or any CSS color. */
  background?: string;
  className?: string;
  style?: CSSProperties;
  disabled?: boolean;
  /** Fired when the user finishes a stroke or clears/undos/redos. */
  onChange?: (isEmpty: boolean) => void;
  /** Optional save callback (e.g. from an external Save button using the ref). */
  onSave?: (dataUrl: string) => void;
  /** Accessible label for the drawing surface. */
  'aria-label'?: string;
}
