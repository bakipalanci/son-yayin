/* ===== TEMA, HAREKET, HARİTA, SESLER ===== */
(function(){const css=document.createElement('style');css.textContent=`
#wrap{background:#140f33}
.shade{background:linear-gradient(#1a0f4a22 25%,#140b38f5 86%)}
.dlg,.found,.panel,.logo{background:linear-gradient(160deg,#2b2370f2,#171246f5);border:2px solid #8d7bff66;border-radius:24px;box-shadow:0 14px 40px #0009,inset 0 1px 0 #ffffff30}
.btn{background:linear-gradient(#ff6a7f,#e3274a);border-radius:18px;box-shadow:0 5px 0 #8f1230,0 10px 22px #0007;text-shadow:0 1px 2px #0006;margin-bottom:5px;transition:transform .08s,box-shadow .08s}
.btn:active{transform:translateY(4px);box-shadow:0 1px 0 #8f1230}
.btn.alt{background:linear-gradient(#6c6cf0,#4340b8);box-shadow:0 5px 0 #262371}
.opt{background:linear-gradient(#352d86,#262065);border:2px solid #8d7bff77;border-radius:16px;box-shadow:0 4px 0 #151043;animation:slide .35s both}
.opt:nth-child(2){animation-delay:.07s}.opt:nth-child(3){animation-delay:.14s}.opt:nth-child(4){animation-delay:.21s}
.opt:active{transform:translateY(3px);box-shadow:0 1px 0 #151043}
@keyframes slide{from{opacity:0;translate:40px 0}}
.mini{background:#2c2575cc;border:2px solid #a597ff88;border-radius:22px;font-weight:800}
.av{width:62px;height:62px;border:3px solid #ffd54f;box-shadow:0 0 14px #ffd54f66;background-size:cover!important;background-position:50% 15%!important}
.dlg b{color:#ffd54f;font-size:17px}
#hud{background:linear-gradient(#120a35f0,#120a3500)}#hud button{background:#2c2575;border:2px solid #a597ff66}
.talk>.bg{animation:breath 6s ease-in-out infinite!important;transform-origin:50% 90%}
@keyframes breath{0%,100%{transform:scale(1.02)}50%{transform:scale(1.07) translateY(-5px)}}
.scr{animation:scin .3s}@keyframes scin{from{opacity:.2;filter:brightness(2)}}
.found .big{animation:pop .6s cubic-bezier(.2,1.8,.4,1),float 2.4s .6s ease-in-out infinite}
@keyframes pop{from{transform:scale(0) rotate(-40deg)}}@keyframes float{50%{translate:0 -9px}}
.toast{background:linear-gradient(#ffe27a,#ffb52e);color:#3b1d00;font-size:15px;box-shadow:0 6px 18px #0008}
.dust{position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden}.dust i{position:absolute;bottom:-20px;border-radius:50%;background:#ffe9a8;opacity:.25;filter:blur(1px);animation:rise linear infinite}
@keyframes rise{to{transform:translate(30px,-110vh)}}
.konf{position:absolute;top:-14px;width:9px;height:15px;z-index:40;pointer-events:none;animation:fall linear forwards}@keyframes fall{to{transform:translate(var(--x),105vh) rotate(720deg)}}
.logo h1{background:linear-gradient(#ffe27a,#ff4d63);-webkit-background-clip:text;background-clip:text;color:transparent;font-size:50px;filter:drop-shadow(0 4px 0 #3a0b2a);animation:float 3s ease-in-out infinite}
.logo{max-height:100%;overflow-y:auto}.cast i{background-size:cover!important;border-color:#ffd54f;animation:float 2.6s ease-in-out infinite}.cast i:nth-child(even){animation-delay:.6s}
.scr.yol{padding:56px 10px 12px;justify-content:flex-start;gap:7px;overflow:hidden}.yol .bg{filter:blur(7px) brightness(.4)}.scr.yol>:nth-child(3){margin-top:0}
.drive{position:relative;height:21%;min-height:110px;flex:none;border-radius:18px;overflow:hidden;background:linear-gradient(#4a2b8f,#ff8a65 75%);border:2px solid #8d7bff88;direction:ltr}
.sky{position:absolute;left:0;bottom:28px;width:200%;height:72%;display:flex;animation:scroll 18s linear infinite}.sky svg{width:50%;height:100%}@keyframes scroll{to{transform:translateX(-50%)}}
.asfalt{position:absolute;left:0;right:0;bottom:0;height:30px;background:repeating-linear-gradient(90deg,#fff 0 22px,#0000 22px 46px) 0 14px/46px 3px repeat-x,#23212f;animation:lane .5s linear infinite}@keyframes lane{to{background-position:-46px 14px,0 0}}
.drive .car{position:absolute;bottom:5px;left:3%;width:84px;transition:left .8s cubic-bezier(.3,1.2,.5,1)}.drive .car svg{display:block;width:100%;animation:bump .35s ease-in-out infinite}@keyframes bump{50%{transform:translateY(-2px)}}
.car .lamp{animation:lamp .6s steps(2) infinite}@keyframes lamp{50%{fill:#ff2d45}}
.flag{position:absolute;right:6px;bottom:16px;font-size:30px;animation:float 1.2s ease-in-out infinite}
.ywrap{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;container-type:size;padding:0 22px}
.ygrid{position:relative;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:4px;width:min(100cqw,100cqh);aspect-ratio:1}
.ytile{aspect-ratio:1;border:0;padding:0;border-radius:12px;background:#3a9b5f;box-shadow:0 4px 0 #1f5c37;cursor:pointer;overflow:hidden}
.ytile svg{display:block;width:100%;height:100%;transition:transform .22s cubic-bezier(.3,1.6,.5,1)}.r1{fill:none;stroke:#4a4860;stroke-width:40}.r2{fill:none;stroke:#fff;stroke-width:4;stroke-dasharray:9 9}
.ytile.lit{background:#58c97f}.ytile.lit .r1{stroke:#6d55e8}.ytile.lit .r2{stroke:#ffe27a}.ytile.go{animation:pop2 .4s}@keyframes pop2{50%{transform:scale(1.14);filter:brightness(1.6)}}
.yin,.yout{position:absolute;font-style:normal;font-size:22px;transform:translateY(-50%)}.yin{left:-25px;scale:-1 1}.yout{right:-26px}
.map{padding:58px 0 10px;justify-content:flex-start;gap:8px;overflow:hidden}.map .bg{filter:brightness(.45) saturate(1.3)}.scr.map>:nth-child(3){margin-top:0}
.mhead{text-align:center;font-weight:900;font-size:20px;flex:none}.mhead small{display:block;font-size:13px;color:#ffd54f}
.mlist{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column-reverse;gap:14px;padding:16px 20px}
.node{flex:none;display:flex;align-items:center;gap:12px;width:74%;background:none;border:0;color:#fff;cursor:pointer;text-align:start}
.node:nth-child(4n+2){align-self:center}.node:nth-child(4n+3){align-self:flex-end}.node:nth-child(4n){align-self:center}
.node b{flex:none;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:22px;background:linear-gradient(#7c7cff,#4340b8);box-shadow:0 6px 0 #262371;border:3px solid #fff8}
.node span{font-weight:800;font-size:14px;text-shadow:0 2px 5px #000}.node span small{display:block;color:#ffd54f}
.node.done b{background:linear-gradient(#5fe08f,#1f9d57);box-shadow:0 6px 0 #126236}.node.now b{background:linear-gradient(#ffd54f,#ff8a2b);box-shadow:0 6px 0 #a54a07;animation:now 1.2s ease-in-out infinite}@keyframes now{50%{transform:scale(1.14)}}
.node.lock{opacity:.55;cursor:default}.node.lock b{background:#3b3a55;box-shadow:0 6px 0 #1f1e30}
.mfoot{padding:0 14px;display:flex;gap:8px;flex:none}.mfoot .btn{flex:1}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01s!important;animation-iteration-count:1!important}}`;
document.head.appendChild(css);
const wrap=document.getElementById('wrap');
const dust=el('<div class="dust"></div>');for(let i=0;i<16;i++){const d=document.createElement('i'),w=3+Math.random()*6;d.style.cssText='left:'+Math.random()*100+'%;width:'+w+'px;height:'+w+'px;animation-duration:'+(9+Math.random()*12)+'s;animation-delay:-'+Math.random()*20+'s';dust.appendChild(d)}wrap.appendChild(dust);
function konfeti(){for(let i=0;i<60;i++){const k=el('<i class="konf"></i>');k.style.cssText='left:'+Math.random()*100+'%;background:'+['#ffd54f','#ff4d63','#4fc3f7','#5fe08f','#b39bff'][i%5]+';animation-duration:'+(1.4+Math.random()*1.4)+'s;--x:'+(Math.random()*120-60)+'px';wrap.appendChild(k);setTimeout(()=>k.remove(),3000)}}
const flas=()=>{const f=el('<div class="fx"></div>');wrap.appendChild(f);setTimeout(()=>f.remove(),600)};
const _give=STEP.give;STEP.give=function(s){_give(s);flas()};
const _match=STEP.match;STEP.match=function(s){_match(s);const p=app.querySelector('.panel'),b=el('<button class="mini mskip">Geç ⏭</button>');b.onclick=next;p.appendChild(b)};
/* karakter sesleri: kayıtlı replikler kişiye göre perdelenir, sonsuz bölümlerde cihazın sesi kullanılır; diğer dillerde yalnız yazı */
const speak=(text,id)=>{try{const y=window.speechSynthesis;if(!y)return;y.cancel();const p=PEOPLE[id];if(LANG!=='tr'||muted||!p||p.m===undefined)return;let h=0;for(const c of p.n+id)h=(h*31+c.charCodeAt(0))>>>0;const u=new SpeechSynthesisUtterance(text);u.lang='tr-TR';const v=y.getVoices().filter(v=>v.lang.startsWith('tr'));if(v.length)u.voice=v[h%v.length];u.pitch=p.m?.55+(h%5)*.11:1.1+(h%5)*.15;u.rate=.9+((h>>3)%4)*.08;y.speak(u)}catch(e){}};
const _sy=STEP.say;STEP.say=function(s){_sy(s);speak(s.x,s.who)};
let ask=null;const _as=STEP.ask;STEP.ask=function(s){ask=s;_as(s)};
app.addEventListener('click',e=>{const o=e.target.closest('.opt');if(!o||!ask||!app.querySelector('.talk .opts'))return;const t=o.textContent.replace('❓ ','');const q=ask.qs.find(q=>tr(q[0])===t||q[0]===t);if(q)speak(tr(q[1]),ask.who)},true);
const _nx=next;next=function(){try{speechSynthesis.cancel()}catch(e){}_nx()};
/* harita */
const _se=startEndless;startEndless=function(i){S.gv=3;_se(i)};
const _re=resume;resume=function(sv){if(sv.ch>=STORY&&sv.gv!==3){delete sv.q;sv.ev=[];sv.flags={};sv.hist=[];sv.wrong=0;delete sv.tc}sv.gv=3;_re(sv)};
const placeName=i=>{if(i<STORY)return CH[i].title.split(': ').pop();const c=CASTS[i-STORY];if(c)return c[0];const t=gen(i,THEMES.length).title;return t.split(' · ').pop()};
function harita(){const sv=load()||null,cur=sv?sv.ch:0,stars=sv&&sv.st||{};document.getElementById('hud').style.display='none';
const sc=screen('studio','<div class="mhead">🗺️ Dosya haritası<small>Toplam yıldız: '+((sv&&sv.stars)||0)+'</small></div><div class="mlist"></div><div class="mfoot"><button class="btn alt mback">◂ Ana ekran</button><button class="btn mplay">Oyna ▸</button></div>','map');
const L=sc.querySelector('.mlist'),from=Math.max(0,cur-5),play=()=>{if(sv){S=sv;resume(sv)}else{title();const b=app.querySelector('.logo .btn');b&&b.click()}};
for(let i=from;i<cur+8;i++){const st=i<cur?'done':i===cur?'now':'lock';const n=el('<button class="node '+st+'"><b>'+(st==='lock'?'🔒':i+1)+'</b><span>'+placeName(i)+'<small>'+(st==='done'?'⭐'.repeat(stars[i]||1):st==='now'?'Sıradaki dosya':'')+'</small></span></button>');if(st==='now')n.onclick=play;L.appendChild(n)}
sc.querySelector('.mback').onclick=title;sc.querySelector('.mplay').onclick=play;const n=L.querySelector('.now');n&&n.scrollIntoView({block:'center'})}
window.harita=harita;
const _ld=levelDone;levelDone=function(){const a=S.stars||0;_ld();S.st=S.st||{};S.st[chI]=S.stars-a;save(S);konfeti();const f=app.querySelector('.found'),b=el('<button class="btn alt tomap">🗺️ Dosya haritası</button>');b.onclick=harita;f.appendChild(b)};
const addHome=()=>{const l=app.querySelector('.logo');if(!l||l.querySelector('.tomap'))return;const b=el('<button class="btn alt tomap">🗺️ Dosya haritası</button>');b.onclick=harita;const f=l.querySelector('.btn');f?f.after(b):l.appendChild(b)};
new MutationObserver(addHome).observe(app,{childList:true,subtree:true});addHome();
})();
