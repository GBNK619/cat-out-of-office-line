// cat-out-of-office-line
// A tiny Node-only program that writes the entry line to entry.txt (UTF-8).
// The output folder comes from MAKEFUN_OUTPUT_DIR when set; otherwise
// it falls back to an "output" folder beside this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "Out of office. My human has gone on vacation and left me in charge, so all meetings are cancelled, the sunny spot is booked, and emergencies should be reported to the treat jar.";

const EXPECTED_LENGTH = 177;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) {
    return fromEnv;
  }
  const moduleDir = dirname(fileURLToPath(import.meta.url));
  return join(moduleDir, "output");
}

function assertEntryText(text: string): void {
  if (text.length !== EXPECTED_LENGTH) {
    throw new Error(
      `Entry text must be ${EXPECTED_LENGTH} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Entry text must be a single line without a newline.");
  }
}

function main(): void {
  assertEntryText(ENTRY_TEXT);

  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  // Write the exact text: one line, no trailing newline.
  writeFileSync(outputPath, ENTRY_TEXT, "utf8");
}

main();
