// One Line for 2027: Bitcoin and AI — entry program.
//
// Writes one honest prediction about Bitcoin and AI agents in 2027 to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when the harness points
// somewhere else).
//
// The line follows the brief and the winning-patterns skill (§1.18 crypto+AI
// 2027, §1.11/§1.24 price-call density, §1.13 "terjadi vs dirakit"):
// - the SUBJECT is an agent acting on-chain, not a company launching a
//   product (§1.18a — our 9 Dec crypto-ai line lost exactly on this);
// - a NAMED mechanism: Lightning capacity, a public, checkable threshold
//   (§1.18c, §1.3 — the name is the machine, not decoration);
// - an HONEST HEDGE with the confidence made plain: "3-to-2" odds, not a
//   hyped "will" and not vague hedging (judge criterion 2; the brief
//   explicitly prefers honestly hedged over hyped);
// - a SPECIFIC, CHECKABLE claim: 10% of Lightning's total capacity by
//   October 2027 — end of 2027 can show it right or wrong (criterion 3);
// - a POWER INVERSION as the close (§1.18b): the agent raises routing fees
//   on the humans who built it — a new fact, not an echo of the setup
//   (§1.4, §1.13c).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Odds first (confidence made plain), month anchor on the mechanism,
// threshold as the claim, inversion as the close.
const LINE =
  "3-to-2 that by October 2027 an AI agent controls 10% of Lightning's total capacity — and raises routing fees on the humans who built it.";

// The gate: entry.txt must be UTF-8 text of 1-200 characters,
// and not only whitespace. Check before writing so a bad line
// fails loudly here instead of silently at the gate.
//
// Revision 2 (parent, after first local check): the brief's judge
// weighs on-subject first, so the program now enforces it — the
// line must name BOTH sides of the brief (a Bitcoin term AND an
// AI-agent term) and must not carry sloppy spacing (double spaces,
// leading/trailing whitespace), which would read as a draft rather
// than a finished line. The line itself is unchanged; only the
// guard around it got stricter.
function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry is ${length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a link");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("entry must not have leading/trailing or double spaces");
  }
  const lower = text.toLowerCase();
  const bitcoinTerm = /\b(bitcoin|lightning|btc|satoshi)\b/.test(lower);
  const agentTerm = /\b(ai agent|agent)\b/.test(lower);
  if (!bitcoinTerm || !agentTerm) {
    throw new Error("entry must name both Bitcoin and an AI agent (judge criterion 1)");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Read back what landed on disk: the gate reads the file, not the
  // string in memory, so the file itself must match byte for byte.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== LINE) {
    throw new Error("entry.txt on disk does not match the line");
  }
  console.error(`wrote ${[...LINE].length} characters to ${outPath}`);
}

main();
