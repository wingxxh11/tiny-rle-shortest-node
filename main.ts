import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

const entries = readdirSync(inputDir);
const inputName = entries[0];

const text = readFileSync(inputDir + "/" + inputName, "utf8");
const lines = text.split("\n");

const testCount = parseInt(lines[0], 10);

function encodeLine(line: string): string {
  let encoded = "";
  let runLength = 0;
  let runChar = "";
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === runChar) {
      runLength++;
    } else {
      if (runLength > 0) {
        encoded += runLength + runChar;
      }
      runChar = ch;
      runLength = 1;
    }
  }
  if (runLength > 0) {
    encoded += runLength + runChar;
  }
  return encoded;
}

const results: string[] = [];
for (let t = 0; t < testCount; t++) {
  results.push(encodeLine(lines[t + 1]));
}

const outputName = inputName.slice(0, -2) + "out";
writeFileSync(outputDir + "/" + outputName, results.join("\n") + "\n");
