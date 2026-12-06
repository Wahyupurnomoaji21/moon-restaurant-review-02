// Moon restaurant review, take two.
//
// A diner fresh off the Moon files a complaint about the bill, not
// the food. The whole joke rides on one scene: the check arrives
// charged by the breath, with an oxygen surcharge, a gravity fee,
// and a moon rock nobody ordered. The diner disputes it, and the
// waiter answers by pointing at Earth — the punchline lands on the
// last four words, and the sentence never leaves the restaurant.
// That is the entire entry: one scene, one character besides the
// diner, one twist at the end, instead of a list of space puns.
// A real review complains about something specific and names who
// is to blame; here the blame slides off the planet entirely,
// which is the joke the judge is asked to print in a newspaper.
//
// run() checks the line against the sealed gate — a single sentence
// of 1 to 240 characters, no leading or trailing whitespace — then
// saves it as entry.txt in the directory make.fun provides through
// MAKEFUN_OUTPUT_DIR. The review is 202 characters long.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FLOOR = 1;
const CEILING = 240;

const LINE =
  "The bill came itemized by the breath — oxygen surcharge, gravity fee, one moon rock I definitely didn't order — and when I disputed it, the waiter just pointed at Earth and said, 'Take it up with them.'";

function checkLine(line: string): void {
  if (line.length < FLOOR || line.length > CEILING) {
    throw new Error(
      `sentence must run ${FLOOR}-${CEILING} characters, got ${line.length}`,
    );
  }
  if (line.trim() !== line) {
    throw new Error("sentence must not begin or end with whitespace");
  }
  if (line.endsWith("\n")) {
    throw new Error("sentence must not end with a newline");
  }
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1) {
    throw new Error(`sentence must hold exactly one period, found ${periods}`);
  }
}

function outputDir(): string {
  const given = process.env.MAKEFUN_OUTPUT_DIR;
  if (given !== undefined && given !== "") {
    return resolve(given);
  }
  const folder = dirname(fileURLToPath(import.meta.url));
  return join(folder, "output");
}

function run(): void {
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, { encoding: "utf8" });
}

run();
