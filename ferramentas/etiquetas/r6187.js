const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const g of [0,1]){await p.goto('file://'+__dirname+'/l'+g+'.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:__dirname+(g?'/t6187.pdf':'/e6187.pdf'),width:'215.9mm',height:'279.4mm',printBackground:true});}
await p.setViewportSize({width:816,height:1056});await p.goto('file://'+__dirname+'/l1.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:__dirname+'/p6187.png',clip:{x:0,y:0,width:816,height:300}});await b.close()})();
