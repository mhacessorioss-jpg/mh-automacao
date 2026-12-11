const {chromium}=require('playwright');const fs=require('fs');
const R='/home/claude/mh-automacao',F='/home/claude/work/fonts';
const [out,t1,t2,sub]=process.argv.slice(2);
const css=`@import url('file://${F}/cormorant-garamond/500.css');@import url('file://${F}/cormorant-garamond/500-italic.css');@import url('file://${F}/barlow-semi-condensed/300.css');@import url('file://${F}/barlow-semi-condensed/500.css');
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:'Barlow Semi Condensed';color:#f6efe4;text-align:center;background:radial-gradient(ellipse at 50% 42%,#6a1622 0,#45101a 45%,#250609 100%)}
.fr{position:absolute;inset:36px;border:1.5px solid rgba(217,180,106,.55)}.fr2{position:absolute;inset:50px;border:1px solid rgba(217,180,106,.25)}
.logo{position:absolute;top:110px;left:50%;transform:translateX(-50%);height:190px}
.so{font-size:28px;letter-spacing:9px;color:#d9b46a;font-weight:500}
.t1{font-family:'Cormorant Garamond';font-size:130px;line-height:.95}.t2{font-family:'Cormorant Garamond';font-style:italic;font-size:150px;line-height:1;color:#d9b46a}
.txt{font-size:34px;font-weight:300;line-height:1.5}`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1080,height:1350}});
const h=`<html><head><meta charset=utf-8><style>${css}</style></head><body><div class=fr></div><div class=fr2></div><img class=logo src="file://${R}/marca/selo_branco.png">
<div style="position:absolute;top:400px;left:0;right:0"><div class=so>✦ NATAL 2026 ✦</div><div class=t1 style="margin-top:40px">${t1}</div><div class=t2>${t2}</div>
<div style="color:#d9b46a;font-size:40px;letter-spacing:26px;margin:36px 0">✦ ✦ ✦</div><div class=txt>${sub}</div></div>
<div class=so style="position:absolute;bottom:100px;left:0;right:0;font-size:24px">MH ACESSÓRIOS · PRONTA ENTREGA</div></body></html>`;
fs.writeFileSync(__dirname+'/_c.html',h);await p.goto('file://'+__dirname+'/_c.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:out,type:'jpeg',quality:90});fs.unlinkSync(__dirname+'/_c.html');await b.close();})();
