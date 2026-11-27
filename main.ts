// StatAtlas entrypoint: hands the finished site in for the make.fun bounty.
// The site itself is plain static files in app/ next to this file, with its screenshots
// in screenshots/. This program copies both into the output directory (by default
// /output, or MAKEFUN_OUTPUT_DIR when set, which is what local runs use) and writes
// dossier.json there using the vendored make.fun dossier library. Node 22, standard
// library only, no network, no build step — and it writes the same bytes every run.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps mirror the scorer's limits: the dossier text is capped at 160 KiB, at most
// four screenshots of 256 KiB each, and app/ stays under 993 entries and 16 MiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
