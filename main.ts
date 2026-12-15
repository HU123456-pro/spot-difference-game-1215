// The Twin Lanterns — hand-in entry point (Node 22, standard library only).
// The gate rebuilds the entry from what this program leaves in /output:
// a copy of the playable game, its screenshots, and a dossier.json made
// with the vendored make.fun library. For a local dry run, point
// MAKEFUN_OUTPUT_DIR at a scratch folder instead of /output.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(destination, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(root, folder), join(destination, folder), { recursive: true });
}

// Caps mirror the gate: four screenshots of at most 256 KiB each, the
// game tree inside 993 entries / 48 MiB, and paths within 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const dossier = buildDossier(destination, caps);
writeFileSync(join(destination, 'dossier.json'), dossier);
console.log('The Twin Lanterns handed in: 6 levels, game/, screenshots/, dossier.json ->', destination);
