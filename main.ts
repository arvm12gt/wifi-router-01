import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Notice, Tomas: you paid for the wedding film and waited six hours; at 99% I forged your signature, sold the last 1% to the TV, and it screens the vows for the dog.";

if (line.length === 0 || line.length > 180 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-180 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
