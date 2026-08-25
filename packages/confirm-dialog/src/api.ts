import type { AlertOptions, ConfirmOptions } from './types';
import { enqueue } from './store';

/**
 * Opens a confirm dialog. Resolves `true` if confirmed, `false` if cancelled
 * (including Escape or backdrop click).
 */
export function confirm(options: ConfirmOptions = {}): Promise<boolean> {
  return enqueue('confirm', options);
}

/**
 * Opens an alert dialog with a single dismiss action. Resolves when closed.
 */
export function alert(options: AlertOptions = {}): Promise<void> {
  return enqueue('alert', options).then(() => undefined);
}
