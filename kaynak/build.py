import base64,os,shutil
from PIL import Image,ImageDraw,ImageFont
import json
def icon(n,path):
    S=1024;im=Image.new('RGB',(S,S),'#0d0f17');d=ImageDraw.Draw(im)
    d.ellipse((192,192,832,832),outline='#d6293f',width=44)
    d.polygon([(250,470),(380,370),(512,335),(644,370),(774,470),(644,570),(512,605),(380,570)],fill='#f3f1ec')
    d.ellipse((410,368,614,572),fill='#d6293f');d.ellipse((470,428,554,512),fill='#07080d')
    f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',82)
    d.text((512,690),'SON YAYIN',font=f,fill='#f3f1ec',anchor='mm')
    im.resize((n,n),Image.LANCZOS).save('site/'+path)
for n,p in [(192,'icon-192.png'),(512,'icon-512.png'),(180,'apple-touch-icon.png')]:icon(n,p)
json.dump({"id":"/","name":"Son Yayın – Kayıp Dosyaları","short_name":"Son Yayın","lang":"tr","start_url":"/","scope":"/","display":"standalone","orientation":"portrait","background_color":"#07080d","theme_color":"#07080d","icons":[{"src":"/icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"/icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open('site/manifest.webmanifest','w'),ensure_ascii=False)
open('site/sw.js','w').write('''const C='son-yayin-v7',F=['/','/manifest.webmanifest','/icon-192.png','/icon-512.png','/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n}).catch(()=>caches.match(r).then(m=>m||caches.match('/'))))});
''')
head='<link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#07080d"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="icon" href="/icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Son Yayın"><meta property="og:title" content="Son Yayın – Kayıp Dosyaları"><meta property="og:description" content="Kurgu soruşturma oyunu"><meta property="og:image" content="https://son-yayin-kayip-dosyalari.netlify.app/icon-512.png">'
js='''<script>(()=>{
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
let p=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();p=e});
const U=location.origin+'/';
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
const app=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
function help(){alert(ios?'iPhone / iPad:\\n1. Bu sayfayı Safari\\'de aç.\\n2. Paylaş düğmesine dokun (gerekirse önce ⋯).\\n3. "Ana Ekrana Ekle"yi seç.\\n4. "Ekle"ye dokun.':'Android:\\n1. Bu sayfayı Chrome\\'da aç.\\n2. Sağ üstteki ⋮ menüsüne dokun.\\n3. "Uygulamayı yükle" veya "Ana ekrana ekle"yi seç.\\n\\nBilgisayar: adres çubuğundaki yükle simgesine tıkla.')}
function add(){const l=document.querySelector('.logo');if(!l||l.querySelector('.pwa'))return;const w=document.createElement('div');w.className='pwa';
const mk=(t,f)=>{const b=document.createElement('button');b.className='btn alt';b.textContent=t;b.onclick=f;w.appendChild(b)};
if(!app())mk('📲 Uygulamayı yükle',async()=>{if(p){p.prompt();await p.userChoice;p=null}else help()});
mk('🔗 Arkadaşınla paylaş',async()=>{try{if(navigator.share)await navigator.share({title:'Son Yayın – Kayıp Dosyaları',text:'Bu soruşturma oyununu dene:',url:U});else{await navigator.clipboard.writeText(U);alert('Bağlantı kopyalandı:\\n'+U)}}catch(e){if(e.name!=='AbortError')prompt('Bağlantıyı kopyala:',U)}});
l.appendChild(w)}
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});add()})();</script>'''
s=open('orig.html').read()
s=s.replace('</head>',head+'</head>',1)
i=s.rindex('</body>');s=s[:i]+js+s[i:]
def rep(a,n):
    global s
    assert s.count(a)==1,a
    s=s.replace(a,n)
rep("function next(){hud();if(!queue.length)return endChapter();const s=queue.shift();STEP[s.t](s)}",
 "function next(){hud();if(!queue.length)return endChapter();S.ch=chI;save({...S,q:queue});const s=queue.shift();if(s.t==='say')S.hist=(S.hist||[]).concat(PEOPLE[s.who].n+': '+s.x).slice(-3);STEP[s.t](s.t==\'if\'||s.t==\'ifnot\'?s:deep(s))}\nfunction resume(sv){const q=sv.q;delete sv.q;S=sv;if(!q)return startChapter(sv.ch);chI=sv.ch;hud();const ev=S.ev.map(i=>EV[i].i+' '+EV[i].n).join(' · ');const sc=screen(CH[chI].cover,'<div class=\"panel\"><small>DAHA ÖNCE NELER OLDU?</small><h3>'+CH[chI].title+'</h3><p><b>Deliller:</b> '+(ev||'Henüz delil yok')+'</p>'+(S.hist||[]).map(x=>'<p><small>'+x+'</small></p>').join('')+'<button class=\"btn\">Kaldığın yerden devam ▸</button></div>','talk');sc.querySelector('.btn').onclick=()=>{queue=q;next()}}")
rep("c.onclick=()=>{S=sv;startChapter(sv.ch)}","c.onclick=()=>resume(sv)")
rep("function startChapter(i){chI=i;","function startChapter(i){if(i>=STORY&&!CH[i])ensure(i,S);chI=i;try{const m=+localStorage.getItem('sonyayin_max')||0;if(i+1>m)localStorage.setItem('sonyayin_max',i+1)}catch(e){}")
rep("'+(i+1)+' / '+CH.length+'","'+(i<STORY?(i+1)+' / '+STORY:'♾️ Sonsuz dosyalar')+'")
rep("function endChapter(){if(chI+1<CH.length)","function endChapter(){if(chI>=STORY)return levelDone();if(chI+1<STORY)")
rep("try{localStorage.removeItem(KEY)}catch(e){}SFX.win();","S.ch=STORY;delete S.q;save(S);SFX.win();")
rep('<button class="btn">Baştan oyna</button></div>\',\'talk\');sc.querySelector(\'.btn\').onclick=title}','<button class="btn">♾️ Sonsuz dosyalara geç ▸</button></div>\',\'talk\');sc.querySelector(\'.btn\').onclick=()=>startEndless(STORY)}')
rep("function resume(sv){const q=sv.q;delete sv.q;S=sv;","function resume(sv){const q=sv.q;delete sv.q;S=sv;if(sv.ch>=STORY){ensure(sv.ch,S);if(!q)return startEndless(sv.ch)}")
rep("4 bölüm · tüm kişi","4 hikâye bölümü + sonsuz dosyalar · tüm kişi")
rep("c.onclick=()=>resume(sv)","c.onclick=()=>resume(sv);const z=el('<button class=\"btn alt\">♾️ Sonsuz dosyalar</button>');z.onclick=()=>{if(sv&&sv.ch>=STORY)return resume(sv);S=fresh();startEndless(STORY)};if(!sv||sv.ch>=STORY)sc.querySelector('.new').after(z);const nb=sc.querySelector('.new'),old=nb.onclick;if(sv)nb.onclick=e=>{if(confirm('Kayıtlı ilerlemen silinecek. Emin misin?'))old.call(nb,e)}")
rep("if(sv)nb.onclick=e=>","{const pk=el('<button class=\"btn alt\">📂 Bölüm seç</button>');pk.onclick=()=>pickChapter(sv||fresh());sc.querySelector('.new').before(pk)}if(sv)nb.onclick=e=>")
rep("\nfunction title(){","\nfunction pickChapter(sv){let mx=Math.max(sv.ch+1,STORY);try{mx=Math.max(mx,+localStorage.getItem('sonyayin_max')||0)}catch(e){}const rows=[];for(let i=mx-1;i>=0&&rows.length<60;i--){const t=i<STORY?'Bölüm '+(i+1)+': '+CH[i].title:'Sonsuz dosya '+(i-STORY+1);rows.push('<button class=\"btn alt pc\" data-i=\"'+i+'\" style=\"text-align:left;margin:4px 0\">'+tr(t)+'</button>')}const sc=screen('studio','<div class=\"panel\"><small>'+tr('Oynadığın bölümler')+'</small><div style=\"max-height:55vh;overflow:auto\">'+rows.join('')+'</div><button class=\"btn back\">'+tr('◂ Geri')+'</button></div>','talk');sc.querySelector('.back').onclick=title;sc.querySelectorAll('.pc').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;S=sv;S.ev=[];S.flags={};S.hist=[];S.wrong=0;delete S.q;if(i>=STORY)ensure(i,S);startChapter(i)})}\nfunction title(){")
rep("const save=d=>{try{","const save=d=>{if(window.RP)return;try{")
rep("function title(){S=null;","function title(){window.RP=0;S=null;")
rep("S=sv;S.ev=[];S.flags={}","window.RP=1;S=JSON.parse(JSON.stringify(sv));S.ev=[];S.flags={}")
rep("if(confirm('Kayıtlı ilerlemen silinecek. Emin misin?'))","if(confirm(tr('Kayıtlı ilerlemen silinecek. Emin misin?')))")
rep("\ntitle();\n","\nconst DICT="+json.dumps(json.load(open('ceviri.json')),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+";\n"+open('chars.js').read()+open('kadro.js').read()+'const FACE='+json.dumps({f[:-4]:base64.b64encode(open('yuz/'+f,'rb').read()).decode() for f in sorted(os.listdir('yuz')) if f.endswith('.jpg')})+';\n'+open('endless.js').read()+open('dogal.js').read()+open('dogal2.js').read()+open('i18n.js').read()+"\ntitle();\n")
for a,n in [("function help(){alert(ios?","function help(){alert(tr(ios?"),("tıkla.')}","tıkla.'))}"),("b.textContent=t;b.onclick=f","b.textContent=tr(t);b.onclick=f"),("title:'Son Yayın – Kayıp Dosyaları',text:'Bu soruşturma oyununu dene:'","title:'Son Yayın – Kayıp Dosyaları',text:tr('Bu soruşturma oyununu dene:')"),("alert('Bağlantı kopyalandı:\\n'+U)","alert(tr('Bağlantı kopyalandı:')+'\\n'+U)"),("prompt('Bağlantıyı kopyala:',U)","prompt(tr('Bağlantıyı kopyala:'),U)")]:
    assert s.count(a)==1,a
    s=s.replace(a,n)
open('site/index.html','w').write(s)

# yayındaki ek paketler (ses, yapboz, patlatma) + yeni yol bulmacası ve tema
def kopya(f,reps):
    t=open('../'+f,encoding='utf-8').read()
    for a,b in reps:
        if a in t and not (a in b and b in t):t=t.replace(a,b)
        else:assert (b and b in t) or not b,(f,a)  # kök dosya zaten yamalı (yayından sonra)
    open('site/'+f,'w',encoding='utf-8').write(t)
kopya('ek.js',[("VS=AC.createBufferSource();VS.buffer=b;VS.playbackRate.value=({derya:1.07,gulsum:.9,kader:1.13,ece:1.18,burak:.93,tolga:.86,emre:1.04,hamdi:.8,riza:.76,selin:1.1,kadir:.84,host:1,anlat:.95})[who]||1;","VS=AC.createBufferSource();VS.buffer=b;"),
 ("window.SAID.push([!!a,who,text]);if(muted||!a)return;","window.SAID.push([!!a,who,text]);if(muted||!a||LANG!=='tr')return;")])
kopya('yapboz.js',[('style="display:none">🚓 Komiser tamamlasın (puansız)','>Geç ⏭ (puansız)'),("if(time>par)sc.querySelector('.help').style.display=''",""),
 ("c.fillText(s.head,40,90)","c.fillText(tr(s.head),40,90)"),("y=wrapText(c,l,40,y,W-80,58)","y=wrapText(c,tr(l),40,y,W-80,58)"),("c.fillText('GİZLİ',0,10)","c.fillText(tr('GİZLİ'),0,10)")])
kopya('patlat.js',[])
for f in ('yol.js','tema.js','ses.js'):shutil.copy(f,'site/'+f)
h=open('site/index.html',encoding='utf-8').read()
i=h.rindex('</body>')
h=h[:i]+'<style id="nfpad">.scr{padding-bottom:calc(68px + env(safe-area-inset-bottom))!important}</style>'+''.join('<script src="%s"></script>'%f for f in ('ek.js','ses.js','yapboz.js','patlat.js','yol.js','tema.js'))+h[i:]
open('site/index.html','w',encoding='utf-8').write(h)
