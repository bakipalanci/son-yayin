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
/* harita */
const _se=startEndless;startEndless=function(i){S.gv=4;_se(i)};
const _re=resume;resume=function(sv){if(sv.gv!==4){/* eski sürümde yarım kalan bölüm yeni kurguyla baştan açılır */delete sv.q;sv.ev=[];sv.flags={};sv.hist=[];sv.wrong=0;delete sv.tc}sv.gv=4;_re(sv)};
const placeName=i=>THEMES[KONU(i,THEMES.length)][0]+(CASTS[i]?' · '+CASTS[i][0]:'');
function harita(){const sv=load()||null,cur=sv?sv.ch:0,stars=sv&&sv.st||{};document.getElementById('hud').style.display='none';
const sc=screen('studio','<div class="mhead">🗺️ Dosya haritası<small>Toplam yıldız: '+((sv&&sv.stars)||0)+'</small></div><div class="mlist"></div><div class="mfoot"><button class="btn alt mback">◂ Ana ekran</button><button class="btn mplay">Oyna ▸</button></div>','map');
const L=sc.querySelector('.mlist'),from=Math.max(0,cur-5),play=()=>{if(sv){S=sv;resume(sv)}else{title();const b=app.querySelector('.logo .new');b&&b.click()}};
for(let i=from;i<cur+8;i++){const st=i<cur?'done':i===cur?'now':'lock';const n=el('<button class="node '+st+'"><b>'+(st==='lock'?'🔒':i+1)+'</b><span>'+placeName(i)+'<small>'+(st==='done'?'⭐'.repeat(stars[i]||1):st==='now'?'Sıradaki dosya':'')+'</small></span></button>');if(st==='now')n.onclick=play;L.appendChild(n)}
sc.querySelector('.mback').onclick=title;sc.querySelector('.mplay').onclick=play;const n=L.querySelector('.now');n&&n.scrollIntoView({block:'center'})}
window.harita=harita;
const _ld=levelDone;levelDone=function(){const a=S.stars||0;_ld();S.st=S.st||{};S.st[chI]=S.stars-a;save(S);konfeti();const f=app.querySelector('.found'),b=el('<button class="btn alt tomap">🗺️ Dosya haritası</button>');b.onclick=harita;f.appendChild(b)};
const addHome=()=>{const l=app.querySelector('.logo');if(!l||l.querySelector('.tomap'))return;const b=el('<button class="btn alt tomap">🗺️ Dosya haritası</button>');b.onclick=harita;const f=l.querySelector('.btn');f?f.after(b):l.appendChild(b)};
new MutationObserver(addHome).observe(app,{childList:true,subtree:true});addHome();
})();
/* ===== CANLI SAHNE: portre üstte, yazı altta; nefes, konuşma, kamera ===== */
(function(){const css=document.createElement('style');css.textContent=`
.st .bg{filter:blur(10px) brightness(.45) saturate(1.2);transform:scale(1.15);animation:none!important}
.st .shade{background:linear-gradient(#0a062a66 0%,#0a062a00 30%,#0a062aee 78%)}
.st .stage2{position:relative;flex:1 1 0;min-height:170px;margin-top:0!important;overflow:hidden;border-radius:26px;border:2px solid #ffffff22;box-shadow:0 12px 36px #000a;background:radial-gradient(ellipse at 50% 30%,#6a4bd7aa,#20124f 70%);animation:up .35s ease}
.st .stage2+*{margin-top:0!important}.st .pbg{position:absolute;inset:-20px;background-size:cover;background-position:50% 30%;filter:blur(16px) brightness(.55) saturate(1.3)}
.st .stage2 .lt{position:absolute;inset:0;background:conic-gradient(from 200deg at 50% -10%,#ffffff00,#ffe9a855 8%,#ffffff00 16%,#ffe9a833 26%,#ffffff00 36%);mix-blend-mode:screen;animation:sweep 7s ease-in-out infinite alternate;pointer-events:none;z-index:2}
@keyframes sweep{from{transform:rotate(-6deg) scale(1.1)}to{transform:rotate(6deg) scale(1.1)}}
.st .port{position:absolute;inset:0;background-size:contain;background-position:50% 100%;background-repeat:no-repeat;transform-origin:50% 100%;animation:cam 14s ease-in-out infinite alternate,idle 4.5s ease-in-out infinite;filter:drop-shadow(0 8px 14px #000a) contrast(1.05) saturate(1.08)}
@keyframes cam{from{scale:1}to{scale:1.07}}
@keyframes idle{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -3px;rotate:.35deg}}
.st .port.speak{animation:cam 14s ease-in-out infinite alternate,talk2 .34s ease-in-out infinite}
@keyframes talk2{0%,100%{translate:0 0;rotate:0deg}25%{translate:1px -3px;rotate:.5deg}50%{translate:0 1px;rotate:0deg}75%{translate:-1px -2px;rotate:-.5deg}}
.st .stage2:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#0000 55%,#000a 100%);pointer-events:none;z-index:3}
.st .np{position:absolute;left:10px;bottom:10px;z-index:4;background:linear-gradient(90deg,#e3274aee,#7c2ae8ee);border-radius:12px;padding:6px 12px;box-shadow:0 4px 14px #000a;animation:slide .4s both}
.st .np b{display:block;font-size:17px;color:#fff;text-shadow:0 1px 2px #0008}.st .np small{display:block;font-size:11.5px;opacity:.9}
.st .tick{position:absolute;right:10px;top:10px;z-index:4;font-size:11px;font-weight:800;letter-spacing:.8px;background:#d3122aee;border-radius:8px;padding:3px 8px;animation:blink 1.6s infinite}
@keyframes blink{50%{opacity:.55}}
.st .dlg>.av,.st .dlg>div:nth-child(2){display:none}.st .dlg{grid-template-columns:1fr;padding:12px 14px}
.st .tx{font-size:17px;min-height:2.6em}

.st.zoom .port{animation:push 9s ease-in forwards,idle 4.5s ease-in-out infinite}@keyframes push{to{scale:1.22}}
.st.zoom .stage2{box-shadow:0 0 0 2px #ff3b5c,0 0 40px #ff3b5c88;animation:thump 1.1s ease-in-out infinite}
@keyframes thump{50%{box-shadow:0 0 0 2px #ff3b5c,0 0 60px #ff3b5ccc}}
.scr.st{animation:cut .38s ease}@keyframes cut{0%{opacity:.1;filter:brightness(3) blur(3px);transform:scale(1.03)}100%{opacity:1;filter:none;transform:none}}
`;document.head.appendChild(css);
const _scr=screen;
screen=function(bg,inner,cls){const p=(typeof PEOPLE!=='undefined')&&PEOPLE[bg];if(!p||!/\btalk\b/.test(cls||''))return _scr(bg,inner,cls);
const extra=/confront|slip|stop/.test(cls||'')||/stamp|timer|claim/.test(inner)?' zoom':'';
app.innerHTML='<div class="scr st '+(cls||'')+extra+'"><div class="bg" style="background-image:url('+img('studio')+')"></div><div class="shade"></div><div class="stage2"><div class="pbg" style="background-image:url('+img(bg)+')"></div><div class="lt"></div><div class="port" style="background-image:url('+img(bg)+')"></div><div class="tick">● CANLI</div><div class="np"><b>'+p.n+'</b><small>'+p.r+'</small></div></div>'+inner+'</div>';return app.firstChild};
const _ty=type;type=function(node,text,done){const pt=document.querySelector('.port');if(pt)pt.classList.add('speak');const r=_ty(node,text,()=>{if(pt)pt.classList.remove('speak');done&&done()});return r};
})();

