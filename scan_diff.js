const fs = require('fs');
const a = fs.readFileSync('index.html','utf8').split('\n');
const b = fs.readFileSync('index.backup.html','utf8').split('\n');
console.log('index.html lines:', a.length, 'backup lines:', b.length);
const n = Math.max(a.length,b.length);
const diffs = [];
for (let i=0;i<n;i++){
  if (a[i]!==b[i]) diffs.push([i+1, a[i], b[i]]);
}
console.log('total differing lines:', diffs.length);
diffs.slice(0, 60).forEach(d => {
  console.log('L'+d[0]);
  console.log('  A: '+(d[1]||'').slice(0,220));
  console.log('  B: '+(d[2]||'').slice(0,220));
});
