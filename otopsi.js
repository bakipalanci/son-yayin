/* ===== OTOPSİ: oyuncu kendisi yapar =====
   5 adım: ışıkla iz arama, ölüm saati, röntgende darbe yönü, tırnaktan örnek, kan grubu testi. Sonunda rapor çıkar.
   Doğru cevaplar bölümün kendi raporundan (rows) okunur; bölüm üretimine ve tohuma dokunulmaz.
   Görseller otopsi/ klasöründe: v0-v12 konu sırasıyla kurbanlar, el0/el1 el, xr0/xr1 röntgen (darbe solda), kart, aletler. */
(function(){
const D='otopsi/',W=a=>{DICT[a[0]]=a.slice(1);return a[0]};
IMG.otoda=D+'oda.jpg';
/* kurban resimleri: [şakak uzaklığı, şakak y, tırnak x, tırnak y, el sırtı x, el sırtı y, yaşlı eli] (yüzde) */
const YER=[[11,24,45,72,65,73,1],[11,23,45,74,67,75,0],[10,23,47,66,64,72,0],[9,23,46,66,62,73,0],[9,24,46,63,63,71,0],[10,22,46,66,65,71,0],[10,21,46,73,67,72,0],[10,23,47,66,63,73,0],[11,31,46,66,63,73,1],[9,25,46,66,63,73,0],[10,24,46,73,65,75,1],[10,23,46,70,63,75,0],[9,23,46,73,66,75,1]];
const TIRNAK=[[[18,46.5],[36,16.5],[52,10.5],[65,17],[77,31]],[[22.5,44.5],[39,17],[51,12.5],[62,17.5],[73,30.5]]];
const KIRIK=[[33.4,31.1],[27,44]];

const M={
 t1:W(['Işıkla iz ara','Search with the light','ابحث بالضوء','빛으로 흔적 찾기']),t2:W(['Ölüm saatini bul','Find the time of death','حدد ساعة الوفاة','사망 시각 찾기']),t3:W(['Röntgeni oku','Read the X-ray','اقرأ صورة الأشعة','엑스레이 읽기']),t4:W(['Tırnaktan örnek al','Take a nail sample','خذ عينة من الظفر','손톱에서 시료 채취']),t5:W(['Kan grubunu bul','Find the blood type','حدد فصيلة الدم','혈액형 찾기']),
 y1:W(['Mor ışığı gezdir. Üç iz bul.','Move the violet light. Find three marks.','حرّك الضوء البنفسجي. جد ثلاثة آثار.','보라색 빛을 움직여 흔적 세 개를 찾아라.']),
 y2:W(['Vücut saatte 1 °C soğur. Akrebi geri çevir, 37 °C olunca dur.','A body cools 1 °C per hour. Turn the hand back and stop at 37 °C.','يبرد الجسم درجة كل ساعة. أدر العقرب للخلف وتوقف عند 37.','시신은 한 시간에 1°C씩 식는다. 바늘을 뒤로 돌려 37°C에서 멈춰라.']),
 y3:W(['Darbe noktasına bas, çatlak boyunca sürükle.','Press on the impact point and drag along the crack.','اضغط على نقطة الضربة واسحب على طول الشق.','충격 지점을 누르고 금을 따라 끌어라.']),
 y4:W(['Altında kan olan tırnağı bul, çubukla sil.','Find the nail with blood under it and swab it.','جد الظفر الذي تحته دم وامسحه بالعود.','밑에 피가 있는 손톱을 찾아 면봉으로 닦아라.']),
 y4b:W(['Şimdi çubuğu tüpe bırak.','Now drop the swab into the tube.','الآن ضع العود في الأنبوب.','이제 면봉을 시험관에 넣어라.']),
 y5:W(['Her şişeyi kendi harfinin kuyusuna damlat.','Drip each bottle into the well with its letter.','قطّر كل زجاجة في الحفرة التي تحمل حرفها.','병마다 같은 글자의 칸에 떨어뜨려라.']),
 y5b:W(['A ya da B topaklandıysa grup odur. İkisi de düzse grup 0.','If A or B clumps, that is the type. If neither does, it is O.','إذا تكتل A أو B فهو الفصيلة. وإن لم يتكتل أي منهما فهي O.','A나 B가 뭉치면 그 혈액형이다. 둘 다 그대로면 O형이다.']),
 r1:W(['Kurban başına darbe almış ve kendini savunmuş.','The victim was hit on the head and fought back.','ضُرب الضحية على رأسه وقاوم.','피해자는 머리를 맞았고 저항했다.']),
 i1:W(['Şakakta darbe izi','Blow mark on the temple','أثر ضربة على الصدغ','관자놀이의 타격 흔적']),i2:W(['Tırnak altında kan','Blood under the nails','دم تحت الأظافر','손톱 밑의 피']),i3:W(['Elinde savunma izi','Defence mark on the hand','أثر دفاع على اليد','손의 방어흔']),
 gec:W(['Geç ⏭ (puansız)','Skip ⏭ (no points)','تخطَّ ⏭ (بلا نقاط)','건너뛰기 ⏭ (점수 없음)']),dev:'Devam ▸',
 ilk:W(['İlk kayıt','First record','أول قياس','첫 기록']),geri:W(['30 dk geri','30 min back','30 د للخلف','30분 뒤로']),ileri:W(['30 dk ileri','30 min forward','30 د للأمام','30분 앞으로']),bu:W(['Ölüm saati bu','This is the time','هذه ساعة الوفاة','이 시각이다']),
 az:W(['Daha 37 °C olmadı. Biraz daha geri git.','Not 37 °C yet. Go back a little more.','لم تبلغ 37 بعد. ارجع أكثر قليلاً.','아직 37°C가 아니다. 조금 더 뒤로.']),cok:W(['Fazla geri gittin. 37 °C olunca dur.','Too far back. Stop at 37 °C.','رجعت كثيراً. توقف عند 37.','너무 뒤로 갔다. 37°C에서 멈춰라.']),
 x1:W(['Önce koyu darbe noktasına bas.','Press on the dark impact point first.','اضغط أولاً على نقطة الضربة الداكنة.','먼저 어두운 충격 지점을 눌러라.']),x2:W(['Çatlak darbeden başlar, incelerek uzar. Onu izle.','The crack starts at the impact and thins out. Follow it.','يبدأ الشق من الضربة ثم يرقّ. اتبعه.','금은 충격 지점에서 시작해 가늘어진다. 따라가라.']),
 n1:W(['Bu tırnak temiz.','This nail is clean.','هذا الظفر نظيف.','이 손톱은 깨끗하다.']),b1:W(['Şişenin harfiyle kuyunun harfi aynı olmalı.','The letter on the bottle and the well must match.','يجب أن يتطابق حرف الزجاجة مع حرف الحفرة.','병과 칸의 글자가 같아야 한다.']),b2:W(['Kuyulara bir daha bak.','Look at the wells again.','انظر إلى الحفر مرة أخرى.','칸을 다시 보라.']),
 r4:W(['Tırnak altındaki kan tüpte. Şimdi laboratuvara.','The blood from under the nail is in the tube. Now to the lab.','الدم من تحت الظفر في الأنبوب. الآن إلى المختبر.','손톱 밑의 피를 시험관에 담았다. 이제 실험실로.']),
 sen:W(['Sen buldun ✔','You found it ✔','أنت وجدته ✔','당신이 찾음 ✔']),ekip:W(['Olay yeri ekibi','Crime scene team','فريق مسرح الجريمة','현장 감식반']),kam:W(['Kamera kaydı','Camera footage','تسجيل الكاميرا','카메라 영상']),
 oto:W(['Otopsi','Autopsy','التشريح','부검'])};

PAT.unshift([/^Dosya No: (SY-\d+) · Gizlidir$/,'File no: $1 · Confidential','رقم الملف: $1 · سري','사건 번호: $1 · 기밀']);
const st=document.createElement('style');st.textContent=`
#app .scr.oto{position:fixed;inset:0;z-index:60;padding:0!important;display:flex;flex-direction:column;gap:0;overflow:hidden;background:#0b1518;justify-content:flex-start;align-items:center}
#app .scr.oto>*{margin:0}#app .scr.oto .bg{filter:brightness(.42) blur(2px);animation:none}#app .scr.oto .shade{background:linear-gradient(#06121699,#061216e6)}
.oth{display:flex;align-items:center;gap:8px;width:100%;flex:none;padding:calc(8px + env(safe-area-inset-top)) 12px 8px;background:#10262cdd;color:#fff}
.oth h3{flex:1;min-width:0;font-size:18px;line-height:1.2;color:#ffd54f}
.oth button{background:#ffffff1a;border:1px solid #ffffff55;color:#fff;border-radius:20px;min-height:40px;padding:4px 14px;font:700 13px system-ui;cursor:pointer}
.otn{display:flex;gap:6px;width:100%;flex:none;padding:0 12px 8px;background:#10262cdd}
.otn i{flex:1;height:6px;border-radius:4px;background:#ffffff26}.otn i.ok{background:#3ddc84}.otn i.on{background:#ffd54f}
.ots{container-type:size;position:relative;flex:none;overflow:hidden;background:#071013;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:pointer;box-shadow:0 6px 24px #000a}
.ots img{-webkit-user-drag:none;pointer-events:none;user-select:none}
.ots .tam{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}
.otp{flex:1 1 auto;width:100%;max-width:620px;min-height:0;overflow-y:auto;display:flex;flex-direction:column;justify-content:safe center;gap:12px;padding:14px 14px calc(14px + env(safe-area-inset-bottom));color:#fff}
.oty{font-size:18px;line-height:1.35;font-weight:700;text-align:center;text-wrap:balance}:lang(ko) .oty,:lang(ko) .otz,:lang(ko) .oth h3{word-break:keep-all}
.otu{min-height:1.3em;text-align:center;color:#ffb4a8;font-size:15px;font-weight:600}.otu:empty{display:none}
.otl{display:flex;flex-direction:column;gap:8px}.otl span{display:flex;gap:10px;align-items:center;background:#ffffff14;border:1px solid #ffffff22;border-radius:12px;padding:10px 12px;font-size:16px;font-weight:600;color:#b9cdd2}
.otl span::before{content:'?';width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#ffffff1f;font-weight:800;flex:none}
.otl span.ok{background:#17402a;border-color:#2e9e57;color:#d7ffe5}.otl span.ok::before{content:'✔';background:#2e9e57;color:#fff}
.otz{background:#17402a;border:2px solid #3ddc84;color:#e6fff0;border-radius:14px;padding:13px;font-size:17px;line-height:1.35;font-weight:700;text-align:center;animation:up .3s}
.otb{background:#d6293f;color:#fff;border:0;border-radius:14px;min-height:54px;padding:10px 14px;font:800 18px system-ui;cursor:pointer;width:100%;flex:none}
.otb.a{background:#28434c;font-size:16px}.otk{display:flex;gap:10px}.otk>*{flex:1 1 0;min-width:0}
.sal{animation:shake .3s}
/* 1 ışık */
.oto .loz{filter:brightness(.3) saturate(.6)}
.isik{position:absolute;inset:0;-webkit-mask-image:radial-gradient(circle var(--r) at var(--x) var(--y),#000 62%,transparent 100%);mask-image:radial-gradient(circle var(--r) at var(--x) var(--y),#000 62%,transparent 100%)}
.isik img{filter:brightness(.8) saturate(.7)}.isik::after{content:'';position:absolute;inset:0;background:#5a2bff;mix-blend-mode:hard-light;opacity:.42}
.isik b{position:absolute;transform:translate(-50%,-50%);z-index:2;pointer-events:none;mix-blend-mode:screen}
.isik .k0{width:11%;height:9%;border-radius:45% 55% 60% 40%;background:radial-gradient(#d9fff2 0,#38ffd0 35%,#0ac9a855 62%,transparent 75%);filter:blur(1px)}
.isik .k1{width:9%;height:8%;background:radial-gradient(circle at 25% 20%,#fff6b0 0 9%,#ffc94055 16%,transparent 24%),radial-gradient(circle at 70% 45%,#fff6b0 0 9%,#ffc94055 16%,transparent 24%),radial-gradient(circle at 40% 78%,#fff6b0 0 9%,#ffc94055 16%,transparent 24%)}
.isik .k2{width:10%;height:7%;border-radius:50%;background:radial-gradient(#ff9df5 0,#ff5fe0 30%,#c02bff66 60%,transparent 74%);filter:blur(1px)}
.fnr{position:absolute;width:15%;transform:translate(-50%,0);z-index:4;pointer-events:none;filter:drop-shadow(0 6px 8px #000b)}
.oto .circ{width:16%;height:16%;z-index:5}.oto .ring{z-index:5}
/* 2 saat */
.oto .sis{filter:brightness(.38) saturate(.7) blur(3px)}
.kdr{position:absolute;left:62%;top:50%;width:66%;transform:translate(-50%,-50%);filter:drop-shadow(0 10px 18px #000a)}
.drc{position:absolute;left:5%;top:14%;width:18%;height:72%}
.drc text{font:800 15px system-ui}
.sdg{position:absolute;left:62%;bottom:2%;transform:translateX(-50%);background:#06121688;border-radius:10px;padding:1px 12px;font:800 20px/1.35 system-ui;color:#fff;font-variant-numeric:tabular-nums;white-space:nowrap}
.otd{display:flex;justify-content:center;gap:14px;font:700 16px system-ui;color:#cfe3e8}.otd b{color:#fff;font-variant-numeric:tabular-nums}
/* 3 röntgen */
.xr{animation:tara 1.1s ease-out both}@keyframes tara{from{clip-path:inset(0 0 100% 0);filter:brightness(2.2)}to{clip-path:inset(0);filter:none}}
.ots svg.ok_{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4}
/* 4 tırnak */
.lek{position:absolute;transform:translate(-50%,-50%);width:4.4%;height:3.4%;border-radius:50%;border:solid transparent;border-width:0;border-top:clamp(3px,.95cqw,6px) solid #6b0f16;opacity:.9;filter:blur(.7px);pointer-events:none;transition:opacity .2s}
.cbk{position:absolute;height:46%;transform-origin:50% 6%;transform:translate(-50%,-6%) rotate(24deg);z-index:6;pointer-events:none;filter:drop-shadow(6px 8px 5px #0008)}
.cbk img{height:100%;display:block}.cbk u{position:absolute;left:8%;right:8%;top:1%;height:13%;border-radius:50%;background:#9c1522;opacity:0;filter:blur(1px);mix-blend-mode:multiply}
.hlk{position:absolute;width:15%;aspect-ratio:1;transform:translate(-50%,-50%) rotate(-90deg);z-index:5;pointer-events:none}
.hlk circle{fill:none;stroke:#3ddc84;stroke-width:8;stroke-linecap:round;stroke-dasharray:264;stroke-dashoffset:264}
.tup{position:absolute;right:3%;bottom:4%;height:52%;z-index:4;opacity:0;transform:translateY(20%);transition:all .4s;pointer-events:none;filter:drop-shadow(4px 8px 6px #0007)}
.tup.on{opacity:1;transform:none;animation:tpar 1s infinite alternate}@keyframes tpar{to{filter:drop-shadow(0 0 14px #ffd54f)}}.tup.dol{animation:none}
/* 5 kan */
.ots canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.krt{position:absolute;top:35.4%;transform:translate(-50%,-50%);font:900 22px system-ui;color:#33474d;pointer-events:none}
.sis5{display:flex;gap:8px}.sis5 button{flex:1 1 0;min-width:0;background:#ffffff14;border:2px solid #ffffff33;border-radius:14px;padding:8px 2px 6px;color:#fff;font:800 16px system-ui;cursor:grab;touch-action:none;display:flex;flex-direction:column;align-items:center;gap:4px}
.sis5 img{height:clamp(64px,13vh,112px);pointer-events:none}.sis5 button.bos{opacity:.35;pointer-events:none}
.scan{position:fixed;height:96px;z-index:300;pointer-events:none;transform:translate(-50%,-70%) rotate(165deg);filter:drop-shadow(0 6px 8px #0009)}
@media (orientation:landscape){
 #app .scr.oto{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr)}
 #app .scr.oto .bg,#app .scr.oto .shade{grid-area:1/1/-1/-1}
 .oth,.otn{grid-column:1/-1}.oth{padding:calc(4px + env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 4px max(12px,env(safe-area-inset-left))}.oth h3{font-size:16px}.oth button{min-height:36px}
 .ots{grid-row:3;grid-column:1;margin-inline-start:max(8px,env(safe-area-inset-left))!important}.otp{grid-row:3;grid-column:2;height:100%;justify-content:safe center;padding:8px 14px;gap:8px;margin:auto!important}
 .oty{font-size:16px}.otl span{padding:6px 10px;font-size:14px}.otb{min-height:46px;font-size:16px}.otz{font-size:15px;padding:9px}
}
.scr>.labdoc{max-width:100%}
.labdoc.ot .lrow i.sen{color:#15803d!important;font-weight:800;font-size:12px}
.labdoc.ot .lrow{animation:up .35s both}`;document.head.appendChild(st);

const clamp_=(v,a,b)=>Math.max(a,Math.min(b,v)),yuk=k=>{const i=new Image();i.src=D+k};
const ham=()=>{const c=CH[chI];return c&&c.steps.find(x=>x.kind==='otopsi')};
function veri(s){const r=ham()||s;if(!r.rows||r.rows.length!==5||typeof VAKA==='undefined')return null;
 const k=VAKA.V.findIndex(v=>r.sub.startsWith(v.k+' · ')),kan=/(A|B|0)\+/.exec(r.rows[2][1]);if(k<0||!YER[k]||!kan)return null;
 const n=Math.abs((r.n||100)-100),aksam=/20\.00/.test(r.rows[0][1]);
 return{k,n,kan:kan[0],sol:/^Soldan/.test(r.rows[1][1]),aksam,yasli:YER[k][6],xr:n%2,tir:[1,3,2,4][n%4],
  bas:k===5?12:8,                       /* ilk ölçüm saati; tekne sahibi öğleye doğru bulundu */
  olum:(aksam?-3:0)+[0,-.5,.5][n%3]}}   /* gece yarısına göre ölüm saati */

const _cine=STEP.cine;STEP.cine=function(s){_cine(s);const v=ham()&&veri(ham());if(v)setTimeout(()=>['v'+v.k+'.jpg','uv.png','oda.jpg','xr'+v.xr+'.jpg','el'+v.yasli+'.jpg','cubuk.png','tup.png','kart.jpg','sa.png','sb.png','sd.png'].forEach(yuk),2500)};

const _lab=STEP.lab;STEP.lab=function(s){const v=s.kind==='otopsi'&&veri(s);if(!v)return _lab(s);otopsi(s,v)};

function otopsi(s,v){hush();const sira=[isik,saat,rontgen,tirnak,kan],ad=[M.t1,M.t2,M.t3,M.t4,M.t5];let i=-1,temiz=null;
const sc=screen('otoda','<div class="oth"><h3></h3><button class="otg">'+M.gec+'</button></div><div class="otn">'+'<i></i>'.repeat(5)+'</div><div class="ots" dir="ltr"></div><div class="otp"><p class="oty"></p><div class="otc"></div><p class="otu" aria-live="polite"></p></div>','oto');
const q=x=>sc.querySelector(x),sah=q('.ots'),c=q('.otc'),uy=q('.otu');
/* sahne her zaman karedir ve ekrana sığar */
const lay=()=>{if(!sc.isConnected)return removeEventListener('resize',lay);const W=innerWidth,H=innerHeight,ust=q('.oth').offsetHeight+q('.otn').offsetHeight,k=H>W?Math.min(W,H-ust-(H<720?276:230)):Math.min(H-ust-10,W*.6);sah.style.width=sah.style.height=Math.max(180,Math.round(k))+'px';sah.dispatchEvent(new Event('olc'))};
addEventListener('resize',lay);
const uyar=t=>{uy.textContent=t;SFX.bad();sah.classList.remove('sal');void sah.offsetWidth;sah.classList.add('sal')};
const yaz=t=>{q('.oty').textContent=t;say(t,'anlat')};
/* dokunma: yüzde olarak konum verir; parmakta araç biraz yukarıda durur */
const tut=(f)=>{let bas=false;const ver=(e,ev)=>{const r=sah.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;f({x,y,ev,kay:e.pointerType==='touch'?100*46/r.height:0,bas})};
 sah.onpointerdown=e=>{e.preventDefault();bas=true;try{sah.setPointerCapture(e.pointerId)}catch(_){}ver(e,'bas')};sah.onpointermove=e=>ver(e,'git');sah.onpointerup=sah.onpointercancel=e=>{if(!bas)return;bas=false;ver(e,'birak')}};
const bekle=(sn,f)=>{const z=setInterval(()=>{if(!sc.isConnected||z!==temiz)return clearInterval(z);f()},sn*1000);clearInterval(temiz);temiz=z};
const parla=(x,y)=>{sah.querySelectorAll('.ring').forEach(r=>r.remove());const h=el('<div class="ring" style="left:'+x+'%;top:'+y+'%"></div>');sah.appendChild(h);setTimeout(()=>h.remove(),2600)};
const bitti=t=>{clearInterval(temiz);temiz=null;sah.onpointerdown=sah.onpointermove=sah.onpointerup=sah.onpointercancel=null;uy.textContent='';q('.oty').textContent='';q('.otn').children[i].className='ok';SFX.win();if(navigator.vibrate)try{navigator.vibrate([40,40,90])}catch(e){}
 c.innerHTML='<div class="otz"></div>';c.firstChild.textContent=t;say(t,'anlat');const b=el('<button class="otb" style="margin-top:12px">'+M.dev+'</button>');b.onclick=ileri;c.appendChild(b)};
const ileri=()=>{i++;if(i>=5)return kapat(true);[...q('.otn').children].forEach((x,k)=>x.className=k<i?'ok':k===i?'on':'');q('.oth h3').textContent=ad[i];sah.innerHTML='';c.innerHTML='';uy.textContent='';sah.classList.remove('sal');sira[i]();lay()};
const kapat=puan=>{clearInterval(temiz);removeEventListener('resize',lay);hush();rapor(s,puan)};
q('.otg').onclick=()=>kapat(false);

/* 1) ışıkla iz arama */
function isik(){yaz(M.y1);const y=YER[v.k],iz=[[50+(v.sol?-1:1)*y[0],y[1],M.i1],[y[2],y[3],M.i2],[y[4],y[5],M.i3]],var_=[0,0,0];
 sah.innerHTML='<img class="tam loz" src="'+D+'v'+v.k+'.jpg" alt=""><div class="isik"><img class="tam" src="'+D+'v'+v.k+'.jpg" alt="">'+iz.map((p,k)=>'<b class="k'+k+'" style="left:'+p[0]+'%;top:'+p[1]+'%"></b>').join('')+'</div><img class="fnr" src="'+D+'uv.png" alt="">';
 const is=sah.querySelector('.isik'),fn=sah.querySelector('.fnr');c.innerHTML='<div class="otl">'+iz.map(p=>'<span></span>').join('')+'</div>';const li=[...c.querySelectorAll('span')];li.forEach(l=>l.textContent='…');
 let sx=74,sy=50,ic=-1,t0=0;const koy=(x,y2)=>{sx=clamp_(x,0,100);sy=clamp_(y2,0,100);is.style.setProperty('--x',sx+'%');is.style.setProperty('--y',sy+'%');fn.style.left=sx+'%';fn.style.top=(sy+11)+'%'};
 is.style.setProperty('--r',Math.round((sah.clientWidth||360)*.17)+'px');sah.addEventListener('olc',()=>is.isConnected&&is.style.setProperty('--r',Math.round(sah.clientWidth*.17)+'px'));koy(sx,sy);
 const al=k=>{if(var_[k])return;var_[k]=1;shutter();const p=iz[k];const g=el('<svg class="circ" viewBox="0 0 96 96" style="left:'+p[0]+'%;top:'+p[1]+'%"><circle cx="48" cy="48" r="42"/></svg>');sah.appendChild(g);const f=el('<div class="fx"></div>');sah.appendChild(f);setTimeout(()=>f.remove(),600);SFX.find();li[k].textContent=p[2];li[k].className='ok';
  bekle(9,ipucu);if(var_.every(Boolean)){is.style.webkitMaskImage=is.style.maskImage='none';is.style.opacity=.55;fn.remove();clearInterval(temiz);temiz=null;setTimeout(()=>sc.isConnected&&i===0&&bitti(M.r1),900)}};
 const ipucu=()=>{const k=var_.findIndex(x=>!x);if(k>=0)parla(iz[k][0],iz[k][1])};bekle(9,ipucu);
 const yakin=(x,y2,r)=>iz.findIndex((p,k)=>!var_[k]&&Math.hypot(p[0]-x,p[1]-y2)<r);
 tut(e=>{if(e.ev==='git'&&e.kay&&!e.bas)return;if(var_.every(Boolean))return;if(e.ev==='bas'){const k=yakin(e.x,e.y,6);if(k>=0){koy(iz[k][0],iz[k][1]);return al(k)}}koy(e.x,e.y-e.kay);const k=yakin(sx,sy,6.5),t=Date.now();if(k!==ic){ic=k;t0=t}if(k>=0&&(t-t0>260||e.ev==='birak'))al(k);else if(k>=0)setTimeout(()=>{if(ic===k&&!var_[k]&&yakin(sx,sy,6.5)===k)al(k)},300)})}

/* 2) ölüm saati */
function saat(){yaz(M.y2);const hedef=v.bas-v.olum,T0=37-hedef;let h=0,acc=0,son=null;const say2=x=>{x=(x%24+24)%24;const a=Math.floor(x+1e-6),b=Math.round((x-a)*60);return String(a).padStart(2,'0')+(LANG==='tr'?'.':':')+String(b).padStart(2,'0')},der=t=>t.toFixed(1).replace('.',LANG==='tr'?',':'.');
 let cz='';for(let k=0;k<60;k++)cz+='<line x1="100" y1="'+(k%5?13:12)+'" x2="100" y2="'+(k%5?17:23)+'" stroke="'+(k%5?'#7d9299':'#1c2b30')+'" stroke-width="'+(k%5?1:3)+'" transform="rotate('+k*6+' 100 100)"/>';for(let k=1;k<=12;k++){const a=k*Math.PI/6;cz+='<text x="'+(100+68*Math.sin(a)).toFixed(1)+'" y="'+(100-68*Math.cos(a)+6.5).toFixed(1)+'" text-anchor="middle" style="font:800 18px system-ui" fill="#1c2b30">'+k+'</text>'}
 sah.innerHTML='<img class="tam sis" src="'+D+'v'+v.k+'.jpg" alt=""><svg class="drc" viewBox="0 0 50 200"><rect x="17" y="6" width="16" height="160" rx="8" fill="#f3fafb"/><circle cx="25" cy="176" r="19" fill="#f3fafb"/><circle class="top" cx="25" cy="176" r="14"/><rect class="civ" x="21" width="8" rx="2"/><line x1="12" x2="38" y1="38" y2="38" stroke="#3ddc84" stroke-width="3"/><text x="25" y="31" text-anchor="middle" fill="#0b5c31" style="font-size:12px">37</text></svg><svg class="kdr" viewBox="0 0 200 200"><defs><radialGradient id="okd"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe9ec"/></radialGradient></defs><circle cx="100" cy="100" r="98" fill="#8b5a2b"/><circle cx="100" cy="100" r="92" fill="#c58a4a"/><circle cx="100" cy="100" r="88" fill="url(#okd)"/>'+cz+'<g class="yel"><rect x="97" y="30" width="6" height="78" rx="3" fill="#40565d"/></g><g class="akr"><path d="M94 108 L94 62 L88 62 L100 42 L112 62 L106 62 L106 108 Z" fill="#d6293f"/></g><circle cx="100" cy="100" r="7" fill="#1c2b30"/></svg><div class="sdg" dir="ltr"></div>';
 c.innerHTML='<div class="otd"><span><span>'+M.ilk+'</span>: <b dir="ltr">'+say2(v.bas)+' · '+der(T0)+' °C</b></span></div><div class="otk" style="margin:12px 0"><button class="otb a">⟲ <span>'+M.geri+'</span></button><button class="otb a">⟳ <span>'+M.ileri+'</span></button></div><button class="otb tm">'+M.bu+'</button>';
 const g=x=>sah.querySelector(x);const ciz=()=>{const t=v.bas-h,T=T0+h;g('.akr').setAttribute('transform','rotate('+t*30+' 100 100)');g('.yel').setAttribute('transform','rotate('+t*360+' 100 100)');const y=38+(37-T)*9.2,cy=clamp_(y,12,160),renk=T>=36.9?'#e0263c':T>33?'#f08a24':'#2f8fe0';g('.civ').setAttribute('y',cy);g('.civ').setAttribute('height',176-cy);g('.civ').setAttribute('fill',renk);g('.top').setAttribute('fill',renk);g('.sdg').textContent=say2(t)+' · '+der(T)+' °C'};ciz();
 const ayar=x=>{const e=h;h=clamp_(Math.round(x*2)/2,0,14);if(h!==e){tone(900,.03,'square',.03);uy.textContent='';ciz()}};
 const b=c.querySelectorAll('.otb');b[0].onclick=()=>{ayar(h+.5);acc=h};b[1].onclick=()=>{ayar(h-.5);acc=h};b[2].onclick=()=>{const T=T0+h;if(Math.abs(T-37)<.3)bitti(s.rows[0][1]);else uyar(T<37?M.az:M.cok)};
 tut(e=>{const a=Math.atan2(e.y-50,e.x-62)*180/Math.PI;if(e.ev==='bas'){son=a;acc=h;return}if(!e.bas||son==null){if(e.ev==='birak')son=null;return}let d=a-son;if(d>180)d-=360;if(d<-180)d+=360;son=a;acc=clamp_(acc-d/30,0,14);ayar(acc)});
 bekle(14,()=>{const x=c.querySelector('.a');if(x){x.classList.add('hint_');x.animate&&x.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:500,iterations:3})}})}

/* 3) röntgen: darbenin yönü */
function rontgen(){yaz(M.y3);const k=KIRIK[v.xr],px=v.sol?k[0]:100-k[0],py=k[1],yon=v.sol?1:-1;
 sah.innerHTML='<img class="tam xr" src="'+D+'xr'+v.xr+'.jpg" alt=""'+(v.sol?'':' style="transform:scaleX(-1)"')+'><svg class="ok_" viewBox="0 0 100 100"></svg>';const sv=sah.querySelector('svg');let b=null;
 const ok=(x,y,r)=>{const a=Math.atan2(y-py,x-px),u=4.5;sv.innerHTML='<circle cx="'+px+'" cy="'+py+'" r="3.2" fill="none" stroke="'+r+'" stroke-width="1.2"/><line x1="'+px+'" y1="'+py+'" x2="'+x+'" y2="'+y+'" stroke="'+r+'" stroke-width="1.8" stroke-linecap="round"/><path d="M'+x+' '+y+' L'+(x-u*Math.cos(a-.5))+' '+(y-u*Math.sin(a-.5))+' M'+x+' '+y+' L'+(x-u*Math.cos(a+.5))+' '+(y-u*Math.sin(a+.5))+'" stroke="'+r+'" stroke-width="1.8" stroke-linecap="round" fill="none"/>'};
 tut(e=>{if(e.ev==='bas'){uy.textContent='';b=Math.hypot(e.x-px,e.y-py)<11;if(b){SFX.tap();ok(e.x,e.y,'#ffd54f')}else uyar(M.x1);return}if(!b)return;if(e.ev==='git')return ok(e.x,e.y,'#ffd54f');b=null;const dx=(e.x-px)*yon,dy=Math.abs(e.y-py);if(dx>=11&&dy<=dx*1.5){ok(e.x,e.y,'#3ddc84');bitti(s.rows[1][1])}else{sv.innerHTML='';if(Math.hypot(dx,dy)<5){uy.textContent='';parla(px,py)}else uyar(M.x2)}});
 bekle(9,()=>{parla(px,py)})}

/* 4) tırnaktan örnek */
function tirnak(){yaz(M.y4);const T=TIRNAK[v.yasli],h=T[v.tir];let p=0,al=false,lx=null,ly=null,son=0;
 sah.innerHTML='<img class="tam" src="'+D+'el'+v.yasli+'.jpg" alt=""><i class="lek" style="left:'+h[0]+'%;top:'+(h[1]-.1)+'%"></i><svg class="hlk" viewBox="0 0 96 96" style="left:'+h[0]+'%;top:'+h[1]+'%"><circle cx="48" cy="48" r="42"/></svg><img class="tup" src="'+D+'tup.png" alt=""><div class="cbk"><img src="'+D+'cubuk.png" alt=""><u></u></div>';
 const cb=sah.querySelector('.cbk'),tp=sah.querySelector('.tup'),lk=sah.querySelector('.lek'),hl=sah.querySelector('.hlk circle');const koy=(x,y)=>{cb.style.left=x+'%';cb.style.top=y+'%'};koy(86,42);c.innerHTML='';
 const art=n=>{p=Math.min(100,p+n);hl.style.strokeDashoffset=264*(1-p/100);lk.style.opacity=1-p/110;cb.querySelector('u').style.opacity=p/110;if(p>=100&&!al){al=true;SFX.find();hl.parentNode.style.display='none';tp.classList.add('on');uy.textContent='';yaz(M.y4b)}};
 const tupte=(x,y)=>x>78&&y>40;
 const birak=()=>{if(!al||tp.classList.contains('dol'))return;tp.classList.add('dol');cb.style.transition='all .35s';cb.style.transform='translate(-50%,-6%) rotate(180deg)';cb.style.zIndex=3;cb.style.height='40%';koy(97-100*tp.clientWidth/sah.clientWidth/2,88);tone(1200,.08,'sine',.06);setTimeout(()=>sc.isConnected&&i===3&&bitti(M.r4),650)};
 tut(e=>{if(tp.classList.contains('dol'))return;if(e.ev==='git'&&e.kay&&!e.bas)return;const x=e.x,y=e.y-(e.ev==='bas'?0:e.kay*.6);koy(clamp_(x,2,98),clamp_(y,2,98));
  if(al){if((e.bas||e.ev==='bas')&&(tupte(x,y)||tupte(e.x,e.y)))birak();return}
  const r=Math.hypot(x-h[0],(y-h[1]+1.5)*.8);if(e.ev==='bas'){lx=x;ly=y;if(r<6.5)art(34)}else if(e.bas&&lx!=null){const d=Math.hypot(x-lx,y-ly);lx=x;ly=y;if(r<6.5)art(Math.min(d*1.6,8))}
  if((e.ev==='bas'||e.bas)&&r>=6.5){const o=T.findIndex((t,k)=>k!==v.tir&&Math.hypot(x-t[0],y-t[1])<5);if(o>=0&&Date.now()-son>1500){son=Date.now();uy.textContent=M.n1;tone(200,.12,'triangle',.05)}}});
 bekle(9,()=>{if(!al)parla(h[0],h[1]);else parla(88,68)})}

/* 5) kan grubu testi */
function kan(){yaz(M.y5);const H='ABD',X=[23.9,49.9,76.3],Y=50,R=9.4,top=[v.kan==='A+',v.kan==='B+',true],t=[0,0,0],rs=rng(v.n*17+5),pul=X.map(()=>Array.from({length:46},()=>{const a=rs()*6.283,d=Math.sqrt(rs());return[Math.cos(a)*d,Math.sin(a)*d,.05+rs()*.1,rs()]}));let dol=0,bas=Date.now();
 sah.innerHTML='<img class="tam" src="'+D+'kart.jpg" alt="">'+X.map((x,k)=>'<b class="krt" style="left:'+x+'%">'+H[k]+'</b>').join('')+'<canvas></canvas>';const cv=sah.querySelector('canvas'),cx=cv.getContext('2d');
 c.innerHTML='<div class="sis5" dir="ltr">'+['sa','sb','sd'].map((f,k)=>'<button data-k="'+k+'" aria-label="Anti-'+H[k]+'"><img src="'+D+f+'.png" alt=""><span>'+H[k]+'</span></button>').join('')+'</div>';
 const ciz=()=>{if(!cv.isConnected)return;const N=Math.round((sah.clientWidth||360)*Math.min(2,devicePixelRatio||1));if(cv.width!==N)cv.width=cv.height=N;cx.clearRect(0,0,N,N);const u=N/100;
  X.forEach((x,k)=>{const g=clamp_((Date.now()-bas-k*260)/420,0,1);if(!g)return;const z=t[k]?clamp_((Date.now()-t[k]-350)/1500,0,1):0,r=R*u*(.5*g+.36*z),X0=x*u,Y0=Y*u;cx.save();cx.translate(X0,Y0);
   const f=cx.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);if(top[k]&&z>0){const s1=1-z*.75;f.addColorStop(0,'rgba(222,'+Math.round(70+110*z)+','+Math.round(70+100*z)+','+(.55+.4*s1)+')');f.addColorStop(1,'rgba(190,'+Math.round(25+90*z)+','+Math.round(35+80*z)+','+(.6+.35*s1)+')')}else{f.addColorStop(0,'#b81d2e');f.addColorStop(.8,'#a31525');f.addColorStop(1,'#7f0d1a')}
   cx.fillStyle=f;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();
   if(top[k]&&z>0)for(const p of pul[k]){cx.globalAlpha=z;cx.fillStyle=p[3]>.5?'#7d0a17':'#a01526';cx.beginPath();const pr=p[2]*r*(1+z*.35);cx.ellipse(p[0]*r*.86,p[1]*r*.86,pr,pr*(.65+p[3]*.4),p[3]*6,0,7);cx.fill()}
   cx.globalAlpha=.28;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(-r*.45,-r*.55,r*.13,r*.06,-.6,0,7);cx.fill();cx.restore()});requestAnimationFrame(ciz)};ciz();
 const damla=(k,b)=>{if(t[k])return;t[k]=Date.now();b.classList.add('bos');tone(700,.07,'sine',.08);tone(420,.1,'sine',.06,.12);uy.textContent='';const d=el('<i style="position:absolute;left:'+X[k]+'%;top:26%;width:3.4%;height:4.6%;border-radius:50% 50% 50% 50%/65% 65% 40% 40%;transform:translate(-50%,-50%);background:'+['#3da5e8','#f2d21b','#e9f2f4'][k]+';box-shadow:inset -2px -2px 3px #0003"></i>');sah.appendChild(d);d.animate?d.animate([{top:'26%'},{top:'50%'}],{duration:350,easing:'ease-in'}).onfinish=()=>d.remove():d.remove();if(++dol===3){clearInterval(temiz);temiz=null;setTimeout(()=>sc.isConnected&&i===4&&sor(),2000)}};
 c.querySelectorAll('button').forEach(b=>{const k=+b.dataset.k;let g=null,x0,y0,oyn=false,gecti=0;b.onpointerdown=e=>{x0=e.clientX;y0=e.clientY;oyn=false;try{b.setPointerCapture(e.pointerId)}catch(_){}};
  b.onpointermove=e=>{if(x0==null)return;if(!oyn&&Math.hypot(e.clientX-x0,e.clientY-y0)>10){oyn=true;g=b.querySelector('img').cloneNode();g.className='scan';document.body.appendChild(g)}if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'}};
  b.onpointerup=e=>{x0=null;if(!oyn)return;gecti=Date.now();g&&g.remove();g=null;const r=sah.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(y<18||y>82)return;const w=X.findIndex(a=>Math.abs(a-x)<13);if(w<0)return;w===k?damla(k,b):uyar(M.b1)};b.onpointercancel=()=>{x0=null;g&&g.remove();g=null};
  b.onclick=()=>{if(Date.now()-gecti>300)damla(k,b)}});
 const sor=()=>{yaz(M.y5b);c.innerHTML='<div class="otk" dir="ltr"></div>';['A+','B+','0+'].forEach(o=>{const b=el('<button class="otb a" style="font-size:24px">'+(LANG==='tr'?o:o.replace('0','O'))+'</button>');b.onclick=()=>{if(o===v.kan)return bitti(s.rows[2][1]);b.disabled=true;b.style.opacity=.35;uyar(M.b2)};c.firstChild.appendChild(b)})};
 bekle(9,()=>{const k=t.findIndex(x=>!x);if(k>=0)parla(X[k],Y)})}
ileri()}

/* rapor: bulunanlar bir arada */
function rapor(s,puan){const kim=[M.sen,M.sen,M.sen,M.ekip,M.kam];
const sc=screen(s.bg||'studio','<div class="labdoc ot"><div class="lhd"><b>ADLİ TIP KURUMU</b><small>Dosya No: SY-'+(1000+(s.n||7))+' · Gizlidir</small></div><h3>'+s.title+'</h3><p class="lsub">'+s.sub+'</p><div class="lrows">'+s.rows.map((r,k)=>'<div class="lrow ok" style="animation-delay:'+k*.16+'s"><div class="lq"><span>'+r[0]+'</span>'+(puan||k>2?'<i'+(k<3?' class="sen"':'')+'>'+kim[k]+'</i>':'')+'</div><div class="lres">'+r[1]+'</div></div>').join('')+'</div><p class="lnote">'+s.note+'</p><div class="lstamp">'+(s.stamp||'ONAYLANDI')+'</div><div class="lfoot"><button class="btn lgo">Devam ▸</button></div></div>');
if(puan){SFX.win();if(s.g||s.a||s.r)score({g:s.g,a:s.a,r:s.r})}say(s.note,'anlat');sc.querySelector('.lgo').onclick=()=>{hush();next()}}
})();
