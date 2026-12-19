const fs = require('fs');
const t = fs.readFileSync('index.html','utf8');
const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let m; let n=0, errs=0;
while ((m = re.exec(t))) {
  const srcAttr = m[1];
  if (/src\s*=\s*['"][^'"]+['"]/.test(srcAttr)) { console.log('skip external script src='+ (srcAttr.match(/src\s*=\s*['"]([^'"]+)['"]/)||[])[1]); continue; }
  const body = m[2];
  n++;
  try { new Function(body); } catch(e) { errs++; console.log('ERR script#'+n+': '+e.message); }
}
console.log('inline scripts checked:', n, 'errors:', errs);
