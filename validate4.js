const fs = require("fs");
const s = fs.readFileSync("D:/HENRY-AI-STUDIO/index.html", "utf8");
const startTag = "<script>";
const endTag = "</script>";
let idx = 0;
let i = 0;
let ok = true;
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
  } catch (e) {
    ok = false;
    console.log("block " + i + " SYNTAX ERR: " + e.message + " (len=" + code.length + ")");
    console.log("STACK: " + String(e.stack).split("\n").slice(0,8).join("\n"));
  }
  idx = b + endTag.length;
}
console.log("UTF8 BOM present: " + s.startsWith("\uFEFF"));
process.exit(ok ? 0 : 1);
