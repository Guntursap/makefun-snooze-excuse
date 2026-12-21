import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Five more minutes, please — yesterday me set this alarm without consulting today me, so negotiations are ongoing.";

function validate(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be empty.");
  }

  if (entry !== entry.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }

  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be exactly one line.");
  }

  if (entry.length > 200) {
    throw new Error(
      `Entry must be at most 200 characters, got ${entry.length}.`,
    );
  }

  const sentenceEndings: string[] = entry.match(/[.!?]/g) ?? [];
  const lastCharacter: string = entry.charAt(entry.length - 1);

  if (
    sentenceEndings.length !== 1 ||
    (lastCharacter !== "." && lastCharacter !== "!" && lastCharacter !== "?")
  ) {
    throw new Error(
      "Entry must be exactly one sentence ending with one terminal punctuation mark.",
    );
  }
}

validate(ENTRY);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");

console.log(ENTRY);
