// Entry for the make.fun bounty "Sell Ice to a Penguin in One Line".
//
// The whole entry is a single sales pitch, delivered as one line of text.
// This script's only job: check the line against the competition rules
// (one line, 1-199 characters, real UTF-8 content) and drop it into
// /output/entry.txt where the sealed scorer can read it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const MAX_LENGTH = 199;
const OUTPUT_FILE = resolve("/output", "entry.txt");

// A travelling salesman pitches a penguin on the one thing it already
// owns — by reframing the iceberg as a luxury accessory for the tuxedo
// it is already wearing, with a today-only deal to close the sale.
const PITCH_LINE =
  "Listen, champ — you already wear the tuxedo, so let me sell you the ice that goes with it: glacier-aged, crunch-tested, and today only, buy one cube, get the whole iceberg thrown in.";

type CheckResult = { ok: true } | { ok: false; reason: string };

function checkNotBlank(line: string): CheckResult {
  return line.trim().length > 0
    ? { ok: true }
    : { ok: false, reason: "the pitch is blank" };
}

function checkLength(line: string): CheckResult {
  return line.length >= 1 && line.length <= MAX_LENGTH
    ? { ok: true }
    : {
        ok: false,
        reason: `the pitch is ${line.length} characters, outside the 1-${MAX_LENGTH} range`,
      };
}

function checkSingleLine(line: string): CheckResult {
  const hasLineBreak = line.split("").some((ch) => ch === "\n" || ch === "\r");
  return hasLineBreak
    ? { ok: false, reason: "the pitch must be a single line" }
    : { ok: true };
}

function checkUtf8(line: string): CheckResult {
  // Encoding to UTF-8 and decoding back must reproduce the line exactly.
  const roundTripped = Buffer.from(line, "utf8").toString("utf8");
  return roundTripped === line
    ? { ok: true }
    : { ok: false, reason: "the pitch is not valid UTF-8 text" };
}

function runAllChecks(line: string): void {
  const checks = [checkNotBlank, checkLength, checkSingleLine, checkUtf8];
  for (const check of checks) {
    const result = check(line);
    if (!result.ok) {
      console.error(`invalid pitch: ${result.reason}`);
      process.exit(1);
    }
  }
}

function publish(line: string): void {
  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, line, { encoding: "utf8" });
}

runAllChecks(PITCH_LINE);
publish(PITCH_LINE);
console.log(`Entry written: ${PITCH_LINE.length} characters -> ${OUTPUT_FILE}`);
