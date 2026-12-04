// node serve-town.mjs [--open]  -> serves this folder at http://localhost:8790 (explorer: /web/explore.html)
import { fileURLToPath } from 'url'; import path from 'path'; import { exec } from 'child_process';
process.chdir(path.dirname(fileURLToPath(import.meta.url)));
const { serve } = await import('./serve.mjs');
await serve(8790); const url = 'http://localhost:8790/web/explore.html';
console.log('Kota Sukamaju jalan di', url, '(tutup jendela ini untuk berhenti)');
if (process.argv.includes('--open')) exec(`start "" "${url}"`);
