import type { ToastItem, ToastPosition } from './types';

export type StoreListener = () => void;

export interface ToastStore {
  subscribe: (listener: StoreListener) => () => void;
  getSnapshot: () => readonly ToastItem[];
  getServerSnapshot: () => readonly ToastItem[];
  add: (toast: ToastItem) => string;
  update: (id: string, partial: Partial<ToastItem>) => void;
  dismiss: (id?: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  setMaxVisible: (max: number) => void;
  getMaxVisible: () => number;
  setDefaultPosition: (position: ToastPosition) => void;
  getDefaultPosition: () => ToastPosition;
  setDefaultDuration: (duration: number) => void;
  getDefaultDuration: () => number;
}

const EXIT_MS = 220;

function createStore(): ToastStore {
  let toasts: ToastItem[] = [];
  let queue: ToastItem[] = [];
  let maxVisible = 5;
  let defaultPosition: ToastPosition = 'top-right';
  let defaultDuration = 4000;
  const listeners = new Set<StoreListener>();
  const removalTimers = new Map<string, ReturnType<typeof setTimeout>>();

  const emit = (): void => {
    listeners.forEach((listener) => listener());
  };

  const promoteFromQueue = (): void => {
    while (toasts.filter((t) => !t.dismissed).length < maxVisible && queue.length > 0) {
      const next = queue.shift();
      if (next) {
        toasts = [...toasts, next];
      }
    }
  };

  const clearRemovalTimer = (id: string): void => {
    const timer = removalTimers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      removalTimers.delete(id);
    }
  };

  const subscribe = (listener: StoreListener): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  const getSnapshot = (): readonly ToastItem[] => toasts;

  const getServerSnapshot = (): readonly ToastItem[] => [];

  const add = (toast: ToastItem): string => {
    const existingIndex = toasts.findIndex((t) => t.id === toast.id);
    if (existingIndex !== -1) {
      clearRemovalTimer(toast.id);
      const next = [...toasts];
      next[existingIndex] = { ...next[existingIndex], ...toast, dismissed: false };
      toasts = next;
      emit();
      return toast.id;
    }

    const queuedIndex = queue.findIndex((t) => t.id === toast.id);
    if (queuedIndex !== -1) {
      const next = [...queue];
      next[queuedIndex] = { ...next[queuedIndex], ...toast, dismissed: false };
      queue = next;
      emit();
      return toast.id;
    }

    const visibleCount = toasts.filter((t) => !t.dismissed).length;
    if (visibleCount >= maxVisible) {
      queue = [...queue, toast];
      emit();
      return toast.id;
    }

    toasts = [...toasts, toast];
    emit();
    return toast.id;
  };

  const update = (id: string, partial: Partial<ToastItem>): void => {
    const toastIndex = toasts.findIndex((t) => t.id === id);
    if (toastIndex !== -1) {
      const current = toasts[toastIndex];
      if (!current) {
        return;
      }
      const next = [...toasts];
      next[toastIndex] = { ...current, ...partial, id: current.id };
      toasts = next;
      emit();
      return;
    }

    const queuedIndex = queue.findIndex((t) => t.id === id);
    if (queuedIndex !== -1) {
      const current = queue[queuedIndex];
      if (!current) {
        return;
      }
      const next = [...queue];
      next[queuedIndex] = { ...current, ...partial, id: current.id };
      queue = next;
      emit();
    }
  };

  const remove = (id: string): void => {
    clearRemovalTimer(id);
    const existed = toasts.some((t) => t.id === id);
    toasts = toasts.filter((t) => t.id !== id);
    queue = queue.filter((t) => t.id !== id);
    if (existed) {
      promoteFromQueue();
    }
    emit();
  };

  const dismiss = (id?: string): void => {
    if (id === undefined) {
      const ids = [
        ...toasts.filter((t) => !t.dismissed).map((t) => t.id),
        ...queue.map((t) => t.id),
      ];
      ids.forEach((toastId) => dismiss(toastId));
      return;
    }

    const queuedIndex = queue.findIndex((t) => t.id === id);
    if (queuedIndex !== -1) {
      const [removed] = queue.splice(queuedIndex, 1);
      queue = [...queue];
      removed?.onDismiss?.(id);
      emit();
      return;
    }

    const toast = toasts.find((t) => t.id === id);
    if (!toast || toast.dismissed) {
      return;
    }

    clearRemovalTimer(id);
    toasts = toasts.map((t) => (t.id === id ? { ...t, dismissed: true } : t));
    toast.onDismiss?.(id);
    emit();

    removalTimers.set(
      id,
      setTimeout(() => {
        remove(id);
      }, EXIT_MS),
    );
  };

  const clear = (): void => {
    removalTimers.forEach((timer) => clearTimeout(timer));
    removalTimers.clear();
    toasts = [];
    queue = [];
    emit();
  };

  const setMaxVisible = (max: number): void => {
    maxVisible = Math.max(1, max);
    promoteFromQueue();
    emit();
  };

  const getMaxVisible = (): number => maxVisible;

  const setDefaultPosition = (position: ToastPosition): void => {
    defaultPosition = position;
  };

  const getDefaultPosition = (): ToastPosition => defaultPosition;

  const setDefaultDuration = (duration: number): void => {
    defaultDuration = duration;
  };

  const getDefaultDuration = (): number => defaultDuration;

  return {
    subscribe,
    getSnapshot,
    getServerSnapshot,
    add,
    update,
    dismiss,
    remove,
    clear,
    setMaxVisible,
    getMaxVisible,
    setDefaultPosition,
    getDefaultPosition,
    setDefaultDuration,
    getDefaultDuration,
  };
}

export const store = createStore();

/** @internal Exported for tests. */
export const __createStore = createStore;

export const EXIT_ANIMATION_MS = EXIT_MS;
