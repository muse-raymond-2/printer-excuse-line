import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

// The entry: one excuse line for a printer that dies the moment a
// deadline is on the line. The joke is the twist — it did not jam,
// it read the deadline, proved it could print, and retired.
const EXCUSE =
  "The printer didn't jam \u2014 it read my deadline, printed one perfect page as proof of life, and retired.";

function writeEntry(target: string): void {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, EXCUSE, "utf8");
}

// The grader reads /output/entry.txt; the repo-root copy is for local checks.
// Deterministic: same bytes on every run, no input, no network, no clock.
writeEntry("/output/entry.txt");
writeEntry(path.join(path.dirname(fileURLToPath(import.meta.url)), "entry.txt"));

process.stdout.write(EXCUSE + "\n");
