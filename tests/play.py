"""Play the built page. Usage: play.py <shots folder> chats|edge"""
import sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parent.parent;shots,part=Path(sys.argv[1]),sys.argv[2];errors=[];U='http://localhost/'
SPY="window.said=[];speechSynthesis.speak=u=>said.push(u.text);speechSynthesis.cancel=()=>{};"
def ctx(b,init='',size=(375,667),when='2026-12-24T09:00:00',**k):
    c=b.new_context(viewport=dict(width=size[0],height=size[1]),**k);c.add_init_script(SPY+init);c.clock.install(time=when);c.route(U+'**',lambda x:x.fulfill(path=r/'index.html',content_type='text/html') if x.request.url==U else x.fulfill(status=204))
    g=c.new_page();g.set_default_timeout(6000);g.on('pageerror',lambda e:errors.append(str(e)));g.on('console',lambda m:errors.append(m.text) if m.type=='error' else None);g.goto(U);return c,g
def fit(g,what):
    assert g.evaluate("document.documentElement.scrollWidth-innerWidth")<=0,(what,'too wide')
    assert g.evaluate("[...document.querySelectorAll('button,a')].every(b=>{const r=b.getBoundingClientRect();return r.height>=43.5&&r.left>=-1&&r.right<=innerWidth+1&&b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1})"),(what,'button')
def tap(g,hz):g.evaluate("h=>[...document.querySelectorAll('#tray button')].find(b=>b.querySelector('small').textContent===h).click()",hz)
def data(g):return g.evaluate("CHATS.map(c=>({id:c.id,title:c.title,send:hanzi(c.send.l),m:c.lines.filter(l=>l.m).map(l=>({w:words(l.m).map(x=>bare(x.hz)),no:l.no&&words(l.no)[0].hz,alt:l.alt||[]}))}))")
def build(g,ws,how='right'):
    if how=='wrong' and ws['no']:
        tap(g,ws['no']);g.click('#send');assert g.locator('.bad').count()
    for w in ws['w'][:-1]:tap(g,w)
    if how=='wrong':g.click('#send');g.get_by_text('something is missing').wait_for()
    tap(g,ws['w'][-1]);g.click('#send');g.locator('#next').wait_for()
    assert g.evaluate("bare(said[said.length-1])")==''.join(ws['w']);g.click('#next')
