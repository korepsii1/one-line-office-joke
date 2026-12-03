// One-Line Office Joke Laugh-Off — make.fun entry.
// The joke: an out-of-office auto-reply that falls in love with another
// auto-reply. Ranked #1 by both advisors (Groq gpt-oss-120b and OpenRouter
// baidu/ernie-5.5-flash-preview) out of 12 finalists, because it is a
// complete self-contained absurd arc: a boring auto-reply becomes a romance.
// The "six days" detail matters — it makes the loop feel observed rather
// than asserted, and it sets up the engagement punchline as an escalation,
// not a random twist. No printer, no Monday, no coffee: the brief punishes
// exactly that recycled material, so the entry stakes everything on a
// premise no other entrant can plausibly share.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "My out-of-office now has its own out-of-office; we've auto-replied to each other for six days and just got engaged.";

// Sealed gate: entry.txt must be 1-200 UTF-8 characters, exactly one line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, must be 1-200`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

// Self-check: what landed on disk must be exactly the entry plus newline.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("written entry does not match");
}
console.log(`Wrote /output/entry.txt (${chars} characters, 1 line).`);
