import $ from'node:fs';
$.readdirSync('/input').map(n=>$.writeFileSync('/output/'+n.replace(/..$/,'out'),$.readFileSync('/input/'+n,'utf8').replace(/.+\n/,'').replace(/(.)\1*/g,$=>$.length+$[0])))