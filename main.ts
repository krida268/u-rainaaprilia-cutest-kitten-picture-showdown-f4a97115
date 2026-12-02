// Cutest Kitten Picture Showdown — make.fun entry
// Copies the embedded kitten.png next to this file to <output>/entry.png.
// Deterministic: no network, no randomness, byte-identical output every run.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const source: string = join(here, "kitten.png");
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination: string = join(outputDir, "entry.png");

// Gate guard: the embedded picture must be a whole PNG of at most 1 MiB.
const MAX_BYTES = 1_048_576;
const PNG_MAGIC: readonly number[] = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const size: number = statSync(source).size;
if (size > MAX_BYTES) {
  throw new Error(`kitten.png is ${size} bytes, over the ${MAX_BYTES}-byte limit`);
}
const head: Buffer = readFileSync(source).subarray(0, PNG_MAGIC.length);
if (!PNG_MAGIC.every((byte: number, i: number): boolean => head[i] === byte)) {
  throw new Error("kitten.png does not start with the PNG magic bytes");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
