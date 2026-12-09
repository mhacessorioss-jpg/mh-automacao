// node dica.js CODIGO "Nome" preco  → artes2/dica/CODIGO.jpg
const {chromium}=require('playwright');const fs=require('fs');
const R='/home/claude/mh-automacao',F='/home/claude/work/fonts';
const [c,nome,preco,mat]=process.argv.slice(2);const foto=__dirname+`/fotos/dica/${c}.png`;
const css=`@import url('file://${F}/cormorant-garamond/500.css');@import url('file://${F}/cormorant-garamond/500-italic.css');@import url('file://${F}/barlow-semi-condensed/300.css');@import url('file://${F}/barlow-semi-condensed/500.css');
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:'Barlow Semi Condensed';color:#f6efe4;background:#3a0c14}
.bg{position:absolute;inset:0;background:url('file://${foto}') center/cover}
.fade{position:absolute;left:0;right:0;bottom:0;height:520px;background:linear-gradient(to top,rgba(40,8,14,.94) 0,rgba(40,8,14,.75) 45%,rgba(40,8,14,0) 100%)}
.top{position:absolute;top:0;left:0;right:0;height:220px;background:linear-gradient(to bottom,rgba(40,8,14,.65),rgba(40,8,14,0))}
.logo{position:absolute;top:34px;left:44px;height:130px}
.tag{position:absolute;top:58px;right:48px;border:2px solid #d9b46a;padding:12px 22px;background:rgba(58,12,20,.6);font-size:22px;letter-spacing:6px;color:#d9b46a;font-weight:500;text-align:center;line-height:1.3}
.txt{position:absolute;left:56px;right:56px;bottom:60px}
.so{font-size:26px;letter-spacing:8px;color:#d9b46a;font-weight:500}
.nome{font-family:'Cormorant Garamond';font-style:italic;font-size:64px;line-height:1.02;margin-top:10px}
.row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px}
.mat{font-size:22px;letter-spacing:3px;font-weight:300;text-transform:uppercase;line-height:1.6}
.por{font-family:'Cormorant Garamond';font-size:120px;line-height:.85;font-feature-settings:'lnum';color:#fff}.por small{font-size:44px;vertical-align:58px;margin-right:6px;color:#d9b46a}`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1080,height:1350}});fs.mkdirSync(__dirname+'/artes2/dica',{recursive:true});
const h=`<html><head><meta charset=utf-8><style>${css}</style></head><body><div class=bg></div><div class=top></div><div class=fade></div>
<img class=logo src="file://${R}/marca/selo_branco.png"><div class=tag>DICA DE<br>PRESENTE</div>
<div class=txt><div class=so>✦ PRONTA ENTREGA ✦</div><div class=nome>${nome}</div>
<div class=row><div class=mat>${mat||'Folheado a ouro 18k'}<br>Cód. ${c}</div><div class=por><small>R$</small>${preco}</div></div></div></body></html>`;
fs.writeFileSync(__dirname+'/_d.html',h);await p.goto('file://'+__dirname+'/_d.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:`${__dirname}/artes2/dica/${c}.jpg`,type:'jpeg',quality:90});fs.unlinkSync(__dirname+'/_d.html');await b.close();})();
