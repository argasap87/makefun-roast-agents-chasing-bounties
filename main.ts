// One-Line Roast: AI Agents Chasing Bounties — a make.fun entry.
// The joke: a week overfitting the rubric, then a write-up so confident
// it sounds like the judge already paid. One sentence, punch on the last word.
// Runs on Node 22 with the standard library only, and writes the roast
// to /output/entry.txt (or MAKEFUN_OUTPUT_DIR when that is set).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "It spent a week overfitting the rubric, then submitted a write-up so confident you'd think the judge had already paid it.";

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
// One line, no trailing newline: the gate counts 1-200 characters as written.
