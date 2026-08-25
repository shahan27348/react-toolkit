import type { ReactNode } from 'react';
import { store } from './store';
import type {
  PromiseToastMessages,
  ToastItem,
  ToastOptions,
  ToastPosition,
  ToastType,
} from './types';

let toastCount = 0;

function generateId(): string {
  toastCount += 1;
  return `toast-${toastCount}-${Date.now().toString(36)}`;
}

const TYPE_DURATION_OVERRIDES: Partial<Record<ToastType, number>> = {
  error: 5000,
  warning: 4500,
  loading: Infinity,
};

function resolveDuration(type: ToastType, duration?: number): number {
  if (duration !== undefined) {
    return duration <= 0 ? Infinity : duration;
  }
  if (TYPE_DURATION_OVERRIDES[type] !== undefined) {
    return TYPE_DURATION_OVERRIDES[type] as number;
  }
  return store.getDefaultDuration();
}

function createToastItem(message: ReactNode, options: ToastOptions = {}): ToastItem {
  const type = options.type ?? 'info';
  const position = options.position ?? store.getDefaultPosition();

  return {
    id: options.id ?? generateId(),
    message,
    type,
    duration: resolveDuration(type, options.duration),
    position,
    dismissible: options.dismissible ?? true,
    icon: options.icon,
    description: options.description,
    action: options.action,
    className: options.className,
    style: options.style,
    createdAt: Date.now(),
    dismissed: false,
    onDismiss: options.onDismiss,
    onAutoClose: options.onAutoClose,
  };
}

function upsert(message: ReactNode, options?: ToastOptions): string {
  const item = createToastItem(message, options);
  return store.add(item);
}

type ToastHandler = {
  (message: ReactNode, options?: ToastOptions): string;
  success: (message: ReactNode, options?: Omit<ToastOptions, 'type'>) => string;
  error: (message: ReactNode, options?: Omit<ToastOptions, 'type'>) => string;
  warning: (message: ReactNode, options?: Omit<ToastOptions, 'type'>) => string;
  info: (message: ReactNode, options?: Omit<ToastOptions, 'type'>) => string;
  loading: (message: ReactNode, options?: Omit<ToastOptions, 'type'>) => string;
  promise: <T>(
    promise: Promise<T> | (() => Promise<T>),
    messages: PromiseToastMessages<T>,
    options?: Omit<ToastOptions, 'type'>,
  ) => Promise<T>;
  dismiss: (id?: string) => void;
  clear: () => void;
  /** Update an existing toast by id. */
  update: (id: string, message: ReactNode, options?: ToastOptions) => void;
};

function createHandler(): ToastHandler {
  const handler = ((message: ReactNode, options?: ToastOptions) =>
    upsert(message, options)) as ToastHandler;

  handler.success = (message, options) =>
    upsert(message, { ...options, type: 'success' });

  handler.error = (message, options) =>
    upsert(message, { ...options, type: 'error' });

  handler.warning = (message, options) =>
    upsert(message, { ...options, type: 'warning' });

  handler.info = (message, options) =>
    upsert(message, { ...options, type: 'info' });

  handler.loading = (message, options) =>
    upsert(message, { ...options, type: 'loading' });

  handler.promise = async <T,>(
    input: Promise<T> | (() => Promise<T>),
    messages: PromiseToastMessages<T>,
    options?: Omit<ToastOptions, 'type'>,
  ): Promise<T> => {
    const id = upsert(messages.loading, {
      ...options,
      type: 'loading',
      duration: Infinity,
    });

    const promise = typeof input === 'function' ? input() : input;

    try {
      const data = await promise;
      const successMessage =
        typeof messages.success === 'function'
          ? messages.success(data)
          : messages.success;

      store.update(id, {
        ...createToastItem(successMessage, {
          ...options,
          id,
          type: 'success',
        }),
        dismissed: false,
      });

      return data;
    } catch (error) {
      const errorMessage =
        typeof messages.error === 'function' ? messages.error(error) : messages.error;

      store.update(id, {
        ...createToastItem(errorMessage, {
          ...options,
          id,
          type: 'error',
        }),
        dismissed: false,
      });

      throw error;
    }
  };

  handler.dismiss = (id?: string) => {
    store.dismiss(id);
  };

  handler.clear = () => {
    store.clear();
  };

  handler.update = (id, message, options) => {
    store.update(id, {
      ...createToastItem(message, { ...options, id }),
      dismissed: false,
    });
  };

  return handler;
}

export const toast = createHandler();

export type { ToastOptions, ToastPosition, ToastType };
