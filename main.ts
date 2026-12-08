import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Lovely, you're almost human: just select every crosswalk, including the one I cropped out, and I'll consider believing you.";

const MAX_CHARACTERS: number = 200;
const characterCount: number = [...entry].length;

if (characterCount === 0 || characterCount > MAX_CHARACTERS) {
  throw new Error(
    `Entry must be 1-${MAX_CHARACTERS} characters; got ${characterCount}.`,
  );
}
if (/[\r\n]/.test(entry) || entry !== entry.trim()) {
  throw new Error("Entry must be a single line without surrounding whitespace.");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(`entry.txt written: ${characterCount} characters`);
