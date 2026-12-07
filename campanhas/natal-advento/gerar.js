const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const R='/home/claude/mh-automacao',F='/home/claude/work/fonts',C=R+'/campanhas';
const O=JSON.parse(fs.readFileSync(__dirname+'/ofertas.json'));
const brl=v=>v.toFixed(2).replace('.',',');
const img=(c,n)=>{if(n==2&&fs.existsSync(__dirname+'/prod_'+c+'.jpg')) return 'file://'+__dirname+'/prod_'+c+'.jpg';for(const p of [`novidades-274233/shopee/${c}_${n}.jpg`,`novidades-270323/shopee/${c}_${n}.jpg`]) if(fs.existsSync(C+'/'+p)) return 'file://'+C+'/'+p; return n==2?'file://'+C+`/novidades-274233/detalhes/${c}_trio.png`:null;};
const css=`@import url('file://${F}/cormorant-garamond/500.css');@import url('file://${F}/cormorant-garamond/500-italic.css');@import url('file://${F}/barlow-semi-condensed/300.css');@import url('file://${F}/barlow-semi-condensed/500.css');
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Barlow Semi Condensed';color:#f6efe4;
background:radial-gradient(circle at 50% 30%,#7a1f2b 0,#5a1420 45%,#3a0c14 100%)}
.snow{position:absolute;inset:0;background-image:radial-gradient(#ffffff22 1.5px,transparent 2px),radial-gradient(#d9b46a33 1px,transparent 1.5px);background-size:90px 90px,140px 140px;background-position:0 0,40px 60px}
.gold{color:#d9b46a}.cg{font-family:'Cormorant Garamond'}.num{font-variant-numeric:lining-nums;font-feature-settings:'lnum'}
.logo{position:absolute;top:40px;left:50px;height:160px}
.tag{position:absolute;top:70px;right:60px;text-align:right}
.tag .t{font-size:26px;letter-spacing:7px;font-weight:500}
.tag .d{font-family:'Cormorant Garamond';font-size:96px;line-height:1;color:#d9b46a;font-variant-numeric:lining-nums}
.ph{position:absolute;left:60px;top:230px;width:960px;height:900px;display:flex;gap:14px}
.ph .m{flex:1.35;background-size:cover;background-position:center;border:3px solid #d9b46a}
.ph .p{flex:1;background:#fff center/contain no-repeat;border:3px solid #d9b46a}
.bar{position:absolute;left:60px;right:60px;top:1180px}
.so{font-size:30px;letter-spacing:8px;font-weight:500;color:#d9b46a}
.nome{font-family:'Cormorant Garamond';font-size:62px;line-height:1.05;margin-top:16px}
.mat{font-size:26px;letter-spacing:4px;font-weight:300;margin-top:14px;text-transform:uppercase}
.preco{display:flex;align-items:flex-end;gap:30px;margin-top:40px}
.de{font-size:38px;font-weight:300;opacity:.85}.de s{text-decoration-thickness:2px}
.por{font-family:'Cormorant Garamond';font-size:170px;line-height:.85;font-variant-numeric:lining-nums;font-feature-settings:'lnum'}.por small{font-size:60px;vertical-align:80px;margin-right:8px}
.foot{position:absolute;bottom:70px;left:60px;right:60px;text-align:center;font-size:28px;letter-spacing:5px;font-weight:500;color:#d9b46a;border-top:1.5px solid #d9b46a88;padding-top:28px}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const only=process.argv[2];
for(const [dia,c,nome,de,por] of O){ if(only&&only!==c) continue;
 const html=`<html><head><meta charset=utf-8><style>${css}</style></head><body><div class=snow></div>
 <img class=logo src="file://${R}/marca/selo_branco.png">
 <div class=tag><div class=t>CALENDÁRIO DO ADVENTO MH</div><div class=d>${dia}</div></div>
 <div class=ph><div class=m style="background-image:url('${img(c,1)}')"></div><div class=p style="background-image:url('${img(c,2)}')"></div></div>
 <div class=bar><div class=so>✦ OFERTA SÓ HOJE ✦</div><div class=nome>${nome}</div><div class=mat>Folheado a ouro 18k · Cód. ${c}</div>
 <div class=preco><div class=de>de <s class=num>R$ ${brl(de)}</s><br>por</div><div class=por><small>R$</small>${brl(por)}</div></div></div>
 <div class=foot>VÁLIDO SÓ HOJE NO GRUPO VIP · CHAME NO PRIVADO</div></body></html>`;
 fs.writeFileSync(__dirname+'/_t.html',html);await p.goto('file://'+__dirname+'/_t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 await p.screenshot({path:`${__dirname}/artes/${dia.replace('/','-')}_${c}.jpg`,type:'jpeg',quality:90});}
// lançamento
const lan=`<html><head><meta charset=utf-8><style>${css}
.big{position:absolute;top:300px;left:0;right:0;text-align:center}
.grid{position:absolute;left:90px;right:90px;top:820px;display:grid;grid-template-columns:repeat(6,1fr);gap:16px}
.grid div{aspect-ratio:1;border:2px solid #d9b46a;display:flex;align-items:center;justify-content:center;font-family:'Cormorant Garamond';font-size:52px;color:#d9b46a;font-variant-numeric:lining-nums;background:#ffffff08}
.txt{position:absolute;left:90px;right:90px;top:1360px;text-align:center;font-size:38px;font-weight:300;line-height:1.5}</style></head><body><div class=snow></div>
<img class=logo src="file://${R}/marca/selo_branco.png" style="left:50%;transform:translateX(-50%);height:200px;top:50px">
<div class=big><div class=so>✦ NATAL NO GRUPO VIP ✦</div><div class=cg style="font-size:120px;line-height:1;margin-top:30px">Calendário</div><div class="cg gold" style="font-size:130px;font-style:italic;line-height:1">do Advento</div></div>
<div class=grid>${Array.from({length:18},(_,i)=>`<div>${i+7}</div>`).join('')}</div>
<div class=txt>Todo dia, de <b style="font-weight:500">hoje até 24/12</b>,<br>uma peça surpresa com <b style="font-weight:500">preço especial</b><br>válido só naquele dia 🎁</div>
<div class=foot>ABRA O CALENDÁRIO TODO DIA · SÓ NO GRUPO VIP</div></body></html>`;
fs.writeFileSync(__dirname+'/_t.html',lan);await p.goto('file://'+__dirname+'/_t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:`${__dirname}/artes/00_LANCAMENTO.jpg`,type:'jpeg',quality:90});
fs.unlinkSync(__dirname+'/_t.html');await b.close();})();