def store(g):return json.loads(g.evaluate("localStorage.getItem('text-back.v1')"))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--mute-audio'])
    if part=='chats':
        c,g=ctx(b,permissions=['clipboard-read','clipboard-write']);D=data(g);fit(g,'home');g.screenshot(path=shots/'home.png');assert g.locator('.main').inner_text()=='Start: Say hello'
        for k,d in enumerate(D):
            g.click(f'.main');
            for j,m in enumerate(d['m']):
                fit(g,(d['id'],j));bad=k==1 and j in(0,2)
                if k==1 and j==2:g.screenshot(path=shots/'long.png')
                if k==1 and j==0:tap(g,'我');tap(g,'是');g.click('#send');g.get_by_text('The start is right').wait_for();assert g.locator('#line button').count()==1;g.screenshot(path=shots/'wrong.png');tap(g,'是');g.click('#send');g.click('#show');assert g.locator('#say p .en').inner_text()=='I’m studying Chinese.' and g.locator('#tray i').count()==5;fit(g,'shown');g.screenshot(path=shots/'shown.png');assert g.locator('#line button').count()==0
                build(g,m,'wrong' if bad and j else 'right')
            g.get_by_text(f"{len(d['m'])-(2 if k==1 else 0)} of {len(d['m'])} right").wait_for();g.screenshot(path=shots/'end.png') if k==0 else None
            g.click('#end');fit(g,'real');g.screenshot(path=shots/'real.png') if k==0 else None
            g.locator('[data-copy]').click();g.get_by_text('Copied.').wait_for();assert g.evaluate('navigator.clipboard.readText()')==d['send'];g.click('#sent')
        s=store(g);assert len(s['sent'])==len(D)==24;g.get_by_text('Nothing to repeat').wait_for();g.screenshot(path=shots/'done.png',full_page=True)
        g.locator('[data-go=phrases]').click();fit(g,'phrases');g.screenshot(path=shots/'phrases.png',full_page=True);n=len(g.evaluate('said'));g.locator('[data-hear]').first.click();assert len(g.evaluate('said'))==n+1
        c.clock.set_system_time('2026-12-25T09:00:00');g.reload();assert g.locator('.main').inner_text()=='Practise 2 replies again';g.click('.main')
        for j in(0,2):build(g,D[1]['m'][j])
        g.click('#end');g.get_by_text('Nothing to repeat').wait_for();c.clock.set_system_time('2026-12-28T09:00:00');g.reload();assert 'Practise' in g.locator('.main').inner_text()
        g.click('.main');assert g.locator('#count').inner_text()=='Reply 1 of 8'
        # every other accepted word order works
        c,g=ctx(b);n=0
        for d in D:
            if not any(m['alt'] for m in d['m']):continue
            g.locator(f"[data-go={d['id']}]").last.click()
            for m in d['m']:
                for a in m['alt'][:1]:
                    rest,ws=a,list(m['w'])
                    while rest:
                        w=next(x for x in sorted(ws,key=len,reverse=True) if rest.startswith(x));ws.remove(w);tap(g,w);rest=rest[len(w):]
                    assert not ws;g.click('#send');g.locator('#next').wait_for();g.click('#next');n+=1;break
                else:build(g,m)
            g.click('#leave')
        print(n,'other word orders accepted')
    if part=='edge':
        for size in((320,568),(1280,800),(667,375)):
            c,g=ctx(b,size=size);D=data(g);fit(g,size);g.locator('[data-go=learning]').click()
            for m in D[1]['m'][:2]:build(g,m)
            assert not g.locator('.tiles i').count();fit(g,size);tap(g,'吗');g.click('#send');tap(g,'你');g.click('#send');g.click('#show');assert g.locator('#tray i').count()==9;fit(g,size);assert g.evaluate("document.querySelector('#say').scrollHeight-document.querySelector('#say').clientHeight")<(1 if size[0]==1280 else 400);g.screenshot(path=shots/f'long-{size[0]}.png');build(g,D[1]['m'][2]);g.click('#leave');g.locator('[data-go=phrases]').click();fit(g,size)
        c,g=ctx(b,"Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}});Object.defineProperty(navigator,'clipboard',{value:undefined});");g.get_by_text('not saving').wait_for();D=data(g);g.click('.main');[build(g,m) for m in D[0]['m']];g.click('#end');g.locator('[data-copy]').first.click();g.get_by_text('Copying was blocked').wait_for();assert g.locator('textarea').input_value()==D[0]['send'];g.click('#sent');g.get_by_text('Sent for real').wait_for()
        for bad in('5','null','{x','{"due":[1],"done":"x","sent":{"hello":"<img>"}}','{"due":{"我也很好，谢谢！":{"at":1,"step":99}}}'):
            c,g=ctx(b,f"localStorage.setItem('text-back.v1',{json.dumps(bad)})");g.locator('.main').click();g.locator('#send').wait_for()
        w=p.webkit.launch();c=w.new_context(**{k:v for k,v in p.devices['iPhone 13'].items() if k!='default_browser_type'});c.add_init_script("window.said=[];if(window.speechSynthesis)speechSynthesis.speak=u=>said.push(u.text)")
        c.route(U+'**',lambda x:x.fulfill(path=r/'index.html',content_type='text/html') if x.request.url==U else x.fulfill(status=204));g=c.new_page();g.set_default_timeout(6000);g.on('pageerror',lambda e:errors.append('webkit '+str(e)));g.goto(U);D=data(g);fit(g,'iphone');g.locator('.main').click();build(g,D[0]['m'][0]);tap(g,'是');g.click('#send');tap(g,'是');g.click('#send');g.click('#show');fit(g,'iphone shown');g.screenshot(path=shots/'iphone-shown.png');[build(g,m) for m in D[0]['m'][1:]];g.click('#end');fit(g,'iphone real');g.screenshot(path=shots/'iphone.png')
    if part=='audio':
        # Neural clips play first: friend = f-*.mp3, you = m-*.mp3, Slow = *-slow.mp3. No device speech is used.
        def serve(x,dead=False):
            u=x.request.url[len(U):]
            if u=='':return x.fulfill(path=r/'index.html',content_type='text/html')
            if u.startswith('audio/') and (r/u).exists() and not (dead and u.endswith('.mp3')):return x.fulfill(path=r/u,content_type='audio/mpeg' if u.endswith('.mp3') else 'application/json')
            x.fulfill(status=404,body='')
        def actx(dead=False):
            c=b.new_context(viewport=dict(width=375,height=667));c.add_init_script(SPY+"window.played=[];HTMLMediaElement.prototype.play=function(){played.push(this.src.split('/').pop());return Promise.resolve()};");c.clock.install(time='2026-12-24T09:00:00')
            c.route(U+'**',lambda x:serve(x,dead));g=c.new_page();g.set_default_timeout(6000);g.on('pageerror',lambda e:errors.append(str(e)));g.goto(U);g.wait_for_load_state('networkidle');return c,g
        c,g=actx();D=data(g);g.click('.main');g.wait_for_function('played.length>0')
        assert g.evaluate('played[0]').startswith('f-') and not g.evaluate('played[0]').endswith('-slow.mp3'),g.evaluate('played')
        g.click('#slow');assert g.evaluate('played[played.length-1]').startswith('f-') and g.evaluate('played[played.length-1]').endswith('-slow.mp3')
        for w in D[0]['m'][0]['w']:tap(g,w)
        g.click('#send');g.locator('#next').wait_for();assert g.evaluate('played[played.length-1]').startswith('m-')
        g.click('#again-slow');assert g.evaluate('played[played.length-1]').startswith('m-') and g.evaluate('played[played.length-1]').endswith('-slow.mp3')
        assert g.evaluate('said.length')==0,g.evaluate('said');fit(g,'audio')
        g.click('#leave');g.locator('[data-go=phrases]').click();g.locator('[data-slow]').first.click();assert g.evaluate('played[played.length-1]').endswith('-slow.mp3')
        n=g.evaluate('played.length');print('clips played',n)
        # Clips that fail to load fall back to the device voice.
        c,g=actx(dead=True);g.click('.main');g.wait_for_function('said.length>0');assert g.evaluate("said[0]===hanzi(CHATS[0].lines[0].f)")
        g.click('#slow');g.wait_for_function('said.length>1')
        # Shared missed-word list: a wrong tile notes the word that should have come next; finishing a chat marks the day.
        c,g=ctx(b);g.locator('[data-go=learning]').click();tap(g,'我');tap(g,'是');g.click('#send');g.get_by_text('The start is right').wait_for()
        sh=json.loads(g.evaluate("localStorage.getItem('mandarin-shared.v1')"));assert sh['words']['在']['from']=='text-back' and sh['words']['在']['en'],sh
        g.click('#leave');g.locator('[data-go=hello]').last.click();[build(g,m) for m in D[0]['m']]
        sh=json.loads(g.evaluate("localStorage.getItem('mandarin-shared.v1')"));assert 'text-back' in sh['days'][str(g.evaluate('Shared.day()'))],sh
        g.click('#end');g.locator('[data-go=home]').click();g.locator('[data-go=word-order]').last.click();tap(g,'是');g.click('#send');g.get_by_text('Tip:').wait_for();fit(g,'tip')
assert not errors,errors
print('PASS',part)
