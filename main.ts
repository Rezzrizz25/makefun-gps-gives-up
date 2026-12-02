import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a sat-nav that has finally had enough of its driver. Nine
// ignored turns in, it stops navigating and starts talking back — and
// admits it is just as lost as the person holding it.
const LINE =
  "You ignored me nine times. Fine \u2014 you're on your own. Honestly? So am I.";

// The house gate for this bounty: entry.txt holds one line of UTF-8 text,
// between 1 and 200 characters, and nothing but that line.
const GATE = { minChars: 1, maxChars: 200 };

function checkGate(line: string): string[] {
  const problems: string[] = [];
  if (line.length < GATE.minChars || line.length > GATE.maxChars) {
    problems.push(
      `length ${line.length} outside ${GATE.minChars}-${GATE.maxChars}`,
    );
  }
  if (line.trim() === "") problems.push("line is blank");
  if (/[\r\n]/.test(line)) problems.push("line must not contain a line break");
  return problems;
}

const problems = checkGate(LINE);
if (problems.length > 0) {
  throw new Error(`gate failed: ${problems.join("; ")}`);
}

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });

// Write with no trailing newline, then read the file back: if what came
// back is not exactly LINE, the write was altered and must not ship.
const target = join(folder, "entry.txt");
writeFileSync(target, LINE, "utf8");
if (readFileSync(target, "utf8") !== LINE) {
  throw new Error("entry.txt differs from LINE after writing");
}

function report(path: string, line: string): void {
  const words = line.split(/\s+/).length;
  process.stdout.write(`wrote ${path} (${line.length} chars, ${words} words)\n`);
}

report(target, LINE);
