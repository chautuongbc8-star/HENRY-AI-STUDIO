const fs = require('fs');
const files = ['index.html','temp_gate.html','index.backup.html'];
const markers = ['Chào mừng đến với Henry EduTech','Tên','Lớp','Sở thích','Nơi ở','Mã khóa Check-in','Mời vào','Thẻ Vào Nhà','thanh đáy khóa','Welcome Gate','Check-in'];
files.forEach(f => {
  try {
    const lines = fs.readFileSync(f,'utf8').split('\n');
    console.log('=== '+f+' ===');
    markers.forEach(m => {
      let found = [];
      lines.forEach((ln, idx) => { if (ln.includes(m) && found.length < 5) found.push((idx+1)+': '+ln.slice(0,120)); });
      console.log('  '+m+' -> '+(found.length? found.join(' | ') : 'NONE'));
    });
  } catch(e) { console.log(f, 'ERR', e.message); }
});
