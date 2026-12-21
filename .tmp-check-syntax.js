const fs = require('fs');
function extractScripts(html) {
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m; const blocks = [];
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1] || '';
    const srcMatch = /src\s*=\s*["'][^"']+["']/i.exec(attrs);
    if (srcMatch) continue; // external script
    blocks.push(m[2]);
  }
  return blocks;
}
let fail = 0;
for (const f of process.argv.slice(2)) {
  const html = fs.readFileSync(f, 'utf8');
  const blocks = extractScripts(html);
  let i = 0;
  for (const block of blocks) {
    i++;
    const trimmed = block.trim();
    if (!trimmed) continue;
    try {
      new Function(trimmed);
    } catch (e) {
      if (e instanceof SyntaxError) {
        console.log('SYNTAX_ERROR', f, 'block#' + i, e.message);
        fail++;
      }
    }
  }
}
process.exit(fail ? 1 : 0);