/* adli tıp / laboratuvar raporu */
STEP.lab=function(s){hush();const ot=s.kind==='otopsi';
const sc=screen(s.bg||'studio','<div class="labdoc'+(ot?' ot':'')+'"><div class="lhd"><b>'+(ot?'ADLİ TIP KURUMU':'KRİMİNAL LABORATUVARI')+'</b><small>Dosya No: SY-'+(1000+(s.n||7))+' · '+(ot?'Gizlidir':'Analiz Raporu')+'</small></div><h3>'+s.title+'</h3><p class="lsub">'+s.sub+'</p><div class="lrows">'+s.rows.map((r,i)=>'<div class="lrow" data-i="'+i+'"><div class="lq"><span>'+r[0]+'</span><i>Bekliyor</i></div><div class="lbarx"><u></u></div><div class="lres">'+r[1]+'</div></div>').join('')+'</div><div class="lfoot"><button class="btn lgo">▶ Analizi başlat</button></div></div>');
const rows=[...sc.querySelectorAll('.lrow')],go=sc.querySelector('.lgo');let i=0,run=false;
const stamp=()=>{const st=el('<div class="lstamp">'+(s.stamp||'ONAYLANDI')+'</div>');sc.querySelector('.labdoc').appendChild(st);const n=el('<p class="lnote">'+s.note+'</p>');sc.querySelector('.lfoot').before(n);SFX.win();if(s.g||s.a||s.r)score({g:s.g,a:s.a,r:s.r});say(s.note,'anlat');go.textContent='Devam ▸';go.disabled=false;go.onclick=()=>{hush();next()}};
go.onclick=()=>{if(run)return;run=true;go.disabled=true;go.textContent='Analiz sürüyor…';const step=()=>{if(i>=rows.length){run=false;return stamp()}const r=rows[i++];r.classList.add('run');r.querySelector('i').textContent='Analiz…';tone(300+i*60,.1,'square',.04);const u=r.querySelector('u');u.style.transition='width 1.3s linear';requestAnimationFrame(()=>u.style.width='100%');setTimeout(()=>{r.classList.remove('run');r.classList.add('ok');r.querySelector('i').textContent='Tamam';SFX.find();say(s.rows[i-1][0]+'. '+s.rows[i-1][1],'anlat');setTimeout(step,Math.min(6500,1300+s.rows[i-1][1].length*75))},1400)};step()};
};

