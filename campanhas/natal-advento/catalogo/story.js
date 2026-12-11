const {chromium}=require('playwright');const fs=require('fs');
const R='/home/claude/mh-automacao',F='/home/claude/work/fonts',D=__dirname+'/../artes2/dica/';
const ims=['CEB7081-1','BRI25810','COL17306','AN5401'];
const css=`@import url('file://${F}/cormorant-garamond/500.css');@import url('file://${F}/cormorant-garamond/500-italic.css');@import url('file://${F}/barlow-semi-condensed/300.css');@import url('file://${F}/barlow-semi-condensed/500.css');
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Barlow Semi Condensed';color:#f6efe4;text-align:center;background:radial-gradient(ellipse at 50% 35%,#6a1622 0,#45101a 45%,#250609 100%)}
.fr{position:absolute;inset:36px;border:1.5px solid rgba(217,180,106,.55)}
.logo{position:absolute;top:90px;left:50%;transform:translateX(-50%);height:130px}
.so{font-size:30px;letter-spacing:9px;color:#d9b46a;font-weight:500}
.t1{font-family:'Cormorant Garamond';font-size:120px;line-height:.95}.t2{font-family:'Cormorant Garamond';font-style:italic;font-size:130px;line-height:1;color:#d9b46a}
.grid{position:absolute;top:630px;left:170px;right:170px;display:grid;grid-template-columns:1fr 1fr;gap:22px}
.grid img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.5);border:2px solid rgba(217,180,106,.5)}
.box{position:absolute;left:150px;right:150px;bottom:90px;height:180px;border:2px dashed rgba(217,180,106,.8);border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.txt{font-size:34px;font-weight:300}`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1080,height:1920}});
const h=`<html><head><meta charset=utf-8><style>${css}</style></head><body><div class=fr></div><img class=logo src="file://${R}/marca/selo_branco.png">
<div style="position:absolute;top:250px;left:0;right:0"><div class=so>✦ CHEGOU ✦</div><div class=t1 style="margin-top:24px">Catálogo</div><div class=t2>de Natal</div>
<div class=txt style="margin-top:18px">54 peças a pronta entrega 🎁</div></div>
<div class=grid>${ims.map(c=>`<img src="file://${D}${c}.jpg">`).join('')}</div>
<div class=so style="position:absolute;bottom:300px;left:0;right:0;font-size:28px">TOQUE NO LINK E CONFIRA 👇</div>
<div class=box></div></body></html>`;
fs.writeFileSync(__dirname+'/_s.html',h);await p.goto('file://'+__dirname+'/_s.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:'/mnt/user-data/outputs/Story-Catalogo-Natal.jpg',type:'jpeg',quality:90});fs.unlinkSync(__dirname+'/_s.html');await b.close();})();
