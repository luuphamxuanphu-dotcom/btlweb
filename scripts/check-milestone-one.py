"""Read-only structural verification for the M1 delivery package."""
from pathlib import Path
from collections import Counter
from xml.etree import ElementTree as ET
import json,csv,re,subprocess
from datetime import date
ROOT=Path(__file__).resolve().parents[1]
required=['README.md','docs/project-proposal.md','docs/team-assignment.md','docs/screen-list.md','design/figma-link.txt','design/wireframe-spec.md','design/component-spec.md','design/prototype-flows.md','docs/lms-task-cards.md','docs/lms-task-cards.csv','docs/ai-usage-report.md','docs/milestone-1-checklist.md','docs/milestone-1-report.md','docs/git-workflow.md','docs/source-register.md','assets/data/db.json','.gitignore','.github/pull_request_template.md']
required += ['AGENTS.md','docs/prompts-log.md','docs/milestone-1-audit.md','docs/milestone-1-closeout-plan.md','docs/milestone-1-evidence-index.md','docs/milestone-1-review-log.md','design/state-coverage.md','docs/milestone-1-package-map.md']
for name in required:assert (ROOT/name).is_file(),name
screens=json.loads((ROOT/'design/screen-manifest.json').read_text())['screens']
assert len(screens)==16
assert Counter(s['role'] for s in screens)==dict(guest=3,student=5,teacher=5,admin=3)
assert len({s['id'] for s in screens})==16
for s in screens:
 assert (ROOT/s['path']).is_file(),s['path']
 assert s['owner']!=s['reviewer']
 assert s['owner'] in ['SV1','SV2','SV3']
 files=list((ROOT/'design/wireframes').glob(s['id'].lower()+'-*.svg'))
 assert len(files)==2,(s['id'],len(files))
 for path in files:
  svg=ET.parse(path).getroot();assert svg.tag.endswith('svg')
  assert svg.find('{http://www.w3.org/2000/svg}title') is not None
  assert svg.attrib['width'] in ['1440','390']
assert len(list((ROOT/'design/wireframes').glob('*.svg')))==32
tasks=json.loads((ROOT/'docs/milestone-1-tasks.json').read_text())
assert len(tasks)==32 and len({t['id'] for t in tasks})==32
ids={t['id'] for t in tasks};graph={t['id']:[d.strip() for d in t['dependsOn'].split(';') if d.strip()] for t in tasks}
for s in screens:assert s['taskId'] in ids
by_id={t['id']:t for t in tasks}
for t in tasks:
 due=date.fromisoformat(t['due'])
 assert date(2026,12,2)<=due<=date(2026,12,6),(t['id'],due)
 for dep in graph[t['id']]:assert by_id[dep]['due']<=t['due'],(t['id'],dep)
coverage=(ROOT/'design/state-coverage.md').read_text()
for state in ['Loading','Empty','Success','Error','Disabled','Pending','Rejected','Completed','Archived']:
 assert '| '+state+' |' in coverage,state
for t in tasks:
 assert t['owner']!=t['reviewer']
 assert t['ownerName'] in ['NGUYỄN HOÀ ĐÔNG','PHAM XUAN PHU','NGUYEN ANH DUONG']
 assert all(d in ids for d in graph[t['id']])
 assert t['status']!='Hoàn thành','No remote acceptance evidence yet'
visited=set()
def visit(node,active):
 assert node not in active,'Dependency cycle: '+node
 if node in visited:return
 for dep in graph[node]:visit(dep,active|{node})
 visited.add(node)
for node in ids:visit(node,set())
with (ROOT/'docs/lms-task-cards.csv').open(encoding='utf-8-sig') as f:assert list(csv.DictReader(f))==tasks
# Check all local Markdown links in the new/updated M1 documents.
for name in required:
 path=ROOT/name
 if path.suffix!='.md':continue
 for target in re.findall(r'\]\(([^)]+)\)',path.read_text()):
  if target.startswith(('http:','https:','mailto:','#')):continue
  target=target.strip('<>').split('#')[0]
  assert (path.parent/target).exists(),(name,target)
html=(ROOT/'design/wireframes/index.html').read_text()
images=re.findall(r'<img src="([^"]+)"',html);assert len(images)==32
for src in images:assert (ROOT/'design/wireframes'/src).is_file()
report=(ROOT/'docs/milestone-1-report.md').read_text().strip().splitlines();assert len(report)==6
if (ROOT/'.git').exists():
 branch=subprocess.check_output(['git','symbolic-ref','--short','HEAD'],cwd=ROOT,text=True).strip()
 print('Local Git branch:',branch)
else:print('Local Git: not initialized in this extracted copy')
print('PASS: required documents, 16 core routes (3/5/5/3), 32 valid SVGs, 32 coherent task cards, acyclic dependencies, local links, gallery, 6-line report, dated task dependencies, 9-state spec and audit/closeout records.')
