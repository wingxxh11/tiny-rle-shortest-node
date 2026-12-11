[a]=require('fs').readdirSync('/input')
require('fs').writeFileSync('/output/'+a.slice(0,-2)+'out',require('fs').readFileSync('/input/'+a,'utf8').replace(/^.+\n/,'').replace(/(\w)\1*/g,a=>a.length+a[0]))
