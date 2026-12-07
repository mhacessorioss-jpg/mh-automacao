const {chromium}=require('playwright');const fs=require('fs');
const R='/home/claude/mh-automacao',F='/home/claude/work/fonts';
const css=`@import url('file://${F}/cormorant-garamond/500.css');@import url('file://${F}/cormorant-garamond/500-italic.css');@import url('file://${F}/barlow-semi-condensed/300.css');@import url('file://${F}/barlow-semi-condensed/500.css');
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:'Barlow Semi Condensed';color:#f6efe4;background:#3a0c14;text-align:center}
.bg{position:absolute;inset:0;background:url('file://${__dirname}/fotos/CEB7081-1_produto.png') center/cover}
.ov{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(40,8,14,.75) 0,rgba(40,8,14,.35) 35%,rgba(40,8,14,.35) 55%,rgba(40,8,14,.92) 100%)}
.logo{position:absolute;top:40px;left:50%;transform:translateX(-50%);height:160px}
.so{font-size:28px;letter-spacing:9px;color:#d9b46a;font-weight:500}
.t1{font-family:'Cormorant Garamond';font-size:120px;line-height:1}.t2{font-family:'Cormorant Garamond';font-style:italic;font-size:132px;line-height:1;color:#d9b46a}
.bot{position:absolute;left:70px;right:70px;bottom:70px;font-size:38px;font-weight:300;line-height:1.45}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const h=`<html><head><meta charset=utf-8><style>${css}</style></head><body><div class=bg></div><div class=ov></div><img class=logo src="file://${R}/marca/selo_branco.png">
<div style="position:absolute;top:240px;left:0;right:0"><div class=so>✦ NATAL NO GRUPO VIP ✦</div><div class=t1 style="margin-top:22px">Calendário</div><div class=t2>do Advento</div></div>
<div class=bot>Todo dia, de <b style="font-weight:500">hoje até 24/12</b>, uma peça surpresa<br>com <b style="font-weight:500">preço especial válido só naquele dia</b> 🎁<div class=so style="margin-top:28px;font-size:24px">ABRA O CALENDÁRIO TODO DIA · SÓ AQUI</div></div></body></html>`;
fs.writeFileSync(__dirname+'/_t.html',h);await p.goto('file://'+__dirname+'/_t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:__dirname+'/artes2/00_LANCAMENTO.jpg',type:'jpeg',quality:90});fs.unlinkSync(__dirname+'/_t.html');await b.close();})();
