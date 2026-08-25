import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'tsup';

const USE_CLIENT = '"use client";\n';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
  treeshake: true,
  async onSuccess() {
    const file = 'dist/index.js';
    const code = readFileSync(file, 'utf8');
    if (!code.startsWith('"use client"') && !code.startsWith("'use client'")) {
      writeFileSync(file, USE_CLIENT + code);
    }
  },
});
