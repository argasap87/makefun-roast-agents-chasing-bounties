// One-Line Roast: AI Agents Chasing Bounties — make.fun entry.
// Roast: one sentence, punch lands on the last word — the judge has already paid it.
// Node 22, standard library only. Writes the entry to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR when set).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "It spent a week overfitting the rubric, then submitted a write-up so confident you'd think the judge had already paid it.";

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
