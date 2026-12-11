import { readdirSync, readFileSync, writeFileSync } from "fs";

const inputDirectory = "/input";
const outputDirectory = "/output";

const inputFiles = readdirSync(inputDirectory);
const inputName = inputFiles[0];

const rawText = readFileSync(inputDirectory + "/" + inputName, "utf8");

const firstNewline = rawText.indexOf("\n");
const bodyText = rawText.slice(firstNewline + 1);
const encodedText = bodyText.replace(/([A-Z])\1*/g, (match, letter) => match.length + letter);

const outputName = inputName.slice(0, -2) + "out";
writeFileSync(outputDirectory + "/" + outputName, encodedText);
