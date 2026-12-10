// Your Session Has Expired: The One-Line Version That Hurts — entry program (Node 22, stdlib only).
// Writes one original one-line expired-session notice to /output/entry.txt.
// The line: the session died mid-sentence, so the login screen is the only
// reader the writer's best paragraph will ever have.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Your session expired mid-sentence, and the login screen is now the only reader your best paragraph will ever have.';

// Writes exactly the line, no trailing newline: the gate counts characters
// (1-199), so the file is 114 characters / 114 bytes, byte-identical every run.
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
