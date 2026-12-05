"""Editable SVG starters, intentionally low fidelity. No external dependencies."""
from pathlib import Path
from html import escape
import json,textwrap
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'design/wireframes'
SCREENS=json.loads((ROOT/'design/screen-manifest.json').read_text())['screens']
def rect(x,y,w,h,fill='#ffffff',stroke='#c4c8cf',r=10):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}"/>'
def text(x,y,value,size=16,weight=400,color='#31363f'):return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{color}" font-family="Arial, sans-serif">{escape(value)}</text>'
def label(x,y,value,width=60,size=16):
 return ''.join(text(x,y+i*(size+8),line,size) for i,line in enumerate(textwrap.wrap(value,width=width)))
def box(x,y,w,h,title,items=(),muted=False):
 result=rect(x,y,w,h,'#f0f1f3' if muted else '#fff')+label(x+18,y+30,title,max(15,int((w-36)/9)),17)
 for i,item in enumerate(items):result+=label(x+18,y+67+i*34,item,max(15,int((w-36)/8)),14)
 return result
NAV={'guest':['Home','Preview','Register'],'student':['Dashboard','Flashcards','Listening','Quiz','Assignments'],'teacher':['Dashboard','Vocabulary','Content','Assignments','Grading'],'admin':['Dashboard','Users','Configuration']}
def desktop(s):
 parts=[rect(0,0,1440,1024,'#f5f5f6','#f5f5f6',0)]
 if s['role']!='guest':
  parts+=[rect(0,0,248,1024,'#fff','#c4c8cf',0),text(28,48,'LinguaFlow',25,700),text(28,105,s['role'].upper(),13,700)]
  for i,n in enumerate(NAV[s['role']]):parts.append(box(20,132+i*67,208,50,n,muted=i==0))
  parts.append(label(26,940,'CSE122 / AI Ganh Cong Lung',24,13))
  x=288;w=1112
 else:x=60;w=1320
 parts.append(rect(248 if s['role']!='guest' else 0,0,1192 if s['role']!='guest' else 1440,84,'#fff','#c4c8cf',0))
 parts.append(text(x,48,'LinguaFlow' if s['role']=='guest' else s['role'].title()+' workspace',20,700))
 parts.append(text(1030,48,'Account / Theme / Logout' if s['role']!='guest' else 'Explore / Preview / Register',15))
 parts.append(text(x,132,s['id']+' / '+s['title'],28,700))
 parts.append(label(x,166,s['layout'],100,15))
 blocks=s['blocks'];sid=s['id']
 if sid=='G01':
  parts.append(box(x,210,760,300,'Hero: English learning for university',['Short introduction and value','Primary: Start learning','Secondary: Try a sample lesson']))
  parts.append(box(x+790,210,w-790,300,'Learning illustration',['Sample flashcard / word / IPA','Placeholder only, no external photo']))
  for i,l in enumerate(['A2','B1','B2','C1']):parts.append(box(x+i*(w/4+2),540,w/4-18,140,l+' learning path',['Level description','Open preview']))
  parts.append(box(x,710,w,200,'Learn through practice',['Flashcard / Listening / Quiz','Footer: Team / Course / Demo note']))
 elif sid in ['G02','G03']:
  parts.append(box(x,210,w*.48,560,'Flashcard preview' if sid=='G02' else 'Welcome / benefits',blocks[1:3]))
  parts.append(box(x+w*.51,210,w*.49,560,'Quick quiz / answer feedback' if sid=='G02' else 'Registration form', ['Name / Email / Role / Level','Inline validation / Submit'] if sid=='G03' else ['Four choices / Check','Per-option explanation / Register']))
  parts.append(box(x,800,w,120,'Navigation / next action',[blocks[-1]]))
 elif sid.endswith('01'):
  for i,m in enumerate(['Metric 1','Metric 2','Metric 3','Metric 4']):parts.append(box(x+i*w/4,210,w/4-16,110,m,['Value / Unit / Context']))
  parts.append(box(x,350,w*.64,270,'Main chart / class overview',blocks[1:3]))
  parts.append(box(x,650,w*.64,275,'Detailed table / recent results',blocks[2:4]))
  parts.append(box(x+w*.67,350,w*.33,575,'Secondary rail',blocks[3:]))
 elif sid=='S02':
  parts.append(box(x,205,w,78,'Filters',['Word / Set / Due or review queue']))
  parts.append(box(x,310,w*.65,405,'Flashcard: front / back',['WORD / IPA / Part of speech','FLIP: Meaning / Example EN and VI','Pronunciation button / Keyboard support']))
  parts.append(box(x,745,w*.65,170,'Review actions',['Again / Hard / Good / Easy','Previous / Next / Next review date']))
  parts.append(box(x+w*.68,310,w*.32,605,'Optional context / audio',['US or UK / fallback audio','AI-1 review / notes / related words','Personal vocabulary']))
 elif sid in ['S03','S05','T05']:
  parts.append(box(x,205,w,80,'Search / filters',[blocks[0]]))
  parts.append(box(x,310,w*.36,610,'Lesson / assignment / submission list',blocks[1:3]))
  parts.append(box(x+w*.39,310,w*.61,240,'Player / reader / assignment details',blocks[2:4]))
  parts.append(box(x+w*.39,575,w*.61,345,'Exercise / editor / official feedback',blocks[3:]))
 elif sid=='S04':
  parts.append(box(x,205,w,80,'Search / Level / Quiz catalogue'))
  parts.append(box(x,310,w,150,'Quiz cards / selection',['Title / Skill / Level / Start']))
  parts.append(box(x,485,w,435,'Question workspace',['Passage or linked listening','Question / four options / detailed explanations','Answer count / Submit / Results / Retry']))
 else:
  parts.append(box(x,205,w,80,'Tabs / search / filters / create action',[blocks[0]]))
  parts.append(box(x,310,w,350,'Data table or assignment cards',blocks[1:4]))
  parts.append(box(x,690,w*.64,230,'Editor / detail',['Form fields / required indicators','Validation / Cancel / Save']))
  parts.append(box(x+w*.67,690,w*.33,230,'Preview / state / confirmation',[blocks[-1]]))
 parts.append(text(x,975,'LOW-FI STARTER / '+s['taskId']+' / Owner '+s['owner']+' / Review '+s['reviewer'],13))
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="1024" viewBox="0 0 1440 1024" role="img" aria-label="'+escape(s['title'])+' desktop wireframe"><title>'+escape(s['id']+' '+s['title'])+'</title>'+''.join(parts)+'</svg>'
def mobile(s):
 parts=[rect(0,0,390,1600,'#f5f5f6','#f5f5f6',0),rect(0,0,390,76,'#fff','#c4c8cf',0),text(20,45,'LinguaFlow',21,700),text(272,45,'Menu / Me',14)]
 parts.append(label(20,116,s['id']+' / '+s['title'],27,23))
 parts.append(label(20,180,'Mobile: primary task first',38,14))
 y=220
 for i,block in enumerate(s['blocks']):
  title,_,detail=block.partition(':')
  height=210 if i==2 and s['id'] in ['S02','S03','S04','S05'] else 180
  parts.append(box(20,y,350,height,title.strip(),[detail.strip()] if detail else ['Component instances / real content','Default + appropriate UI states']))
  y+=height+22
 parts.append(box(20,y,350,110,'Navigation / feedback',['Back / Retry / Confirm or Cancel']))
 parts.append(text(20,1550,'Viewport: 390 x 844 / vertical scrolling',13))
 parts.append(text(20,1576,s['taskId']+' / '+s['owner']+' / LOW-FI STARTER',12))
 return '<svg xmlns="http://www.w3.org/2000/svg" width="390" height="1600" viewBox="0 0 390 1600" role="img" aria-label="'+escape(s['title'])+' mobile wireframe"><title>'+escape(s['id']+' '+s['title'])+'</title>'+''.join(parts)+'</svg>'
