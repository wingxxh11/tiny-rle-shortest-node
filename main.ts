import * as b from 'node:fs';
  const [a] = b.readdirSync('/input');
  b.writeFileSync('/output/' + a.replace(/..$/, 'out'), b.readFileSync('/input/' + a, 'utf8').replace(/.*\n?/, '').replace(/(.)\1*/gs, (a, b) => a.length + b))