/* tutuklama: zanlı profili */
STEP.arrest=function(s){hush();let tries=0;
const sc=screen(s.sus[0].id,'<div class="panel arr"><small>Tutuklama</small><h3>🔎 '+(s.title||'Faili yakala')+'</h3><p class="aprof">Otopsi ve kameradan çıkan profil:</p><div class="chips">'+s.prof.map(t=>'<span class="chip">'+t+'</span>').join('')+'</div><div class="acards">'+s.sus.map((x,xi)=>'<button class="acard" data-k="'+xi+'"><span class="av" style="background-image:url('+img(x.id)+')"></span><b>'+x.n+'</b><ul>'+x.tr.map(t=>'<li data-m="'+(s.prof.includes(t)?1:0)+'">'+t+'</li>').join('')+'</ul><span class="cuff">🔒 Tutukla</span></button>').join('')+'</div></div>','talk');
say('Profile uyan kişiyi tutukla.','host');
sc.querySelectorAll('.acard').forEach(b=>b.onclick=()=>{if(b.disabled)return;const id=s.sus[+b.dataset.k].id;if(id===s.cul){SFX.win();try{document.body.classList.add("fxf");setTimeout(()=>document.body.classList.remove("fxf"),500)}catch(e){}const itf=(CH[chI].steps||[]).some(x=>x.t==='itiraf');if(!itf)say(s.win,'anlat');score({g:10,a:10,r:10});S.arrests=(S.arrests||0)+1;try{save(S)}catch(e){}
const m=modal('<div class="big">🚔</div><h3>'+(itf?'ZANLI GÖZALTINDA!':'KATİL YAKALANDI!')+'</h3><p>'+(itf?'Ama suçu kabul etmiyor. Son söz sorgu odasında.':s.win)+'</p><div class="scrow"><span>Yakalanan zanlı</span><b>'+(S.arrests)+'</b></div><button class="btn">Devam ▸</button>');m.querySelector('.btn').onclick=()=>{hush();m.remove();next()}}
else{tries++;S.wrong++;b.disabled=true;b.classList.add('no');SFX.bad();score({a:-6});toast('Profil uymuyor! Kartları tek tek karşılaştır.');sc.querySelectorAll('.acard li[data-m="1"]').forEach(l=>l.classList.add('m'));if(tries>=s.sus.length-1){const c=sc.querySelectorAll('.acard')[s.sus.findIndex(x=>x.id===s.cul)];c.classList.add('hl')}}})};