for s in SCREENS:
 slug=s['id'].lower()+'-'+s['title'].lower().replace(' ','-')
 (OUT/f'{slug}-desktop.svg').write_text(desktop(s));(OUT/f'{slug}-mobile.svg').write_text(mobile(s))
html='''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LinguaFlow — Mốc 1 wireframes</title><style>body{font:16px/1.6 system-ui,sans-serif;background:#f6f7fb;color:#20233d;margin:0}main{max-width:1280px;margin:auto;padding:32px 20px}h1{font-size:28px}p{max-width:900px}a{color:#4d3dc6}nav{display:flex;gap:12px;flex-wrap:wrap;margin:24px 0}nav a{padding:6px 12px;background:white;border-radius:8px}details{background:white;border:1px solid #dde0e8;border-radius:12px;padding:18px;margin:18px 0}summary{font-weight:600;cursor:pointer}.pair{display:grid;grid-template-columns:3fr 1fr;gap:20px;margin-top:18px;align-items:start}.pair img{width:100%;height:auto;display:block;border:1px solid #d0d2d8}figure{margin:0}figcaption{margin:8px 0;font-size:14px}.note{padding:16px;background:#eeeafa;border-radius:10px}a:focus-visible,summary:focus-visible{outline:3px solid #8c7ae8;outline-offset:3px}@media(max-width:700px){.pair{grid-template-columns:1fr}.pair figure:last-child{max-width:390px}main{padding:20px}}</style></head><body><main><h1>LinguaFlow · Bộ khung wireframe Mốc 1</h1><p>CSE122-67TTNT02 · Nhóm AI Gánh Còng Lưng. 16 màn hình × Desktop/Mobile = 32 SVG có thể nhập vào Figma. Đây là low-fidelity starter, chưa phải mockup/prototype online đã duyệt.</p><p class="note">Desktop 1440×1024; Mobile artboard 390×1600 để thể hiện cuộn dọc, viewport khi dựng prototype là 390×844. Nhóm cần dựng lại Auto Layout/components, bổ sung trạng thái, review và nối tương tác.</p><nav>'''
for s in SCREENS:html+=f'<a href="#{s["id"]}">{s["id"]}</a>'
html+='</nav>'
for s in SCREENS:
 slug=s['id'].lower()+'-'+s['title'].lower().replace(' ','-');html+=f'<details id="{s["id"]}" {"open" if s["id"]=="G01" else ""}><summary>{s["id"]} · {escape(s["title"])} · {s["owner"]}</summary><p>{escape(s["goal"])} · {s["taskId"]} · Review {s["reviewer"]}</p><div class="pair"><figure><a href="{slug}-desktop.svg"><img src="{slug}-desktop.svg" alt="{s["id"]} Desktop wireframe" loading="lazy"></a><figcaption>Desktop · <a href="{slug}-desktop.svg" download>Tải SVG</a></figcaption></figure><figure><a href="{slug}-mobile.svg"><img src="{slug}-mobile.svg" alt="{s["id"]} Mobile wireframe" loading="lazy"></a><figcaption>Mobile · <a href="{slug}-mobile.svg" download>Tải SVG</a></figcaption></figure></div></details>'
html+='</main></body></html>'
(OUT/'index.html').write_text(html)
print('Generated 32 SVG starters and local gallery')
