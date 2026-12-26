/* yalnız deneme yapımı: bölümleri kendisi oynar ve sonucu günlüğe yazar */
(async()=>{const bek=t=>new Promise(r=>__st(r,t)),yaz=(...a)=>console.log('SY_TEST '+a.join(' '));await bek(2500);
const olc=n=>{const d=document.createElement('div');d.style.cssText='position:fixed;height:env(safe-area-inset-'+n+')';document.body.appendChild(d);const h=getComputedStyle(d).height;d.remove();return h};
yaz('ACILDI',innerWidth+'x'+innerHeight,'dpr',devicePixelRatio,'ust',olc('top'),'alt',olc('bottom'),'yerel',window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform(),'dil',LANG,'baslik',!!document.querySelector('.logo'));
const yerlesim=ad=>{const u=parseFloat(olc('top'))||0,a=parseFloat(olc('bottom'))||0,k=[...document.querySelectorAll('button,.btn,[onclick]')].map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>r.width>8&&r.height>8&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(e).visibility!=='hidden'),ust=k.length?Math.min(...k.map(x=>x[1].top)):-1,alt=k.length?innerHeight-Math.max(...k.map(x=>x[1].bottom)):-1;yaz('YERLESIM',ad,innerWidth+'x'+innerHeight,'ekran',screen.width+'x'+screen.height,'guvenli ust',u,'alt',a,'en ust dugme',Math.round(ust),'en alt bosluk',Math.round(alt),ust>=0&&ust<u-1?'UST_CAKISMA':'','')};
for(const t of [3,12,40,75])__st(()=>yerlesim(t+'s'),t*1000);
try{yaz('TITRESIM',!!navigator.vibrate&&navigator.vibrate([40,40,90]))}catch(e){yaz('HATA titresim',e.message)}
const resim=await Promise.all(['otopsi/i1.jpg','yuz/f0.jpg','iz/camur.jpg','otopsi/o_kalp.png'].map(u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i.naturalWidth);i.onerror=()=>r('YOK '+u);i.src=u})));yaz('RESIM',resim.join(','));
try{const v=AUD[0][1][0],r=atob(v),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);const C=new(window.AudioContext||webkitAudioContext)();const b=await C.decodeAudioData(u.buffer);yaz('SES',b.duration.toFixed(2)+' sn')}catch(e){yaz('HATA ses',e.message)}
let ag='engellendi';try{const r=await fetch('https://example.com/');ag='ACIK '+r.status}catch(e){}yaz('DIS_AG',ag);
muted=true;for(const n of [0,15,30]){S=fresh();S.gv=4;startChapter(n);let i=0,son='',tak=0;for(;i<1500;i++){const r=BOT(0);if(chI!==n)break;tak=/YOK|none/.test(r)?tak+1:0;son=r;if(tak>60)break;await bek(r==='w'?30:12)}yaz('BOLUM',n+1,chI!==n?'TAMAM':'TAKILDI '+son+' '+app.textContent.slice(0,120),i,'taşma',document.documentElement.scrollWidth-innerWidth)}
await bek(1500);yaz('KAYIT',!!localStorage.getItem('sonyayin_v1'));
try{const {value}=await Capacitor.Plugins.Preferences.get({key:'yedek'});yaz('YEDEK',value?value.length:'yok')}catch(e){yaz('HATA yedek',e.message)}
S.ch=0;title();await bek(500);MAGAZA.bilgi();yaz('BILGI',!!document.querySelector('.bilgi'));yaz('BITTI')})().catch(e=>console.log('SY_TEST HATA '+e.message));
