// main.ts — tiny runner for this make.fun entry.
//
// What it does, in plain terms:
//   - works out where this file lives on disk,
//   - looks for entry.txt sitting right next to it,
//   - reads that file as raw bytes (no decoding, no trimming),
//   - and writes those exact bytes to standard output.
//
// If the file cannot be read, it reports the failure on
// standard error and exits with status 1, printing nothing
// to stdout — a partial or substituted line would be worse
// than no line at all for a one-line entry.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the directory that contains this script, using the
// module URL rather than the caller's working directory, so the
// runner works no matter where it is invoked from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptDir, "entry.txt");

let entryBytes;
try {
  entryBytes = readFileSync(entryPath);
} catch (err) {
  const detail = err instanceof Error ? err.message : String(err);
  process.stderr.write(`main.ts: could not read entry.txt (${detail})\n`);
  process.exit(1);
}

// Emit the bytes exactly as they were read — nothing added,
// nothing stripped — so the output matches entry.txt byte for byte.
process.stdout.write(entryBytes);
