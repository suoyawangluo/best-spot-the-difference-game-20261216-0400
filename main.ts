// Twinlight Atelier — hand-in program (Node 22, standard library only).
// The game is the static site under game/ (open game/index.html in desktop Chrome, no network).
// This program copies game/ and screenshots/ beside it into /output and writes the dossier the
// judge reads, using the kit's vendored buildDossier so the gate's rebuild matches byte for byte.
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: node serve.ts   (then open the printed address)

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: dossier text, at most 4 screenshots of at most 256 KiB each, and the
// game/ tree limits that share /output's own entry budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  // Output check: read the dossier back and confirm it is the bytes just built, the game
  // entry page landed, and 3-4 screenshots came with it. Deterministic: same input tree,
  // same dossier, every run.
  const readBack = readFileSync(join(out, 'dossier.json'));
  const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.'));
  if (readBack.length !== dossier.length || !readBack.equals(Buffer.from(dossier))) {
    throw new Error('dossier.json read-back differs from the built dossier');
  }
  if (!existsSync(join(out, 'game', 'index.html'))) throw new Error('game/index.html missing from output');
  if (shots.length < 3 || shots.length > 4) throw new Error(`expected 3-4 screenshots, found ${shots.length}`);
  console.log(`dossier.json written (${dossier.length} bytes, ${shots.length} screenshots, read-back ok)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
