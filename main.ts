import b from 'node:fs';
  const [a] = b.readdirSync('/input');
  b.writeFileSync('/output/' + a.slice(0, -2) + 'out', b.readFileSync('/input/' + a, 'utf8').replace(/.*\n/, '').replace(/(.)\1*/g, (a, b) => a.length + b))