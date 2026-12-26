#!/usr/bin/env python3
"""Canlı oyunun dosyalarından (son-yayin deposu, main) mağaza uygulamasının www/ klasörünü üretir.
Kullanım: OYUN=/yol/son-yayin python3 araclar/www_yap.py     Canlı dosyalara dokunmaz."""
import base64,json,os,re,shutil,subprocess,sys,tempfile
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OYUN=os.environ.get('OYUN') or os.path.dirname(K)
W=os.environ.get('CIKTI') or os.path.join(K,'www');ayar=json.load(open(K+'/magaza_ayar.json',encoding='utf8'));giz=json.load(open(K+'/metin/gizlilik.json',encoding='utf8'))
if os.environ.get('OTOPSI'):ayar['otopsi']=os.environ['OTOPSI']
assert ayar['otopsi'] in('acik','tarama')
def oku(p):return open(p,encoding='utf8').read()
def yaz(p,s):open(p,'w',encoding='utf8').write(s)
def bir(s,a,b):
    assert s.count(a)==1,('beklenen metin bulunamadı ya da birden çok',a[:80],s.count(a));return s.replace(a,b)
shutil.rmtree(W,ignore_errors=True);os.makedirs(W)
for d in('otopsi','iz','yuz'):shutil.copytree(os.path.join(OYUN,d),os.path.join(W,d))
s=oku(OYUN+'/index.html')
JS=re.findall(r'<script src="([\w.]+\.js)"></script>',s)
assert 'dikey.js' in JS and len(JS)>=14
for f in JS:
    t=oku(os.path.join(OYUN,f))
    if f=='oyun2.js':
        t=t.replace('CRIMINAL CASE DÜZENİ','EKRAN DÜZENİ')
        t=bir(t,"if(!/parmak/i.test(s.title||''))return _lab(s);","if(!/parmak/i.test(s.title||'')&&!(s.kind==='lab'&&s.n>=200))return _lab(s);")   # parmak izi oyunu öbür dillerde de açılsın
    if f=='otopsi.js':t=bir(t,'ADLİ TIP KURUMU','ADLİ TIP RAPORU')   # gerçek devlet kurumunun adı
    if f=='ses.js':t=t.replace(' (Google AI Studio)','')
    yaz(os.path.join(W,f),t)
s=s.replace('ADLİ TIP KURUMU','ADLİ TIP RAPORU')
# web sitesine ait parçalar
for p in(r'<link rel="manifest"[^>]*>',r'<link rel="apple-touch-icon"[^>]*>',r'<link rel="icon"[^>]*>',r'<meta name="(?:apple-mobile-web-app-capable|mobile-web-app-capable|apple-mobile-web-app-title)"[^>]*>',r'<meta property="og:[^>]*>'):s,n=re.subn(p,'',s);assert n,p
i=s.index("</script><script>(()=>{\nif('serviceWorker'");j=s.index('})();</script>',i);s=s[:i]+s[j+len('})();'):]
# ana ekrana ekleme yardımının çevirileri (başka platform adları içeriyor)
i=s.index('const DICT=')+len('const DICT=');d,n=json.JSONDecoder().raw_decode(s[i:]);once=len(d)
d={k:v for k,v in d.items() if not re.search(r'Ana [Ee]krana|Uygulamayı yükle',k)};assert once-len(d)>=2
s=s[:i]+json.dumps(d,ensure_ascii=False)+s[i+n:]
# dışarıya hiçbir bağlantı açılamaz
s=bir(s,'<title>','<meta http-equiv="Content-Security-Policy" content="default-src \'self\' data: blob: \'unsafe-inline\' \'unsafe-eval\'; connect-src \'self\' data: blob:; object-src \'none\'; frame-src \'none\'"><title>')
s=bir(s,'<script src="dikey.js"></script>','<script src="dikey.js"></script><script src="magaza.js"></script>')
# terminal sahnesindeki gerçek marka yazıları
m=re.search(r'"terminal": "data:image/jpeg;base64,([A-Za-z0-9+/=]+)"',s);assert m
with tempfile.TemporaryDirectory() as t:
    open(t+'/a.jpg','wb').write(base64.b64decode(m[1]));subprocess.check_call([sys.executable,K+'/araclar/gorsel_duzelt.py',t+'/a.jpg',t+'/b.jpg'])
    s=s[:m.start(1)]+base64.b64encode(open(t+'/b.jpg','rb').read()).decode()+s[m.end(1):]
yaz(W+'/index.html',s)
ab=dict(ayar);ab.pop('yapim',None)
subprocess.check_call([K+'/node_modules/.bin/esbuild',K+'/kaynak/magaza.js','--bundle','--format=iife','--target=es2020','--minify-syntax','--charset=utf8','--define:__AYAR__='+json.dumps(ab,ensure_ascii=False),'--define:__GIZLILIK__='+json.dumps(giz,ensure_ascii=False),'--outfile='+W+'/magaza.js','--log-level=warning'])
if os.environ.get('DENEME'):   # CI denemesi: mağazaya gitmez
    d=oku(W+'/index.html');D=K+'/deneme/'
    yaz(W+'/d_bas.js',oku(D+'bas.js'));yaz(W+'/d_son.js','\n'.join(oku(D+f) for f in('bot.js','ek_bot.js','son.js')))
    d=bir(d,'<div id="wrap">','<script src="d_bas.js"></script><div id="wrap">');d=bir(d,'<script src="magaza.js"></script>','<script src="magaza.js"></script><script src="d_son.js"></script>');yaz(W+'/index.html',d)
# denetim
kotu=re.compile(r'serviceWorker|beforeinstallprompt|github\.io|netlify|Ana Ekrana Ekle|Criminal ?Case|claude|gemini',re.I)
for r,_,fs in os.walk(W):
    for f in fs:
        if f.endswith(('.js','.html')):
            t=re.sub(r'[A-Za-z0-9+/=]{200,}','',oku(os.path.join(r,f)));b=kotu.findall(t)
            if b:sys.exit('Kalan parça: %s %s'%(f,set(b)))
if not ayar['destek_eposta']:print('UYARI: destek_eposta boş. Göndermeden önce doldurulmalı.')
print('www hazır, otopsi görünümü:',ayar['otopsi'])
