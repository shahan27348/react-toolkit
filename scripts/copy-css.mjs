import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cssName = process.argv[2] ?? 'styles.css';
const cwd = process.cwd();
const src = join(cwd, 'src', cssName);
const dest = join(cwd, 'dist', cssName);

if (!existsSync(src)) {
  process.exit(0);
}

mkdirSync(dirname(dest), { recursive: true });
copyFileSync(src, dest);
