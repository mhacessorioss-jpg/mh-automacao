const {chromium}=require('playwright');const fs=require('fs');
const R='/home/claude/mh-automacao',F='/home/claude/work/fonts';
const css=`@import url('file://${F}/cormorant-garamond/500.css');@import url('file://${F}/cormorant-garamond/500-italic.css');@import url('file://${F}/barlow-semi-condensed/300.css');@import url('file://${F}/barlow-semi-condensed/500.css');
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:'Barlow Semi Condensed';color:#f6efe4;text-align:center;
background:radial-gradient(ellipse at 50% 42%,#6a1622 0,#45101a 45%,#250609 100%)}
.fr{position:absolute;inset:36px;border:1.5px solid rgba(217,180,106,.55)}.fr2{position:absolute;inset:50px;border:1px solid rgba(217,180,106,.25)}
.logo{position:absolute;top:80px;left:50%;transform:translateX(-50%);height:190px}
.so{font-size:28px;letter-spacing:9px;color:#d9b46a;font-weight:500}
.t1{font-family:'Cormorant Garamond';font-size:150px;line-height:.95}.t2{font-family:'Cormorant Garamond';font-style:italic;font-size:170px;line-height:1;color:#d9b46a}
.star{color:#d9b46a;font-size:46px;letter-spacing:30px}
.txt{font-size:38px;font-weight:300;line-height:1.5}
.dot{position:absolute;border-radius:50%;background:#d9b46a}`;
let dots='';const rnd=(()=>{let s=7;return()=>(s=(s*9301+49297)%233280)/233280})();
for(let i=0;i<70;i++){const x=60+rnd()*960,y=60+rnd()*1230,r=1.5+rnd()*3.5;if(y>260&&y<1150&&x>140&&x<940)continue;if(y>1190&&y<1260)continue;if(y>80&&y<290&&x>400&&x<680)continue;dots+=`<div class=dot style="left:${x}px;top:${y}px;width:${r*2}px;height:${r*2}px;opacity:${.25+rnd()*.6}"></div>`}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const h=`<html><head><meta charset=utf-8><style>${css}</style></head><body>${dots}<div class=fr></div><div class=fr2></div><img class=logo src="file://${R}/marca/selo_branco.png">
<div style="position:absolute;top:330px;left:0;right:0"><div class=so>✦ 25 · 12 · 2026 ✦</div><div class=t1 style="margin-top:40px">Feliz</div><div class=t2>Natal</div>
<div class=star style="margin:36px 0 40px">✦ ✦ ✦</div>
<div class=txt>Obrigada por fazer parte da nossa história<br>e por brilhar com a gente este ano.<br>Que o seu Natal seja cheio de <b style="font-weight:500;color:#d9b46a">amor, paz e luz</b> 💛</div></div>
<div class=so style="position:absolute;bottom:105px;left:0;right:0;font-size:24px">COM CARINHO · MH ACESSÓRIOS</div></body></html>`;
fs.writeFileSync(__dirname+'/_t.html',h);await p.goto('file://'+__dirname+'/_t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:__dirname+'/artes2/25-12_FELIZ_NATAL.jpg',type:'jpeg',quality:92});fs.unlinkSync(__dirname+'/_t.html');await b.close();})();
