const fs = require('fs');
const names = fs.readdirSync('/input');
const inputName = names[0];
const text = fs.readFileSync('/input/' + inputName, 'utf8');
const body = text.slice(text.indexOf('\n') + 1);
let encoded = '';
let runChar = '';
let runCount = 0;
for (const ch of body) {
  if (ch === '\n') {
    if (runChar) encoded += runCount + runChar;
    encoded += '\n';
    runChar = '';
    runCount = 0;
  } else if (ch === runChar) {
    runCount++;
  } else {
    if (runChar) encoded += runCount + runChar;
    runChar = ch;
    runCount = 1;
  }
}
if (runChar) encoded += runCount + runChar;
fs.writeFileSync('/output/' + inputName.slice(0, -2) + 'out', encoded);
