const fs = require('fs');
const txt = fs.readFileSync('temp_gate.html', 'utf8');
const fs = require('fs');
const targets = ['index.backup.html','index.html','temp_gate.html'];
const p=['Chào mừng đến với Henry EduTech','Tên','Lớp','Sở thích','Nơi ở','Mã khóa Check-in','Mời vào','Thẻ Vào Nhà','thanh đáy khóa','Henry EduTech','Welcome Gate','Welcome'];
targets.forEach(f=>{
  try {
    const txt = fs.readFileSync(f,'utf8');
    console.log('== FILE',f,'len',txt.length,'==');
    p.forEach(m=>{
      let i=0,c=0;const pos=[];
      while((i=txt.indexOf(m,i))>=0&&c<8){pos.push(i);i++;c++;}
      console.log('   ',m,'->',c,pos.join(','));
    });
  } catch(e){ console.log('== FILE',f,'ERR',e.message,'=='); }
});
