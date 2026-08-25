import '@testing-library/jest-dom/vitest';

let objectUrlCounter = 0;

if (typeof URL.createObjectURL !== 'function') {
  URL.createObjectURL = (_blob: Blob | MediaSource): string => {
    objectUrlCounter += 1;
    return `blob:mock-${String(objectUrlCounter)}`;
  };
}

if (typeof URL.revokeObjectURL !== 'function') {
  URL.revokeObjectURL = (_url: string): void => {
    // no-op in tests
  };
}
