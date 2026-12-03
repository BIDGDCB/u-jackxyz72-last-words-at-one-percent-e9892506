// Last Words at One Percent.
// Writes one single line (1-200 chars): the last words of a phone battery
// at 1% before the screen goes black. Petty, specific and painfully true:
// the battery kept its side of the bargain, the owner scrolled the charge
// away with the charger in reach, and it goes out unplugged — no generic
// goodbye to the world.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'I gave you 99% and you spent it scrolling. The charger was right there the whole time. I die as I lived: unplugged.';

if ([...ENTRY].length > 200) throw new Error('entry over 200 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
