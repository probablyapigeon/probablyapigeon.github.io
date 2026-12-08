"""Check static HTML local links, fragments and image alternatives."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote,urlsplit
import json,sys
ROOT=Path(__file__).resolve().parent
class Page(HTMLParser):
 def __init__(self):super().__init__();self.ids=set();self.refs=[];self.errors=[];self.title=False;self.h1=0
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:
   if a['id'] in self.ids:self.errors.append('duplicate id '+a['id'])
   self.ids.add(a['id'])
  if tag=='title':self.title=True
  if tag=='h1':self.h1+=1
  if tag=='img' and 'alt' not in a:self.errors.append('image missing alt')
  for name in ('href','src'):
   if a.get(name):self.refs.append(a[name])
pages={p:Page() for p in ROOT.rglob('*.html') if '.git' not in p.parts}
for p,parser in pages.items():parser.feed(p.read_text(encoding='utf8'))
errors=[];external=set();checked=0
for p,parser in pages.items():
 errors += [f'{p.relative_to(ROOT)}: {x}' for x in parser.errors]
 if not parser.title:errors.append(f'{p.relative_to(ROOT)}: missing title')
 if parser.h1!=1:errors.append(f'{p.relative_to(ROOT)}: {parser.h1} h1 elements')
 for ref in parser.refs:
  u=urlsplit(ref)
  if u.scheme or u.netloc:
   if u.scheme in ('http','https'):external.add(ref)
   continue
  if u.path.startswith('/'):target=ROOT/u.path.lstrip('/')
  else:target=(p.parent/unquote(u.path)).resolve() if u.path else p
  if target.is_dir():target=target/'index.html'
  if not target.exists():errors.append(f'{p.relative_to(ROOT)}: missing {ref}');continue
  checked+=1
  if u.fragment and target.suffix.lower()=='.html' and target in pages and unquote(u.fragment) not in pages[target].ids:
   errors.append(f'{p.relative_to(ROOT)}: missing fragment {ref}')
result={'html_pages':len(pages),'local_references_checked':checked,'external_urls':len(external),'errors':errors}
print(json.dumps(result,indent=2));sys.exit(bool(errors))
