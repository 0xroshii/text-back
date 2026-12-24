"""Check the chat data, then print each line whose pinyin differs from pypinyin so a person can judge it."""
import json,re,subprocess
from collections import Counter
from pathlib import Path
from pypinyin import lazy_pinyin,Style
js="const c=require('./content.js');console.log(JSON.stringify([c.CHATS.flatMap(x=>[...x.lines.map(l=>[l.f||l.m,l]),[x.send.l,{}]]).concat(c.STUCK.map(s=>[s.l,{}])).map(([l,o])=>[c.hanzi(l),c.pinyin(l),l,o])]))"
rows=json.loads(subprocess.check_output(['node','-e',js],cwd=Path(__file__).parent.parent))[0]
clean=lambda s:re.sub(r"[^\w]",'',s).lower();bare=lambda s:re.sub('[，。！？“”,.!?]','',s)
for hz,py,l,o in rows:
    assert all(re.fullmatch(r'\S+ \S.*',w) for w in l.split('/')),l
    tiles=Counter(bare(hz))
    for a in o.get('alt',[]):assert Counter(a)==tiles,('alt uses other words',a)
    g=clean(''.join(lazy_pinyin(re.sub(r'[^\u4e00-\u9fff]','',hz),style=Style.TONE)))
    if g!=clean(py).replace('weekend',''):print(hz,py,g,sep='  ')
js="const c=require('./content.js');console.log(JSON.stringify(c.CHATS.flatMap(x=>x.lines.filter(l=>l.m)).flatMap(l=>[...c.words(l.m),...(l.no?c.words(l.no):[])]).map(w=>c.bare(w.hz)).filter(h=>!c.MEANS[h])))"
missing=json.loads(subprocess.check_output(['node','-e',js],cwd=Path(__file__).parent.parent));assert not missing,('no English for',missing)
print(len(rows),'lines checked')
