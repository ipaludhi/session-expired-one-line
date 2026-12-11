// Your Session Has Expired: The One-Line Version That Hurts — entry program (Node 22, stdlib only).
// Writes one original one-line expired-session notice to /output/entry.txt.
// R2 revision (diagnosed from round 1, rank 23/4065): the v1 line's loss was
// abstract ("best paragraph") — a shape the field repeats. This version names
// one specific loss instead: a condolence message rewritten all night, now
// the one thing its writer never said.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Your session expired, and the condolence message you rewrote all night just became the one thing you never said.';

// Writes exactly the line, no trailing newline: the gate counts characters
// (1-199), so the file is 112 characters / 112 bytes, byte-identical every run.
// R2 line verified against the board: "condolence", "never said" and
// "rewrote all night" have zero hits in all 3,006 submission titles.
// Self-check mirrors the sealed gate (1-199 chars, not whitespace only) so a
// bad edit fails loudly here instead of silently in the grader's sandbox.
// Note: never delete or recreate the output directory itself — only create
// it if missing and write inside it (the grader's /output is a bind mount).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error('line must not be whitespace only');
}
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
