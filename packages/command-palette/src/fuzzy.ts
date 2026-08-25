/**
 * Lightweight fuzzy matcher — no external dependencies.
 * Scores based on consecutive character matches, word starts, and early hits.
 */

export interface FuzzyResult<T> {
  item: T;
  score: number;
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export function fuzzyScore(query: string, candidate: string): number {
  const q = normalize(query);
  const c = normalize(candidate);

  if (!q) {
    return 0;
  }
  if (!c) {
    return Number.NEGATIVE_INFINITY;
  }
  if (c === q) {
    return 1000;
  }
  if (c.startsWith(q)) {
    return 800 - (c.length - q.length);
  }
  if (c.includes(q)) {
    return 600 - c.indexOf(q) * 2 - (c.length - q.length);
  }

  let qi = 0;
  let score = 0;
  let consecutive = 0;
  let lastMatch = -2;

  for (let ci = 0; ci < c.length && qi < q.length; ci += 1) {
    if (c[ci] !== q[qi]) {
      consecutive = 0;
      continue;
    }

    consecutive += 1;
    score += 10 + consecutive * 4;

    if (ci === 0 || c[ci - 1] === ' ' || c[ci - 1] === '-' || c[ci - 1] === '_') {
      score += 18;
    }

    if (ci === lastMatch + 1) {
      score += 8;
    }

    lastMatch = ci;
    qi += 1;
  }

  if (qi !== q.length) {
    return Number.NEGATIVE_INFINITY;
  }

  score -= (c.length - q.length) * 0.5;
  return score;
}

export function fuzzyFilter<T>(
  items: T[],
  query: string,
  getText: (item: T) => string,
): FuzzyResult<T>[] {
  const q = normalize(query);
  if (!q) {
    return items.map((item) => ({ item, score: 0 }));
  }

  const results: FuzzyResult<T>[] = [];

  for (const item of items) {
    const score = fuzzyScore(q, getText(item));
    if (score > Number.NEGATIVE_INFINITY) {
      results.push({ item, score });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results;
}
