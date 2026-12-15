// When the Mountain Calls — hand-in program (Node 22, standard library only).
// The game is a single offline page under game/; screenshots/ holds four
// real renders of it. This program copies both into the output folder and
// asks the vendored make.fun library to write dossier.json, so what the
// judge reads is byte-for-byte what the gate rebuilds.
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'game'), join(outDir, 'game'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// Caps mirror this bounty's gate: a local run refuses what the scorer would.
const gateCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, gateCaps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('mountain-calls: dossier.json (' + dossier.length + ' bytes) -> ' + outDir);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('mountain-calls: dossier refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
