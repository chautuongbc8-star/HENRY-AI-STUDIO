const fs = require("fs");
const s = fs.readFileSync("D:\\HENRY-AI-STUDIO\\index.html", "utf8");
const re = /<script>([\s\S]*?)<\/script>/g;
let m, i = 0, ok = true;
while ((m = re.exec(s))) {
  i++;
  try {
    new (require("vm").Script)(m[1]);
    console.log("block " + i + " OK");
  } catch (e) {
    ok = false;
    console.log("block " + i + " SYNTAX ERR: " + e.message);
  }
}
console.log("blocks: " + i);
console.log("UTF8 BOM present: " + s.startsWith("\uFEFF"));
process.exit(ok ? 0 : 1);
