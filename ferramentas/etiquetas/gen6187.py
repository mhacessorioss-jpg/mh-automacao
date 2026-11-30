import json,base64,html
S=json.load(open('sheet30.json'))
cat={x['codigo']:x for x in json.load(open('../catalogo.json'))}
logo=base64.b64encode(open('/home/claude/mh-automacao/marca/selo_marrom.png','rb').read()).decode()
items=[]
for c,n,q,p in S:
    for _ in range(int(q or 0)):
        m=cat.get(c,{}).get('mat','Folheado a ouro 18k').replace('Folheado a ','Folh. ')
        items.append((c,m,p))
print(len(items))
brl=lambda v:'R$ '+f'{v:.2f}'.replace('.',',')
lab=lambda c,m,p:f'<div class=l><img src="data:image/png;base64,{logo}"><div class=t><div class=c>{c}</div><div class=m>{html.escape(m)}</div></div><div class=p>{brl(p)}</div></div>'
pages=['<section>'+''.join(lab(*x) for x in items[i:i+80])+'</section>' for i in range(0,len(items),80)]
css='''@import url('file:///tmp/claude-0/-home-claude/ad64ff2d-66bb-58bf-b405-63b0c4c0c2ea/scratchpad/bf/node_modules/@fontsource/cormorant-garamond/600.css');@import url('file:///tmp/claude-0/-home-claude/ad64ff2d-66bb-58bf-b405-63b0c4c0c2ea/scratchpad/bf/node_modules/@fontsource/barlow-semi-condensed/400.css');@import url('file:///tmp/claude-0/-home-claude/ad64ff2d-66bb-58bf-b405-63b0c4c0c2ea/scratchpad/bf/node_modules/@fontsource/barlow-semi-condensed/600.css');
@page{size:215.9mm 279.4mm;margin:0}body{margin:0}
section{width:215.9mm;height:279.4mm;box-sizing:border-box;padding:12.3mm 0 0 11.5mm;display:grid;grid-template-columns:repeat(4,44.45mm);column-gap:3.33mm;grid-template-rows:repeat(20,12.65mm);grid-auto-flow:row;page-break-after:always;overflow:hidden}
.l{box-sizing:border-box;padding:1.2mm 2.6mm;display:flex;align-items:center;gap:1.4mm;color:#3e3125;font-family:'Barlow Semi Condensed',sans-serif}
body.guia .l{outline:0.15mm dashed #bbb}
.l img{width:7.5mm;height:7.5mm;object-fit:contain;filter:contrast(1.6) brightness(.85)}
.t{flex:1;line-height:1.05}.c{font-weight:600;font-size:7.6pt;letter-spacing:.3px}.m{font-size:5pt;color:#967E65}
.p{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:10pt;font-variant-numeric:lining-nums;font-feature-settings:'lnum';white-space:nowrap}'''
for g in (0,1): open(f'l{g}.html','w').write(f'<html><head><meta charset=utf-8><style>{css}</style></head><body class="{"guia" if g else ""}">{"".join(pages)}</body></html>')
