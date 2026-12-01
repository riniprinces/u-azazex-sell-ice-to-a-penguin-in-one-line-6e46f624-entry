// One-line ice pitch for a penguin — make.fun bounty entry.
//
// The program assembles a single sales line from three beats:
// a compliment on the penguin's outfit, the product, and the deal.
// It checks the line fits the bounty limit, then saves it as entry.txt.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Bounty limit: one line, at most 200 characters.
const LIMIT = 200;

// Beat 1: the penguin is already dressed for the occasion.
const OUTFIT =
  "You're already wearing the tuxedo — finish the look with";
// Beat 2: the product, aged longer than any freezer could manage.
const PRODUCT = "glacier-aged ice, hand-chilled for 10,000 years.";
// Beat 3: the closing offer.
const OFFER = "Buy one cube, take the whole iceberg home.";

const BEATS = [OUTFIT, PRODUCT, OFFER];

function assemble(beats) {
  return beats.join(" ").replace(/\s+/g, " ").trim();
}

function checkLine(line) {
  const problems = [];
  if (line.length === 0) problems.push("line is empty");
  if (line.length > LIMIT) {
    problems.push(`line is ${line.length} chars, limit is ${LIMIT}`);
  }
  if (line.includes("\n")) problems.push("line must not contain a newline");
  return problems;
}

function wordCount(line) {
  return line.split(" ").filter(Boolean).length;
}

function run() {
  const line = assemble(BEATS);
  const problems = checkLine(line);
  if (problems.length > 0) {
    throw new Error("invalid pitch: " + problems.join("; "));
  }
  const target = join(process.cwd(), "entry.txt");
  writeFileSync(target, line + "\n", { encoding: "utf8" });
  console.log(`entry.txt: ${line.length} chars, ${wordCount(line)} words`);
  console.log(line);
}

run();
