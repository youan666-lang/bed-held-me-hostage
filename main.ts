// The text fired off to the boss after waking up two hours late, in at
// most 25 words. Betrayed by the alarm, held hostage by the bed.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Boss, my alarm betrayed me, my bed held me hostage, and I just escaped — I'm on my way, slightly feral.";

const words = line.replace(/[—.,!?]/g, ' ').split(/\s+/).filter(Boolean);
if (line.includes('\n')) throw new Error('the text must be one line');
if (words.length > 25) throw new Error(`the text rambled: ${words.length} words, gate is 25`);
if (line.length > 180) throw new Error(`the text is ${line.length} characters, gate is 180`);
if (!/alarm|bed|escaped/i.test(line)) throw new Error('the text forgot the hostage situation');
if (line !== line.trim()) throw new Error('the text left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the text stumbled over a double space');
if (!line.endsWith('.')) throw new Error('the text never finished its sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`two-hours-late text handed in (${words.length}/25 words, ${line.length}/180 characters):`);
console.log(line);
