"""Generate original, local UI illustrations (not real project screenshots)."""
from pathlib import Path

out = Path(__file__).resolve().parents[1] / 'public' / 'images'
out.mkdir(parents=True, exist_ok=True)

def svg(name, content, background, accent):
    template = f'''<svg xmlns="http://www.w3.org/2000/svg" width="900" height="760" viewBox="0 0 900 760"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="{background}"/><stop offset="1" stop-color="#16141e"/></linearGradient><radialGradient id="glow"><stop stop-color="{accent}" stop-opacity=".3"/><stop offset="1" stop-color="{accent}" stop-opacity="0"/></radialGradient><linearGradient id="silver" x2="1" y2="1"><stop stop-color="#eee3ff"/><stop offset=".5" stop-color="{accent}"/><stop offset="1" stop-color="#514268"/></linearGradient></defs><rect width="900" height="760" fill="url(#bg)"/><circle cx="650" cy="300" r="470" fill="url(#glow)"/>{content}<text x="38" y="730" font-family="Arial,sans-serif" font-size="10" letter-spacing="3" fill="#ffffff66">CONCEPT UI / PLACEHOLDER</text></svg>'''
    (out / f'{name}.svg').write_text(template, encoding='utf-8')

def text(x,y,txt,size=16,color='#e5dfed',weight=400):
    return f'<text x="{x}" y="{y}" fill="{color}" font-family="Arial,sans-serif" font-size="{size}" font-weight="{weight}">{txt}</text>'

def rect(x,y,w,h,fill,rx=14,stroke='none'):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}"/>'

# Commerce: editorial product concept with a dimensional sculptural object.
commerce = text(55,65,'FORM / OBJECTS',18,weight=600)+text(660,65,'COLLECTION 001',11)
commerce += text(60,170,'Everyday,',68,weight=600)+text(60,243,'extraordinary.',68,weight=600)
commerce += '<ellipse cx="500" cy="590" rx="230" ry="40" fill="#000" opacity=".25"/><g transform="translate(490 440) rotate(-25)"><rect x="-120" y="-155" width="240" height="290" rx="72" fill="url(#silver)"/><rect x="-80" y="-115" width="160" height="210" rx="45" fill="#322a3d"/><rect x="-60" y="-95" width="120" height="170" rx="33" fill="url(#silver)"/></g>'
commerce += text(60,650,'Objects with a different perspective.',15)+rect(650,610,190,48,'#d3c4e5',24)+text(684,640,'EXPLORE  ↗',12,'#25202d')
svg('commerce',commerce,'#453951','#c4a3e9')

detail = text(65,95,'LESS, BUT BETTER.',20,weight=600)+text(65,145,'Designed for the everyday.',16)
detail += '<g transform="translate(475 405) rotate(18)"><ellipse rx="200" ry="165" fill="url(#silver)"/><ellipse rx="115" ry="95" fill="#3d3248"/><ellipse cy="10" rx="85" ry="70" fill="#211b29"/></g>'
detail += text(65,660,'FORM 01',14)+text(650,660,'THE COLLECTION',12)
svg('commerce-detail',detail,'#6e5b7b','#dbc7ec')

def dashboard(title,accent):
    s=rect(45,65,810,620,'#14141e',20,'#ffffff25')+text(75,110,title,20,weight=600)+text(75,150,'Overview / Workspace',11,'#8c889a')
    for i,(label,value) in enumerate([('ACTIVITY','2,840'),('THIS WEEK','+24.8%'),('WORKSPACES','12')]):
        x=75+i*255
        s+=rect(x,185,235,115,'#ffffff06')+text(x+20,220,label,10,'#a5a0b2')+text(x+20,270,value,32,accent)
    s+=rect(75,325,750,300,'#ffffff04')+text(100,365,'Workspace activity',14)
    for i,h in enumerate([70,110,90,145,120,165,145,185,175,205,195,225]):
        s+=rect(108+i*58,595-h,30,h,accent,6)
    return s
svg('commerce-stats',dashboard('FORM / ANALYTICS','#bca2dc'),'#282335','#bca2dc')

