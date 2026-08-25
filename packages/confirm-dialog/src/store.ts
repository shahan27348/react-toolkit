import type { DialogRequest } from './types';

type Listener = (request: DialogRequest | null) => void;

let nextId = 1;
let current: DialogRequest | null = null;
const queue: DialogRequest[] = [];
const listeners = new Set<Listener>();

function emit(): void {
  for (const listener of listeners) {
    listener(current);
  }
}

function dequeue(): void {
  current = queue.shift() ?? null;
  emit();
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  listener(current);
  return () => {
    listeners.delete(listener);
  };
}

export function getCurrentRequest(): DialogRequest | null {
  return current;
}

export function enqueue(
  mode: DialogRequest['mode'],
  options: DialogRequest['options'],
): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    const request: DialogRequest = {
      id: nextId++,
      mode,
      options,
      resolve,
    };

    if (current === null) {
      current = request;
      emit();
    } else {
      queue.push(request);
    }
  });
}

export function settle(id: number, value: boolean): void {
  if (current === null || current.id !== id) {
    return;
  }

  current.resolve(value);
  dequeue();
}

/** Test helper: clear pending dialogs. */
export function __resetConfirmDialogStore(): void {
  if (current !== null) {
    current.resolve(false);
    current = null;
  }
  while (queue.length > 0) {
    const item = queue.shift();
    item?.resolve(false);
  }
  emit();
}
