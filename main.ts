// Describe Your Cat in One Line — make.fun entry
// One cat, one exact ritual, one apology owed to a bottle cap.
import { mkdirSync, writeFileSync } from "node:fs";

const cat = "Bimo, a cross-eyed ginger with one torn ear,";
const ritual = "drops the same blue bottle cap into his food bowl at 9:17 every night";
const terms = "and will not eat until I fish it out and apologise to it.";
const line = [cat, ritual, terms].join(" ");

if (line.length < 1 || line.length > 200) throw new Error("gate: 1-200 chars");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
