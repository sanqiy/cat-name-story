import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, one cat, one naming story.
const LINE =
  "My cat is called Noodle because he flopped across my shoes like a dropped strand of spaghetti the first time we met, and he still hasn't moved.";

function checkEntry(text: string): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 280) {
    throw new Error(`entry is ${text.length} characters, over the 280 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (!/called \S+ because/i.test(text)) {
    throw new Error("entry must give the cat's name and why it is called that");
  }
}

checkEntry(LINE);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n");
