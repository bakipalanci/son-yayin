/* ===== OLAY YERİNİ ELLE İNCELE =====
   Adım 'olay': ilk aramadan sonra, otopsiden önce. 1) luminolle silinmiş kanı bul, kaçış yönünü oku
   2) ayakkabı izini al: taş zeminde çamur + alçı, içeride toz + jelatin folyo 3) izi ölç, numarayı bul.
   Numara bölümün kendi tutuklama profilinden okunur (prof[3]); raporla aynı çıkar. */
(function(){
const D='iz/',W=(...a)=>{DICT[a[0]]=a.slice(1);return a[0]};
const st=document.createElement('style');st.textContent=`
.izy .ots{background:#05070d;touch-action:none}.izy .pn{position:absolute;inset:0;overflow:hidden}
.izy .pn img{position:absolute;top:0;height:100%;width:auto;max-width:none}
.izy .krl{position:absolute;inset:0;background:#04081899;pointer-events:none}
.izy .dml{position:absolute;transform:translate(-50%,-50%);width:17%;opacity:0;transition:opacity .5s;pointer-events:none}
.izy .dml svg{display:block;width:100%;overflow:visible;filter:drop-shadow(0 0 5px #3df)}
.izy canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.izy .sps{position:absolute;width:52px;transform:translate(-8%,-14%);pointer-events:none;filter:drop-shadow(0 4px 6px #000)}
.izy .yn{position:absolute;transform:translate(-50%,-50%);width:64px;height:64px;border-radius:50%;border:3px solid #fff;background:#d6293f;color:#fff;font:900 26px system-ui;box-shadow:0 0 0 6px #d6293f55,0 6px 16px #000a;cursor:pointer;z-index:6;animation:ynp 1.1s infinite;padding:0}@keyframes ynp{50%{box-shadow:0 0 0 13px #d6293f33,0 6px 16px #000a}}
.izy .yn svg{width:34px;height:34px;display:block;margin:auto}
.izy .kmr{position:absolute;left:6%;right:6%;bottom:5%;height:16px;border-radius:9px;background:#000a;overflow:hidden;z-index:6}.izy .kmr u{display:block;height:100%;width:0;background:#ffd54f}
.izy .kldr{position:absolute;inset:0;transition:transform .7s cubic-bezier(.4,0,.2,1),opacity .7s}
.izy .cz{position:absolute;left:0;right:0;border-top:3px solid #ff3b5c;z-index:4;pointer-events:none}
.izy .cz.alt{border-color:#3ddc84}
.izy .cz b{position:absolute;right:8px;bottom:6px;background:#ff3b5c;color:#fff;border-radius:9px;padding:4px 10px;font:900 20px system-ui;font-variant-numeric:tabular-nums}
.izy .cz i{position:absolute;left:50%;top:-24px;width:46px;height:46px;margin-left:-23px;border-radius:50%;background:#ff3b5c;border:3px solid #fff;display:grid;place-items:center;font:900 20px system-ui;color:#fff;box-shadow:0 4px 12px #000a}
.izy .cet{position:absolute;left:6%;width:11%;background:#ffe9a8;border-radius:3px;box-shadow:0 3px 8px #000a;z-index:3;background-image:repeating-linear-gradient(0deg,#222 0 1.5px,transparent 1.5px calc(var(--cm)*5)),repeating-linear-gradient(0deg,#444 0 1px,transparent 1px var(--cm));background-size:75% 100%,42% 100%;background-repeat:no-repeat;background-position:right bottom}
.izy .num{display:flex;gap:8px;width:100%}.izy .num button{flex:1 1 0;min-width:0;min-height:62px;border-radius:14px;border:2px solid #ffffff44;background:#28434c;color:#fff;font:900 22px system-ui;cursor:pointer}.izy .num small{display:block;font:700 13px system-ui;opacity:.85}
`;document.head.appendChild(st);
const M={
 gec:W('Geç ⏭ (puansız)','Skip ⏭ (no points)','تخطَّ ⏭ (بلا نقاط)','건너뛰기 ⏭ (점수 없음)'),dev:'Devam ▸',
 a1:W('Silinmiş kanı bul','Find the wiped blood','جد الدم الممسوح','지워진 피 찾기'),a2:W('Ayakkabı izini al','Lift the shoe print','ارفع أثر الحذاء','신발 자국 채취'),a3:W('İzi ölç','Measure the print','قِس الأثر','자국 재기'),
 y1:W('Yer silinmiş. Spreyi sürterek sık, kan mavi parlar.','The floor was wiped. Drag to spray, blood glows blue.','مُسحت الأرض. اسحب للرش، يتوهج الدم بالأزرق.','바닥을 닦아 냈다. 끌어서 뿌리면 피가 파랗게 빛난다.'),
 kalan:W('Damla','Drops','قطرات','핏방울'),
 y2:W('Damlanın kuyruğu kaçış yönünü gösterir. Hangi yöne kaçmış?','The tail of a drop points the way they ran. Which way?','ذيل القطرة يشير إلى اتجاه الهرب. إلى أين هرب؟','핏방울의 꼬리가 도망친 방향이다. 어느 쪽일까?'),
 x2:W('Kuyruklara bir daha bak. İnce uç gidilen yöne bakar.','Look at the tails again. The thin end points where they went.','انظر إلى الذيول مجدداً. الطرف الرفيع يشير إلى وجهته.','꼬리를 다시 보라. 가는 쪽이 간 방향이다.'),
 r1:W('Kaçan kişi yaralıymış. Damlalar bizi ayakkabı izine götürdü.','The person who fled was bleeding. The drops led us to a shoe print.','كان الهارب ينزف. قادتنا القطرات إلى أثر حذاء.','도망친 사람은 피를 흘렸다. 핏방울이 신발 자국으로 이어졌다.'),
 c1:W('Çamurda iz var. Alçıyı izin içine dök.','There is a print in the mud. Pour plaster into it.','هناك أثر في الطين. صُبّ الجبس فيه.','진흙에 자국이 있다. 석고를 부어라.'),
 t1:W('Tozda iz var. Siyah folyoyu izin üstüne bastır.','There is a print in the dust. Press the black sheet onto it.','هناك أثر في الغبار. اضغط الورقة السوداء عليه.','먼지에 자국이 있다. 검은 시트를 눌러 붙여라.'),
 ku:W('Alçı kuruyor…','The plaster is setting…','الجبس يجف…','석고가 굳는 중…'),
 ck:W('Şimdi yukarı çekip kaldır.','Now swipe up to lift it.','الآن اسحب للأعلى لرفعه.','이제 위로 밀어 떼어 내라.'),kal:W('Kaldır ▴','Lift ▴','ارفع ▴','떼기 ▴'),
 r2c:W('Kalıp tertemiz çıktı. Tabanın her çizgisi görünüyor.','The cast is perfect. Every line of the sole shows.','خرج القالب نظيفاً. كل خطوط النعل ظاهرة.','깨끗하게 떠졌다. 밑창 무늬가 모두 보인다.'),
 r2t:W('İz folyoya geçti. Tabanın her çizgisi görünüyor.','The print came off on the sheet. Every line of the sole shows.','انتقل الأثر إلى الورقة. كل خطوط النعل ظاهرة.','자국이 시트에 옮겨졌다. 밑창 무늬가 모두 보인다.'),
 y3:W('Kırmızı çizgiyi burnun ucuna çek.','Drag the red line to the tip of the toe.','اسحب الخط الأحمر إلى طرف الأصبع.','빨간 선을 발끝까지 끌어라.'),
 x3:W('Çizgi izin tam ucunda değil.','The line is not at the tip of the print.','الخط ليس عند طرف الأثر.','선이 자국 끝에 맞지 않는다.'),olc:W('Ölçtüm','Measured','قستُ','쟀다'),
 y4:W('Bu boy hangi numara?','Which shoe size is that?','أي مقاس هذا؟','몇 사이즈일까?'),x4:W('Ölçtüğün boyla karşılaştır.','Compare it with what you measured.','قارنه بما قسته.','잰 길이와 비교해 보라.')};
PAT.unshift([/^Kaçan kişi (\d+) numara ayakkabı giyiyor\.$/,'The person who fled wears size $1.','الهارب يلبس مقاس $1.','도망친 사람의 신발은 $1 사이즈다.']);
const BOY={39:24.5,41:25.8,43:27.2};
/* sahne: kırpma [sol %], damlalar (bütün resmin yüzdesi), yon: 1 = son damlaya doğru, 0 = bölüme göre değişir; tas: çamurlu zemin */
const YERLER={villa:{s:0,d:[[43,91],[35,86],[27,92],[19,82]],y:1},terminal:{s:27,d:[[77,77],[67,82],[56,90],[42,92]],y:0},esenyurt:{s:5,d:[[54,91],[43,84],[32,86],[21,81]],y:1},diyarbakir:{s:15,d:[[60,91],[51,83],[44,75],[34,68]],y:0,tas:1},workshop:{s:22,d:[[31,93],[43,96],[56,92],[68,96]],y:0},boathouse:{s:22,d:[[29,79],[41,87],[54,92],[68,83]],y:0},bedroom:{s:25,d:[[76,90],[65,95],[52,92],[33,95]],y:0},kadikoy:{s:22,d:[[50,95],[47,85],[53,75],[49,64]],y:1,tas:1},gallery:{s:17,d:[[23,95],[37,92],[51,96],[66,92]],y:0}};
const KIRP=71400/1280; /* kare kırpmanın resim enine oranı, yüzde */

STEP.olay=function(s){hush();const a=CH[chI].steps,ar=a.find(x=>x.t==='arrest'),num=+/(\d+) numara/.exec(ar.prof[3])[1],Y=YERLER[s.scene]||YERLER.villa,tas=!!Y.tas,ters=!Y.y&&(chI*7+3)%3===0,dam=(ters?Y.d.slice().reverse():Y.d).map(p=>[(p[0]-Y.s)/KIRP*100,p[1]]);
let i=-1,temiz=null,hata=0;const ad=[M.a1,M.a2,M.a3],F=[kan,iz,olc];
const sc=screen(s.scene,'<div class="oth"><h3></h3><button class="otg">'+M.gec+'</button></div><div class="otn"><i></i><i></i><i></i></div><div class="ots" dir="ltr"></div><div class="otp"><p class="oty"></p><div class="otc"></div><p class="otu" aria-live="polite"></p></div>','oto izy');
const q=x=>sc.querySelector(x),sah=q('.ots'),c=q('.otc'),uy=q('.otu');
const lay=()=>{if(!sc.isConnected)return removeEventListener('resize',lay);const W=innerWidth,H=innerHeight,ust=q('.oth').offsetHeight+q('.otn').offsetHeight,k=H>W?Math.min(W,H-ust-(H<720?250:220)):Math.min(H-ust-10,W*.6);sah.style.width=sah.style.height=Math.max(180,Math.round(k))+'px'};addEventListener('resize',lay);
const yaz=t=>{q('.oty').textContent=t;say(t,'anlat')},uyar=t=>{uy.textContent=t;hata++;SFX.bad();sah.classList.remove('sal');void sah.offsetWidth;sah.classList.add('sal')};
const tut=f=>{let bas=false;const ver=(e,ev)=>{const r=sah.getBoundingClientRect();f({x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100,ev,bas,cy:e.clientY})};sah.onpointerdown=e=>{if(e.target.closest('button'))return;e.preventDefault();bas=true;try{sah.setPointerCapture(e.pointerId)}catch(_){}ver(e,'bas')};sah.onpointermove=e=>{if(bas)ver(e,'git')};sah.onpointerup=sah.onpointercancel=e=>{if(!bas)return;bas=false;ver(e,'birak')}};
const birak=()=>{sah.onpointerdown=sah.onpointermove=sah.onpointerup=sah.onpointercancel=null;clearInterval(temiz)};
const dugme=(t,f,k)=>{const b=el('<button class="otb '+(k||'')+'">'+t+'</button>');b.onclick=f;c.appendChild(b);return b};
const bitti=t=>{birak();uy.textContent='';q('.oty').textContent='';q('.otn').children[i].className='ok';SFX.win();if(navigator.vibrate)try{navigator.vibrate([40,40,90])}catch(e){}c.innerHTML='<div class="otz"></div>';c.firstChild.textContent=T(t);say(t,'anlat');dugme(M.dev,ileri).style.marginTop='12px'};
const T=x=>tr(x);
const ileri=()=>{i++;if(i>=3)return kapat(true);[...q('.otn').children].forEach((x,k)=>x.className=k<i?'ok':k===i?'on':'');q('.oth h3').textContent=ad[i];sah.innerHTML='';c.innerHTML='';uy.textContent='';sah.classList.remove('sal');lay();F[i]();lay()};
const kapat=p=>{birak();removeEventListener('resize',lay);hush();if(p)score({g:hata>3?4:hata?7:10});next()};q('.otg').onclick=()=>kapat(false);
const parla=(x,y)=>{sah.querySelectorAll('.ring').forEach(r=>r.remove());const h=el('<div class="ring" style="left:'+x+'%;top:'+y+'%"></div>');sah.appendChild(h);setTimeout(()=>h.remove(),2600)};

/* 1) luminol */
function kan(){yaz(M.y1);const say_=dam.map(()=>0);
 sah.innerHTML='<div class="pn"><img src="'+img(s.scene)+'" style="left:'+(-Y.s/KIRP*100)+'%" alt=""></div><div class="krl"></div><canvas width="300" height="300"></canvas>'+dam.map((p,k)=>{const b=dam[k+1]||p,o=dam[k+1]?p:dam[k-1],ac=Math.atan2(b[1]-o[1],b[0]-o[0])*180/Math.PI;
  return '<div class="dml" style="left:'+p[0]+'%;top:'+p[1]+'%"><svg viewBox="-50 -30 100 60"><g transform="rotate('+ac.toFixed(1)+') scale('+(1.05-k*.07)+')" fill="#6fe9ff"><path d="M-22 0C-22-13-6-14 4-8C16-3 28-1 44 0C28 1 16 3 4 8C-6 14-22 13-22 0Z"/><circle cx="50" cy="-1" r="2.6"/><circle cx="-6" cy="19" r="3.2"/><circle cx="9" cy="-17" r="2.4"/><path d="M-15 0C-15-7-7-9 0-5C6-2 10-1 16 0C10 1 6 2 0 5C-7 9-15 7-15 0Z" fill="#e8fdff"/></g></svg></div>'}).join('')+'<div class="sps" style="left:72%;top:22%"><svg viewBox="0 0 52 76"><path d="M4 12L16 8H34Q42 8 42 17V22H20V17L4 17Z" fill="#e23b4e"/><path d="M20 22L13 32" stroke="#e23b4e" stroke-width="5" stroke-linecap="round"/><path d="M22 22H40V30Q50 36 50 46V70Q50 75 45 75H17Q12 75 12 70V46Q12 36 22 30Z" fill="#dff6ff"/><path d="M12 48H50V70Q50 75 45 75H17Q12 75 12 70Z" fill="#48b9ff"/><rect x="18" y="52" width="26" height="14" rx="3" fill="#fff"/><path d="M31 53C35 58 36 60 36 62A5 4 0 0 1 26 62C26 60 27 58 31 53Z" fill="#1c6fd0"/></svg></div>';
 const cv=sah.querySelector('canvas'),x=cv.getContext('2d'),el_=[...sah.querySelectorAll('.dml')],sp=sah.querySelector('.sps');c.innerHTML='<div class="otl"><span></span></div>';const li=c.querySelector('span'),guncel=()=>{const n=say_.filter(v=>v>=1).length;li.textContent=T(M.kalan)+' '+n+'/'+dam.length;li.className=n===dam.length?'ok':''};guncel();
 let son=Date.now(),sil=Date.now();const solma=()=>{if(!cv.isConnected)return;x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.05)';x.fillRect(0,0,300,300);x.globalCompositeOperation='source-over';if(say_.some(v=>v<1))setTimeout(solma,90);else cv.style.opacity=0};solma();
 temiz=setInterval(()=>{if(!sc.isConnected)return clearInterval(temiz);if(Date.now()-son>8000){son=Date.now();const k=say_.findIndex(v=>v<1);if(k>=0)parla(dam[k][0],dam[k][1])}},1000);
 tut(e=>{if(e.ev==='birak'||say_.every(v=>v>=1))return;const px=e.x,py=e.y;sp.style.left=px+'%';sp.style.top=py+'%';const g=x.createRadialGradient(px*3,py*3,2,px*3,py*3,38);g.addColorStop(0,'rgba(150,215,255,.2)');g.addColorStop(1,'rgba(150,215,255,0)');x.fillStyle=g;x.fillRect(px*3-40,py*3-40,80,80);
  if(Date.now()-sil>160){sil=Date.now();try{noise(.09,.05,0,3000)}catch(_){}}
  dam.forEach((p,k)=>{if(say_[k]>=1)return;if(Math.hypot(p[0]-px,p[1]-py)<14){say_[k]=Math.min(1,say_[k]+.17);el_[k].style.opacity=say_[k];if(say_[k]>=1){son=Date.now();SFX.find();guncel();if(say_.every(v=>v>=1)){birak();sp.remove();setTimeout(yon,700)}}}})});
 const yon=()=>{if(!sc.isConnected||i!==0)return;c.innerHTML='';yaz(M.y2);const uc=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[Math.max(10,Math.min(90,b[0]+(b[0]-a[0])/L*15)),Math.max(10,Math.min(90,b[1]+(b[1]-a[1])/L*15)),Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI]},n=dam.length;
  const A=uc(dam[n-2],dam[n-1]),B=uc(dam[1],dam[0]);[[A,1],[B,0]].forEach(([p,ok])=>{const b=el('<button class="yn" data-ok="'+ok+'" style="left:'+p[0]+'%;top:'+p[1]+'%"><svg viewBox="0 0 24 24"><path d="M3 12h15M12 5l7 7-7 7" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" transform="rotate('+p[2].toFixed(1)+' 12 12)"/></svg></button>');b.onclick=()=>{if(!ok){b.style.opacity=.35;return uyar(T(M.x2))}sah.querySelectorAll('.yn').forEach(z=>z.remove());bitti(M.r1)};sah.appendChild(b)})}}

/* 2) izi kaldır */
function iz(){yaz(tas?M.c1:M.t1);const alt=tas?'camur':'ahsap',ust=tas?'alci':'folyo',sol=s.scene==='terminal'&&!tas?'filter:grayscale(.9) brightness(1.7)':'';
 sah.innerHTML='<img class="tam" src="'+D+alt+'.jpg" style="'+sol+'" alt=""><div class="kldr"><canvas width="360" height="360"></canvas></div><div class="kmr"><u></u></div>';
 const cv=sah.querySelector('canvas'),x=cv.getContext('2d'),mk=document.createElement('canvas');mk.width=mk.height=360;const mx=mk.getContext('2d'),u=sah.querySelector('.kmr u'),im=new Image();im.src=D+ust+'.jpg';
 const hc=new Set();/* izin üstündeki kareler */for(let r=0;r<10;r++)for(let k=0;k<3;k++)hc.add(r+'_'+k);const dol=new Set();let bit=false;
 const ciz=()=>{x.clearRect(0,0,360,360);x.globalCompositeOperation='source-over';if(im.complete&&im.naturalWidth)x.drawImage(im,0,0,360,360);x.globalCompositeOperation='destination-in';x.drawImage(mk,0,0);x.globalCompositeOperation='source-over'};im.onload=ciz;
 let p0=null;tut(e=>{if(bit)return;if(e.ev==='birak'){p0=null;return}const X=e.x*3.6,Y2=e.y*3.6,R=tas?38:44;const n=p0?Math.max(1,Math.ceil(Math.hypot(X-p0[0],Y2-p0[1])/12)):1;for(let k=1;k<=n;k++){const ax=p0?p0[0]+(X-p0[0])*k/n:X,ay=p0?p0[1]+(Y2-p0[1])*k/n:Y2,g=mx.createRadialGradient(ax,ay,R*.55,ax,ay,R);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');mx.fillStyle=g;mx.beginPath();mx.arc(ax,ay,R,0,7);mx.fill();
   for(let r=0;r<10;r++)for(let j=0;j<3;j++){const hx=(40+j*10)*3.6,hy=(12+r*8.4)*3.6;if(Math.hypot(hx-ax,hy-ay)<R*.8)dol.add(r+'_'+j)}}p0=[X,Y2];ciz();u.style.width=Math.min(100,dol.size/27*100)+'%';
   if(dol.size>=27){bit=true;birak();SFX.find();mx.fillStyle='#000';mx.fillRect(0,0,360,360);ciz();if(tas){q('.oty').textContent=T(M.ku);u.style.transition='none';u.style.width='0';void u.offsetWidth;u.style.transition='width 1.6s linear';u.style.width='100%';setTimeout(kaldir,1700)}else setTimeout(kaldir,450)}});
 const kaldir=()=>{if(!sc.isConnected||i!==1)return;sah.querySelector('.kmr').remove();yaz(M.ck);const k=sah.querySelector('.kldr');let y0=null,git=false;const cek=()=>{if(git)return;git=true;birak();SFX.sting();k.style.transition='';k.style.transform='translateY(-115%) rotate(-5deg)';setTimeout(()=>{if(!sc.isConnected)return;sah.innerHTML='<img class="tam" src="'+D+(tas?'kalip':'folyo')+'.jpg" alt="" style="animation:up .4s">';bitti(tas?M.r2c:M.r2t)},650)};
  tut(e=>{if(e.ev==='bas'){y0=e.y;k.style.transition='none'}else if(e.ev==='git'&&y0!=null){const d=Math.min(0,e.y-y0);k.style.transform='translateY('+d*.6+'%) rotate('+d*.05+'deg)';if(d<-28)cek()}else if(e.ev==='birak'&&!git){y0=null;k.style.transition='';k.style.transform=''}});dugme(M.kal,cek,'a')}}

/* 3) ölç */
function olc(){yaz(M.y3);const[ust,alt]=tas?[6.2,93.6]:[14,86.2],boy=BOY[num],oran=boy/(alt-ust);let y=58;
 sah.innerHTML='<img class="tam" src="'+D+(tas?'kalip':'folyo')+'.jpg" alt=""><div class="cet" style="top:2%;height:'+(alt-2)+'%"></div><div class="cz alt" style="top:'+alt+'%"></div><div class="cz ust"><b></b><i>↕</i></div>';
 const z=sah.querySelector('.cz.ust'),b=z.querySelector('b'),cet=sah.querySelector('.cet'),on=v=>v.toFixed(1).replace('.',LANG==='tr'?',':'.'),kc=()=>{cet.style.setProperty('--cm',(sah.clientHeight/oran/100)+'px')};kc();addEventListener('resize',()=>cet.isConnected&&setTimeout(kc,50));
 const koy=v=>{y=Math.max(3,Math.min(alt-8,v));z.style.top=y+'%';b.style.cssText=y<16?'bottom:auto;top:6px':'';b.textContent=on((alt-y)*oran)+' cm'};koy(y);let d=0;
 tut(e=>{if(e.ev==='bas'){d=Math.abs(e.y-y)<12?y-e.y:0;koy(e.y+d)}else if(e.ev==='git')koy(e.y+d)});sah._koy=koy;sah._uc=ust;
 dugme(M.olc,()=>{if(Math.abs(y-ust)>1.7){uyar(T(M.x3));if(hata>1)parla(50,ust);return}birak();koy(ust);SFX.find();uy.textContent='';c.innerHTML='<div class="num">'+[39,41,43].map(n=>'<button data-n="'+n+'">'+n+'<small>'+on(BOY[n])+' cm</small></button>').join('')+'</div>';yaz(M.y4);
  c.querySelectorAll('.num button').forEach(k=>k.onclick=()=>{if(+k.dataset.n!==num){k.style.opacity=.35;return uyar(T(M.x4))}bitti('Kaçan kişi '+num+' numara ayakkabı giyiyor.')})})}
ileri();[tas?'camur':'ahsap',tas?'alci':'folyo',tas?'kalip':'folyo'].forEach(k=>{new Image().src=D+k+'.jpg'})};

const _g=gen;gen=function(n,tc){const c=_g(n,tc),k=c.steps.findIndex(x=>x.t==='search'),ar=c.steps.find(x=>x.t==='arrest');if(k<0||!ar||!c.steps.some(x=>x.kind==='otopsi'))return c;c.steps.splice(k+1,0,{t:'olay',scene:c.steps[k].scene});return c};
YENI_ADIM.add('olay');
})();
