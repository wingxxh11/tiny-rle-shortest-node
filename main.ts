import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const [a] = readdirSync('/input');
writeFileSync('/output/' + a.slice(0, -2) + 'out', readFileSync('/input/' + a, 'utf8').replace(/.*\n/, '').replace(/(.)\1*/g, (a, b) => a.length + b));