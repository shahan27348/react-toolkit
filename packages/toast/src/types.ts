import type { CSSProperties, ReactNode } from 'react';

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  /** Custom toast id. Reusing an id updates the existing toast. */
  id?: string;
  type?: ToastType;
  /** Auto-dismiss duration in ms. `Infinity` or `0` disables auto-dismiss. */
  duration?: number;
  position?: ToastPosition;
  /** Show a close button. Defaults to `true`. */
  dismissible?: boolean;
  /** Override the default type icon. */
  icon?: ReactNode;
  /** Secondary text below the message. */
  description?: ReactNode;
  /** Optional action button. */
  action?: ToastAction;
  className?: string;
  style?: CSSProperties;
  onDismiss?: (id: string) => void;
  onAutoClose?: (id: string) => void;
}

export interface ToastItem {
  id: string;
  message: ReactNode;
  type: ToastType;
  duration: number;
  position: ToastPosition;
  dismissible: boolean;
  icon?: ReactNode;
  description?: ReactNode;
  action?: ToastAction;
  className?: string;
  style?: CSSProperties;
  createdAt: number;
  /** Soft-removed while exit animation plays. */
  dismissed: boolean;
  onDismiss?: (id: string) => void;
  onAutoClose?: (id: string) => void;
}

export interface PromiseToastMessages<T> {
  loading: ReactNode;
  success: ReactNode | ((data: T) => ReactNode);
  error: ReactNode | ((error: unknown) => ReactNode);
}

export interface ToasterProps {
  /** Default position for all toasts. */
  position?: ToastPosition;
  /** Maximum number of visible toasts; extras are queued. */
  maxVisible?: number;
  /** Default auto-dismiss duration in ms. */
  duration?: number;
  /** Gap between stacked toasts. */
  gap?: number;
  /** Offset from the viewport edge. */
  offset?: number | string;
  className?: string;
  style?: CSSProperties;
  /** Defaults merged into every toast. */
  toastOptions?: Partial<ToastOptions>;
}