rag = text(55,65,'CONTEXT',18,weight=600)+text(680,65,'KNOWLEDGE, CONNECTED.',10)
rag += text(80,170,'Your knowledge.',62,weight=600)+text(80,240,'A conversation away.',62,weight=600)
rag += rect(80,285,740,350,'#121f22',24,'#ffffff25')+text(110,330,'ASK YOUR WORKSPACE',11,'#9cb6b6')
rag += rect(235,365,550,55,'#c8e3c810',15)+text(260,399,'How can I connect the dots?',18)
rag += '<circle cx="126" cy="465" r="17" fill="#aecbb9"/>'+text(160,471,'Start with the right context.',18)
for i,w in enumerate([540,480,560]): rag+=rect(160,492+i*22,w,6,'#ffffff20',3)
rag += rect(110,565,680,44,'#ffffff08',10)+text(130,593,'Ask a question about your documents...',13,'#91a8a5')
svg('rag',rag,'#28453f','#a6d8b7')
ragdetail=text(65,100,'FROM DATA TO CONTEXT.',24,weight=600)
for x,y,label in [(150,260,'Documents'),(620,260,'Search'),(390,530,'Answer')]:
    ragdetail+=f'<path d="M {x+65} {y} L 455 355" stroke="#b3d8c2" stroke-opacity=".5" stroke-width="2"/>'
    ragdetail+=rect(x,y-45,160,90,'#172e2a',20,'#96bea0')+text(x+20,y+5,label,17)
ragdetail+='<circle cx="455" cy="355" r="65" fill="url(#silver)"/>'+text(427,364,'RAG',25,'#193327',600)
svg('rag-detail',ragdetail,'#35534a','#b9dfbb')
svg('rag-stats',dashboard('CONTEXT / WORKSPACE','#aed3bb'),'#1b332d','#aed3bb')

dev=text(55,65,'DEVELOP / CREATE',16,weight=600)+text(670,65,'YOUR NEXT IDEA',11)
dev+=text(65,190,'Small steps.',72,weight=600)+text(65,270,'Big possibilities.',72,weight=600)
dev+=rect(65,330,770,310,'#161d36',18,'#9eaed940')
for i,line in enumerate(['01  const idea = await discover();','02','03  function buildSomething() {','04    return curiosity + code;','05  }','06','07  // Make it yours.']):
    dev+=text(95,375+i*33,line,18,'#b4c7ed' if i%2 else '#d1c5ef')
svg('dev',dev,'#313f64','#99b6f1')
devdetail=text(65,100,'BUILD. LEARN. REPEAT.',25,weight=600)
for i in range(4):
    x=150+(i%2)*270;y=200+(i//2)*220
    devdetail+=rect(x,y,220,170,'#ffffff08',25,'#a7b5dc55')+text(x+45,y+105,['&lt;/&gt;','{ }','[ ]','↗'][i],64,'#c1cef3',600)
svg('dev-detail',devdetail,'#3e4d72','#c4ccf3')
svg('dev-stats',dashboard('DEVELOP / INSIGHTS','#aabcec'),'#283252','#b6c8fc')

shapes={
    'moon':'<path d="M160 35a75 75 0 1 0 80 110 62 62 0 0 1-80-110Z" fill="url(#s)"/>',
    'knot':'<g transform="translate(150 150) rotate(30)"><rect x="-70" y="-85" width="140" height="170" rx="55" fill="url(#s)"/><rect x="-35" y="-50" width="70" height="100" rx="25" fill="#17121e"/></g>',
    'lego':'<g transform="translate(150 150) rotate(-20)"><rect x="-70" y="-45" width="140" height="115" rx="20" fill="url(#s)"/><ellipse cx="-35" cy="-45" rx="23" ry="15" fill="#e8d8fa"/><ellipse cx="35" cy="-45" rx="23" ry="15" fill="#c2b0da"/></g>',
    'orbit':'<g fill="none" stroke="url(#s)" stroke-width="18"><ellipse cx="150" cy="150" rx="92" ry="36" transform="rotate(-40 150 150)"/><ellipse cx="150" cy="150" rx="92" ry="36" transform="rotate(40 150 150)"/></g><circle cx="150" cy="150" r="35" fill="url(#s)"/>',
}
for name,shape in shapes.items():
    (out/f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="s" x2="1" y2="1"><stop stop-color="#f1e9fa"/><stop offset=".4" stop-color="#ac96c6"/><stop offset="1" stop-color="#453455"/></linearGradient></defs>{shape}</svg>',encoding='utf-8')
(out.parent/'favicon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0c0c0c"/><text x="8" y="42" font-family="Arial" font-size="26" font-weight="bold" fill="#d7e2ea">nxt</text></svg>',encoding='utf-8')
print('Generated 13 original SVG illustrations and favicon.')
