const {chromium}=require('playwright');const fs=require('fs');
const R='/home/claude/mh-automacao',F='/home/claude/work/fonts';
const O=JSON.parse(fs.readFileSync(__dirname+'/ofertas.json'));
const brl=v=>v.toFixed(2).replace('.',',');
const css=`@import url('file://${F}/cormorant-garamond/500.css');@import url('file://${F}/cormorant-garamond/500-italic.css');@import url('file://${F}/barlow-semi-condensed/300.css');@import url('file://${F}/barlow-semi-condensed/500.css');
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:'Barlow Semi Condensed';color:#f6efe4;background:#3a0c14}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.fade{position:absolute;left:0;right:0;bottom:0;height:560px;background:linear-gradient(to top,rgba(40,8,14,.92) 0,rgba(40,8,14,.75) 40%,rgba(40,8,14,0) 100%)}
.top{position:absolute;top:0;left:0;right:0;height:200px;background:linear-gradient(to bottom,rgba(40,8,14,.6),rgba(40,8,14,0))}
.logo{position:absolute;top:34px;left:44px;height:130px}
.dia{position:absolute;top:44px;right:48px;text-align:center;border:2px solid #d9b46a;padding:10px 22px 6px;background:rgba(58,12,20,.55)}
.dia .a{font-size:18px;letter-spacing:5px;color:#d9b46a;font-weight:500}.dia .n{font-family:'Cormorant Garamond';font-size:70px;line-height:1;font-variant-numeric:lining-nums}
.txt{position:absolute;left:56px;right:56px;bottom:60px}
.so{font-size:26px;letter-spacing:8px;color:#d9b46a;font-weight:500}
.nome{font-family:'Cormorant Garamond';font-style:italic;font-size:64px;line-height:1.02;margin-top:10px}
.row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px}
.mat{font-size:22px;letter-spacing:3px;font-weight:300;text-transform:uppercase;line-height:1.6}
.pr{text-align:right}.de{font-size:30px;font-weight:300;opacity:.85}
.por{font-family:'Cormorant Garamond';font-size:140px;line-height:.85;font-variant-numeric:lining-nums;font-feature-settings:'lnum';color:#fff}.por small{font-size:48px;vertical-align:70px;margin-right:6px;color:#d9b46a}
.mini{position:absolute;left:56px;bottom:56px;font-size:24px;letter-spacing:6px;color:#d9b46a;font-weight:500}`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1080,height:1350}});
const only=process.argv[2];fs.mkdirSync(__dirname+'/artes2',{recursive:true});
for(const [dia,c,nome,de,por] of O){ if(only&&only!==c) continue;
 const m=__dirname+`/fotos/${c}_modelo.png`, pr=__dirname+`/fotos/${c}_produto.png`; if(!fs.existsSync(m)) continue;
 const d=dia.split('/')[0];
 const h1=`<html><head><meta charset=utf-8><style>${css}</style></head><body><div class=bg style="background-image:url('file://${m}')"></div><div class=top></div><div class=fade></div>
 <img class=logo src="file://${R}/marca/selo_branco.png"><div class=dia><div class=a>ADVENTO</div><div class=n>${d}</div><div class=a>DEZ</div></div>
 <div class=txt><div class=so>✦ OFERTA SÓ HOJE ✦</div><div class=nome>${nome}</div>
 <div class=row><div class=mat>Folheado a ouro 18k<br>Cód. ${c}</div><div class=pr><div class=de>de <s>R$ ${brl(de)}</s> por</div><div class=por><small>R$</small>${brl(por)}</div></div></div></div></body></html>`;
 const h2=`<html><head><meta charset=utf-8><style>${css}</style></head><body><div class=bg style="background-image:url('file://${pr}')"></div><div class=top></div>
 <img class=logo src="file://${R}/marca/selo_branco.png"><div class=fade style="height:260px"></div><div class=mini>PRESENTE PRONTO ✦ SÓ NO GRUPO VIP ✦ CÓD. ${c}</div></body></html>`;
 for(const [h,n] of [[h1,'a'],[h2,'b']]){fs.writeFileSync(__dirname+'/_t.html',h);await p.goto('file://'+__dirname+'/_t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 await p.screenshot({path:`${__dirname}/artes2/${dia.replace('/','-')}_${c}_${n}.jpg`,type:'jpeg',quality:90});}}
if(fs.existsSync(__dirname+'/_t.html'))fs.unlinkSync(__dirname+'/_t.html');await b.close();})();
