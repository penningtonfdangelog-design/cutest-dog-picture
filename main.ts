// Cutest Dog Picture Showdown — make.fun entry.
// Copies the AI-generated picture shipped next to this file to /output/entry.png.
// Node 22, standard library only. No network, no randomness, deterministic.
import { copyFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('./dog.jpg', import.meta.url));
const outDir = '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(src, `${outDir}/entry.png`);
console.log('wrote /output/entry.png');
