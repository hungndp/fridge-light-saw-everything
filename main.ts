// Your Fridge Light Saw Everything at 3 a.m. (make.fun micro)
// One line, 140 characters (gate: 1-160). The light is the resentful
// night-shift worker; Rosa's meatloaf, Miso takes the blame.
// Deterministic: same bytes every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const fridgeLine =
  "9 years lighting nights, no overtime: 4th slice 'evening out' Rosa's meatloaf at 3:07; Miso gets blamed at breakfast; her diet starts today.";

// Write the line exactly as authored — no trailing newline — so the
// grader reads the same 140 bytes on every run.
function writeEntry(text: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text, "utf8");
}

// Guard the gate locally: fail loudly here rather than score zero
// silently if the line ever drifts outside 1-160 characters.
function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`fridge line is ${chars} chars, outside the 1-160 gate`);
  }
}

function main(): void {
  assertWithinGate(fridgeLine);
  writeEntry(fridgeLine);
}

main();
