import { readdirSync, readFileSync, writeFileSync } from "fs";

const inputDirectory = "/input";
const outputDirectory = "/output";

const inputFiles = readdirSync(inputDirectory);
const inputName = inputFiles[0];

const rawText = readFileSync(inputDirectory + "/" + inputName, "utf8");
const lines = rawText.split("\n");

const testCount = parseInt(lines[0], 10);
const encodedLines = [];

for (let caseIndex = 0; caseIndex < testCount; caseIndex++) {
  const line = lines[caseIndex + 1];
  let encoded = "";
  let runStart = 0;
  while (runStart < line.length) {
    let runEnd = runStart + 1;
    while (runEnd < line.length && line[runEnd] === line[runStart]) {
      runEnd++;
    }
    const runLength = runEnd - runStart;
    encoded += runLength + line[runStart];
    runStart = runEnd;
  }
  encodedLines.push(encoded);
}

const outputName = inputName.slice(0, -2) + "out";
writeFileSync(outputDirectory + "/" + outputName, encodedLines.join("\n") + "\n");
