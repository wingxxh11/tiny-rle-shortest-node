import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

const entries = readdirSync(inputDir);
const inputName = entries[0];

const text = readFileSync(inputDir + "/" + inputName, "utf8");

// Drop the first line (the test count T); the payload lines follow it.
const payload = text.slice(text.indexOf("\n") + 1);

// Encode every maximal run of one letter as <count><letter>.
// Newlines are not matched by the pattern, so line structure is preserved.
const encoded = payload.replace(/([A-Z])\1*/g, (run, ch) => run.length + ch);

const outputName = inputName.slice(0, -2) + "out";
writeFileSync(outputDir + "/" + outputName, encoded);
