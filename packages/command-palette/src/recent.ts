const DEFAULT_KEY = 'rt-command-palette-recent';

export function readRecentIds(
  storageKey: string = DEFAULT_KEY,
  limit = 5,
): string[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((id): id is string => typeof id === 'string').slice(0, limit);
  } catch {
    return [];
  }
}

export function pushRecentId(
  id: string,
  storageKey: string = DEFAULT_KEY,
  limit = 5,
): string[] {
  const existing = readRecentIds(storageKey, limit);
  const next = [id, ...existing.filter((item) => item !== id)].slice(0, limit);

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage errors.
    }
  }

  return next;
}

export function clearRecentIds(storageKey: string = DEFAULT_KEY): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    // Ignore storage errors.
  }
}
