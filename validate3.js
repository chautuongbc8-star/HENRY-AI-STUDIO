const fs = require("fs");
const s = fs.readFileSync("D:/HENRY-AI-STUDIO/index.html", "utf8");
const startTag = "<script>";
const endTag = "</script>";
let idx = 0;
let i = 0;
let ok = true;
const blocks = [];
while (true) {
  const a = s.indexOf(startTag, idx);
  if (a < 0) break;
  const b = s.indexOf(endTag, a + startTag.length);
  if (b < 0) break;
  i++;
  const code = s.substring(a + startTag.length, b);
  try {
    new (require("vm").Script)(code);
    console.log("block " + i + " OK (len=" + code.length + ")");
    blocks.push({i, ok: true, len: code.length});
  } catch (e) {
    ok = false;
    console.log("block " + i + " SYNTAX ERR: " + e.message + " (len=" + code.length + ")");
    // Print first 200 chars of bad block
    console.log("  code snippet: " + JSON.stringify(code.substring(0, 200)));
    blocks.push({i, ok: false, len: code.length, err: e.message});
  }
  idx = b + endTag.length;
}
console.log("UTF8 BOM present: " + s.startsWith("\uFEFF"));
// Now identify which blocks contain regex flags issue by scanning for /...
for (const blk of blocks) {
  if (!blk.ok) {
    const a = s.indexOf(startTag, idxPrev);
    const b2 = s.indexOf(endTag, a + startTag.length);
    const snippet = s.substring(a + startTag.length, b2).trim().substring(0, 300);
    console.log("Bad block code snippet: " + snippet);
  }
}
process.exit(ok ? 0 : 1);
