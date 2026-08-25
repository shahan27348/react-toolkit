import '@testing-library/jest-dom/vitest';

const objectUrls = new Map<string, Blob>();
let objectUrlCounter = 0;

if (typeof URL.createObjectURL !== 'function') {
  URL.createObjectURL = (blob: Blob | MediaSource): string => {
    objectUrlCounter += 1;
    const url = `blob:mock-${String(objectUrlCounter)}`;
    if (blob instanceof Blob) {
      objectUrls.set(url, blob);
    }
    return url;
  };
}

if (typeof URL.revokeObjectURL !== 'function') {
  URL.revokeObjectURL = (url: string): void => {
    objectUrls.delete(url);
  };
}
