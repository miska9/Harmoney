// คัดลอกไลบรารี QR จาก node_modules ไปไว้ใน www/vendor เพื่อให้ทำงานออฟไลน์ได้
const fs=require('fs'),path=require('path');
const from=path.join(__dirname,'..','node_modules','qrcode-generator','qrcode.js');
const dir=path.join(__dirname,'..','www','vendor');
if(!fs.existsSync(from)){console.error('ไม่พบ qrcode-generator กรุณารัน npm install ก่อน');process.exit(1)}
fs.mkdirSync(dir,{recursive:true});
fs.copyFileSync(from,path.join(dir,'qrcode.js'));
console.log('คัดลอก qrcode.js ไปที่ www/vendor แล้ว');
