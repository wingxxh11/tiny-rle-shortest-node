const fs = require('fs');
const inputName = fs.readdirSync('/input')[0];
const body = fs.readFileSync('/input/' + inputName, 'utf8').replace(/.+\n/, '');
const encoded = body.replace(/(.)\1*/g, run => run.length + run[0]);
fs.writeFileSync('/output/' + inputName.replace(/in$/, 'out'), encoded);
