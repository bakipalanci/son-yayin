import subprocess,time,sys,random
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8767','-d','site'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
# sayfa içinde ekrandaki tek doğru hamleyi yapan bot
BOT='''()=>{const q=s=>document.querySelector('#app '+s);const all=s=>[...document.querySelectorAll('#app '+s)];
const m=document.querySelector('.modal');if(m){const b=m.querySelector('.box .btn');if(b)b.click();m.remove()}
if(q('.intro')){q('.intro .skip').click();return 'intro'}
if(q('.call .yes')){q('.call .yes').click();return 'call'}
if(q('.yzb')){const h=q('.help');if(h){h.click();return 'yz'}}
if(q('.ygrid')){const c=chI;if(!q('.yskip')){q('.yol .btn').click();return 'arrived'}const k=window.__y=(window.__y||0)+1;if(k%2){q('.yskip').click();return 'yskip'}q('.yskip').click();return 'yskip'}
if(q('.search')){if(q('.done')&&q('.done').style.display!=='none'){q('.done').click();return 'sdone'}const pic=q('.pic');const sc=Object.entries(HOT);const chips=all('.chip');if(!chips.length)return 'w';const s=window.__s;const k=chips.findIndex(x=>!x.classList.contains('on'));if(k<0||!s)return 'w';const p=HOT[s.scene][s.find[k]];const r=pic.getBoundingClientRect();pic.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+r.width*p[0]/100,clientY:r.top+r.height*p[1]/100}));return 'search'}
if(all('.mg .opt').length){const c=all('.mg .opt');const d=q('.panel > .btn');if(d){d.click();return 'matchdone'}const closed=c.filter(b=>b.textContent==='❔');if(!closed.length)return 'w';const a=closed[0];const p=closed.find(b=>b!==a&&b.dataset.i===a.dataset.i);a.click();p.click();return 'match'}
const o=all('.opt[data-o]');if(o.length){o.sort((a,b)=>a.dataset.o-b.dataset.o)[0].click();return 'order'}
const j=q('.jail');if(j){const t=q('h3').textContent;const k=Object.keys(PEOPLE).find(k=>k.startsWith("p"+chI+"x")&&t.includes(PEOPLE[k].n+' ('));const n=+k.slice(1).split('x')[0];const g=EV['z'+n+'_'+'abc'.indexOf(k.slice(-1))].i!=='📌';if(!g){q('.free').click();return 'free'}j.click();const e=EV['z'+n+'_'+'abc'.indexOf(k.slice(-1))].n;const btn=all('.grid > *').find(x=>x.textContent.includes(e));if(!btn)return 'NOEV '+e+' '+q('.grid').textContent;btn.click();return 'jail'}
const b=q('.btn:not(.stop):not(.alt)')||q('.stop');if(q('.stop')){return 'w'}
const op=all('.opt');if(b&&b.offsetParent){b.click();return 'btn'}if(op.length){op[0].click();return 'opt'}return 'none'}'''
N=int(sys.argv[1]) if len(sys.argv)>1 else 0
with sync_playwright() as p:
    br=p.chromium.launch();g=br.new_page(viewport={'width':390,'height':844});err=[];g.on('pageerror',lambda e:err.append(str(e)));g.on('dialog',lambda d:d.accept())
    g.add_init_script("try{localStorage.getItem('sonyayin_lang')||localStorage.setItem('sonyayin_lang','tr')}catch(e){}")
    g.add_init_script("const o=window.setTimeout;window.setTimeout=(f,t,...a)=>o(f,Math.min(t||0,5),...a)")
    g.add_init_script("addEventListener('load',()=>{const o=STEP.search;STEP.search=function(s){window.__s=s;o(s)}})")
    g.goto('http://localhost:8767/');g.click('text=Sonsuz dosyalar');N=N or g.evaluate('THEMES.length')+2
    steps=0;last=0;stuck=0;reloads=0;shot=set()
    while True:
        ch=g.evaluate('chI')
        if ch>=4+N: break
        for kind,sel in (('match','.mg'),('verdict','.jail'),('found','.found p')):
            if kind not in shot and g.locator('#app '+sel).count(): shot.add(kind);g.screenshot(path=kind+'.png')
        r=g.evaluate(BOT);steps+=1;g.wait_for_timeout(8)
        if r.startswith('NOEV') or r=='none': stuck+=1
        else: stuck=0
        if stuck>30: print('TAKILDI',r,g.inner_text('#app'));break
        if steps%137==0:
            before=g.evaluate("[S.ch,Object.keys(S.ev).length]");g.reload();g.click('.cont');g.wait_for_timeout(20)
            if g.locator('text=DAHA ÖNCE').count(): g.click('#app .panel .btn')
            assert g.evaluate('chI')==before[0],('resume',before,g.evaluate('chI'));reloads+=1
        if steps>N*200: print('limit');break
    print('bolum',g.evaluate('chI+1'),'yildiz',g.evaluate('S.stars'),'adim',steps,'yenileme',reloads,'hata',err[:3])
    for lv in (1499,2999,5999,99999):
        g.evaluate(f"S=fresh();startEndless({lv})");print(g.evaluate(f"CH[{lv}].title"),len(g.evaluate(f"JSON.stringify(CH[{lv}])")))
    # çeviri kapsamı: her dilde bütün metinler
    for L in ('en','ar','ko'):
        g.evaluate(f"localStorage.setItem('sonyayin_lang','{L}')");g.reload();g.wait_for_timeout(300)
        miss=g.evaluate("""()=>{const bad=new Set,names=new Set([...MEN,...WOMEN,...IST.map(x=>x[0]),...DIS.map(x=>x[0]),...Object.values(ADLAR)]);
        const chk=s=>{if(typeof s!=='string'||!/\\p{L}/u.test(s)||names.has(s))return;if(DICT[s])return;const t=tr(s);if(t===s&&(/\\s/.test(s)||/^[A-ZÇĞİÖŞÜ]/.test(s)))bad.add(s);else if(LANG!=='en'){let x=t;for(const n of names)x=x.split(n).join('').split(n.toLocaleUpperCase('tr')).join('');if(/[a-zçğışöü]{4}/.test(x.replace(/Safari|Chrome|iPhone|iPad|Android|AKSOY/g,'')))bad.add(s+' => '+t)}};
        const walk=(o,k)=>{if(typeof o==='string')chk(o);else if(o&&typeof o==='object')for(const[a,v]of Object.entries(o))if(!['kind','img','seed','cols','rows','big','t','who','bg','img','cover','scene','ev','flag','set','id','find','ok','proof','cond','i','at','pick','guilty'].includes(a)&&!(o.t==='choice'&&a==='2'))walk(v,a)};
        for(let i=0;i<STORY;i++)walk(CH[i].steps.concat([CH[i].title]));
        for(let k=0;k<THEMES.length*3;k++){const c=gen(STORY+k,THEMES.length);walk(c.steps.concat([c.title]));for(const id in PEOPLE)chk(PEOPLE[id].r);for(const id in EV){chk(EV[id].n);chk(EV[id].d)}}
        for(const p of Object.values(PEOPLE)){if(!names.has(p.n))chk(p.n);chk(p.r)}
        return [...bad].filter(x=>!/^(kaderSafe|kaderGone|zarfHeard|leak) =>/.test(x))}""")
        # dört elle yazılmış bölümün her adımını ekrana bas
        g.evaluate("""()=>{for(let i=0;i<STORY;i++)for(const s of CH[i].steps){if(['if','ifnot','flag','score'].includes(s.t))continue;S=fresh();S.ev=Object.keys(EV).slice(0,6);chI=i;queue=[JSON.parse(JSON.stringify(s))];next()}}""")
        print(L,'eksik çeviri',len(miss),len(miss));open('miss_'+L+'.json','w').write(__import__('json').dumps(miss,ensure_ascii=False));err.extend(miss)
        g.evaluate("localStorage.removeItem('sonyayin_v1')");g.reload();g.wait_for_timeout(300)
        g.screenshot(path=f'dil_{L}.png');g.evaluate('S=fresh();startEndless(4)');g.wait_for_timeout(200)
        g.screenshot(path=f'bolum_{L}.png');g.evaluate("queue=CH[chI].steps.filter(s=>s.t==='ask');next()");g.wait_for_timeout(500);g.screenshot(path=f'sorgu_{L}.png')
    br.close()
srv.kill()
ok=not err and ch>=4+N
print('TEST GEÇTİ' if ok else 'TEST KALDI');sys.exit(0 if ok else 1)
