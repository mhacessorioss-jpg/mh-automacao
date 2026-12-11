// node real.js CODIGO "Nome" preco "material" foto_real → artes2/dica/CODIGO.jpg (foto REAL da peça, sem IA)
const {chromium}=require('playwright');const fs=require('fs');
const R='/home/claude/mh-automacao',F='/home/claude/work/fonts';
const [c,nome,preco,mat,foto]=process.argv.slice(2);const bg=__dirname+'/fotos/dica/_fundo.png';
const prata=/prata/i.test(mat);const ac=prata?'#d9d9de':'#d9b46a';
const css=`@import url('file://${F}/cormorant-garamond/500.css');@import url('file://${F}/cormorant-garamond/500-italic.css');@import url('file://${F}/barlow-semi-condensed/300.css');@import url('file://${F}/barlow-semi-condensed/500.css');
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:'Barlow Semi Condensed';color:#f6efe4;background:#3a0c14}
.bg{position:absolute;inset:-60px;background:url('file://${bg}') center/cover;filter:blur(7px) brightness(.72)}
.card{position:absolute;left:150px;right:150px;top:200px;height:780px;background:#fff;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.45);overflow:hidden;display:flex;align-items:center;justify-content:center;outline:2px solid ${ac};outline-offset:14px}
.card img{max-width:92%;max-height:92%;object-fit:contain}
.logo{position:absolute;top:34px;left:44px;height:130px}
.tag{position:absolute;top:58px;right:48px;border:2px solid ${ac};padding:12px 22px;background:rgba(58,12,20,.6);font-size:22px;letter-spacing:6px;color:${ac};font-weight:500;text-align:center;line-height:1.3}
.txt{position:absolute;left:56px;right:56px;bottom:50px}
.so{font-size:26px;letter-spacing:8px;color:${ac};font-weight:500}
.nome{font-family:'Cormorant Garamond';font-style:italic;font-size:60px;line-height:1.02;margin-top:8px}
.row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:16px}
.mat{font-size:22px;letter-spacing:3px;font-weight:300;text-transform:uppercase;line-height:1.6}
.por{font-family:'Cormorant Garamond';font-size:110px;line-height:.85;font-feature-settings:'lnum';color:#fff}.por small{font-size:42px;vertical-align:54px;margin-right:6px;color:${ac}}`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1080,height:1350}});
const h=`<html><head><meta charset=utf-8><style>${css}</style></head><body><div class=bg></div>
<div class=card><img src="file://${R}/${foto}"></div>
<img class=logo src="file://${R}/marca/selo_branco.png"><div class=tag>DICA DE<br>PRESENTE</div>
<div class=txt><div class=so>✦ PRONTA ENTREGA · FOTO REAL ✦</div><div class=nome>${nome}</div>
<div class=row><div class=mat>${mat}<br>Cód. ${c}</div><div class=por><small>R$</small>${preco}</div></div></div></body></html>`;
fs.writeFileSync(__dirname+'/_r.html',h);await p.goto('file://'+__dirname+'/_r.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:`${__dirname}/artes2/dica/${c}.jpg`,type:'jpeg',quality:90});fs.unlinkSync(__dirname+'/_r.html');await b.close();})();
