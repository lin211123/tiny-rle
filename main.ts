// Tiny RLE: run-length encode uppercase ASCII strings.
// Reads the single case in the input directory (MAKEFUN_INPUT_DIR
// or /input), skips the count line, and writes each maximal run
// as <count><char> to the matching .out file. The regex matches
// a character plus its repeats, so the match length is the count
// and the captured character is the letter to print after it.
import fs from 'fs';
const I = process.env.MAKEFUN_INPUT_DIR || '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const f = fs.readdirSync(I)[0];
const [, ...lines] = fs.readFileSync(I + '/' + f, 'utf8').trim().split(/\s+/);
fs.mkdirSync(O, { recursive: true });
fs.writeFileSync(
  O + '/' + f.replace(/\.in$/, '.out'),
  lines.map(s => s.replace(/(.)\1*/g, (m, c) => m.length + c)).join('\n') + '\n'
);
