import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const source = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const rel = relative(source, output);
if (output === source || (!isAbsolute(rel) && (rel === 'game' || rel.startsWith(`game${sep}`) || rel === 'screenshots' || rel.startsWith(`screenshots${sep}`)))) {
  throw new Error('Output must be outside the source game/ and screenshots/ directories and different from the repository root');
}
mkdirSync(output,{recursive:true});
cpSync(resolve(source,'game'),resolve(output,'game'),{recursive:true});
if (!existsSync(resolve(source,'screenshots'))) mkdirSync(resolve(source,'screenshots'));
cpSync(resolve(source,'screenshots'),resolve(output,'screenshots'),{recursive:true});
const dossier = buildDossier(output,{
  text_max_bytes:163840,
  screenshots:{max:4,max_bytes:262144},
  game_max_files:993,
  game_max_bytes:50331648,
  game_path_max_bytes:1000,
});
writeFileSync(resolve(output,'dossier.json'),dossier);
console.log(`County Line packaged in ${output}`);
