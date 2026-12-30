// Last-Line Deduper: keep each distinct line once, at its last occurrence,
// in the order of those last occurrences. Byte-exact lines, single trailing
// newline in and out. Backward scan: the first time a line is seen from the
// end is its last occurrence, so one Set pass collects exactly the kept
// lines; reversing restores last-occurrence order. O(n) average, no sorting.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith('.in')) continue;
  const text = readFileSync(`${inputDir}/${name}`, 'utf8');
  const lines = text.split('\n');
  // Input ends with a single trailing newline: drop the empty tail piece so
  // it is not mistaken for an extra empty line. A lone "\n" is one empty
  // line and survives as lines = [''].
  if (lines[lines.length - 1] === '') lines.pop();
  const seen = new Set<string>();
  const kept: string[] = [];
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i];
    if (!seen.has(line)) {
      seen.add(line);
      kept.push(line);
    }
  }
  kept.reverse();
  writeFileSync(`${outputDir}/${name.slice(0, -3)}.out`, kept.join('\n') + '\n');
}
