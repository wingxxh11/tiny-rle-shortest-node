const fs = require('fs');
const [name] = fs.readdirSync('/input');
const text = fs.readFileSync('/input/' + name, 'utf8');
const body = text.replace(/^.+\n/, '');
const encoded = body.replace(/(\w)\1*/g, (m) => m.length + m[0]);
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', encoded);
