[a]=require('fs').readdirSync('/input')
require('fs').writeFileSync('/output/'+a.replace(/in$/,'out'),require('fs').readFileSync('/input/'+a,'utf8').replace(/.+\n/,'').replace(/(.)\1*/g,a=>a.length+a[0]))
