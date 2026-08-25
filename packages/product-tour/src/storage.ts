const COMPLETED_VALUE = '1';

export function isTourCompleted(storageKey: string | undefined): boolean {
  if (!storageKey || typeof window === 'undefined') {
    return false;
  }

  try {
    return window.localStorage.getItem(storageKey) === COMPLETED_VALUE;
  } catch {
    return false;
  }
}

export function markTourCompleted(storageKey: string | undefined): void {
  if (!storageKey || typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, COMPLETED_VALUE);
  } catch {
    // Ignore quota / private-mode errors.
  }
}

export function clearTourCompleted(storageKey: string | undefined): void {
  if (!storageKey || typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    // Ignore storage errors.
  }
}
