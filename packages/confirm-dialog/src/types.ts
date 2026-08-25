import type { CSSProperties, ReactNode } from 'react';

export interface ConfirmButton {
  /** Button label text. */
  label: string;
  /**
   * Whether this button resolves the confirm promise as `true` (confirm)
   * or `false` (cancel). Defaults to `true` for the last button when omitted
   * on custom buttons, or use explicitly.
   */
  confirm?: boolean;
  /** Visual variant. */
  variant?: 'default' | 'destructive' | 'cancel';
  /** Optional autoFocus on this button. */
  autoFocus?: boolean;
}

export interface ConfirmOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  /** Styles the confirm action as destructive (e.g. delete). */
  destructive?: boolean;
  /** Replace default cancel/confirm buttons. */
  buttons?: ConfirmButton[];
  className?: string;
  style?: CSSProperties;
}

export interface AlertOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  className?: string;
  style?: CSSProperties;
}

export type DialogMode = 'confirm' | 'alert';

export interface DialogRequest {
  id: number;
  mode: DialogMode;
  options: ConfirmOptions | AlertOptions;
  resolve: (value: boolean) => void;
}

export interface ConfirmProviderProps {
  children?: ReactNode;
}
