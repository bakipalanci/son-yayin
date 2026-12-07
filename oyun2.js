/* ===== OYUN 2: kolay sıralama, gerçekçi delil toplama, parmak izi, sahne cilası ===== */
(()=>{
const T=s=>typeof tr==='function'?tr(s):s;
const st=document.createElement('style');
st.textContent=`
.ord li{list-style:none;display:flex;gap:8px;align-items:center;padding:7px 10px;margin:4px 0;border-radius:10px;background:#143824;border:2px solid #2e9e57;font-size:14px;animation:slide .3s both}
.ord li b{flex:none;width:26px;height:26px;border-radius:50%;background:#2e9e57;display:grid;place-items:center;font-size:13px}
.ord .slot{border:2px dashed #ffffff44;background:#ffffff0d;color:#fff7;animation:none}
.ord .slot b{background:#ffffff22}
.opt.wrong{animation:shk .35s both;border-color:#ff5a6e!important}
.opt.hint{box-shadow:0 0 0 3px #ffd54f,0 0 18px #ffd54f;animation:hpulse 1s infinite}
@keyframes shk{20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
@keyframes hpulse{50%{transform:scale(1.03)}}
.evx{display:flex;flex-direction:column;gap:10px;align-items:stretch}
.evx .tbl{position:relative;height:176px;border-radius:16px;overflow:hidden;background:
 repeating-linear-gradient(90deg,#00000012 0 2px,transparent 2px 38px),linear-gradient(#8a6a46,#5d4529);box-shadow:inset 0 0 40px #0008}
.evx .ruler{position:absolute;left:12px;right:12px;bottom:10px;height:20px;background:#e9dfa8;border-radius:3px;box-shadow:0 2px 4px #0006;
 background-image:repeating-linear-gradient(90deg,#222 0 1px,transparent 1px 12px),repeating-linear-gradient(90deg,#222 0 1px,transparent 1px 60px);background-size:100% 40%,100% 70%;background-repeat:no-repeat}
.evx .itm{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%) rotate(-6deg);font-size:84px;filter:drop-shadow(8px 10px 6px #000a);transition:all .7s ease}
.evx .tent{position:absolute;left:50%;top:22%;margin-left:44px;width:46px;height:54px;background:#ffd54f;color:#111;font-weight:900;font-size:26px;display:grid;place-items:center;
 clip-path:polygon(0 100%,18% 0,82% 0,100% 100%);padding-top:12px;opacity:0;transform:scale(.3);transition:all .3s}
.evx .tent.on{opacity:1;transform:none}
.evx .bag{position:absolute;left:50%;top:44%;width:150px;height:170px;margin:-85px 0 0 -75px;border-radius:8px 8px 14px 14px;background:linear-gradient(135deg,#ffffff55,#ffffff15);border:2px solid #fff8;
 opacity:0;transform:translateY(-60px);transition:all .5s;box-shadow:0 8px 20px #0006}
.evx .bag.on{opacity:1;transform:none}
.evx .bag::before{content:'';position:absolute;left:0;right:0;top:20px;height:4px;background:repeating-linear-gradient(90deg,#fff9 0 6px,transparent 6px 10px)}
.evx .bag.seal::after{content:'MÜHÜRLÜ';position:absolute;left:0;right:0;top:-2px;height:18px;background:#d6293f;color:#fff;font-size:11px;font-weight:900;text-align:center;line-height:18px;border-radius:6px 6px 0 0;letter-spacing:2px}
.evx .lbl{position:absolute;right:10px;bottom:38px;width:128px;background:#fffbe6;color:#222;border-radius:4px;padding:6px 8px;font-size:10.5px;line-height:1.35;box-shadow:0 3px 8px #0007;transform:rotate(4deg) scale(.4);opacity:0;transition:all .35s;transform-origin:100% 100%}
.evx .lbl.on{opacity:1;transform:rotate(4deg)}
.evx .lbl i{display:block;font:italic 700 15px/1 cursive;color:#1e3a8a;margin-top:2px}
.evx .flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.evx .flash.go{animation:flsh .5s}
@keyframes flsh{0%{opacity:.95}100%{opacity:0}}
.evx .acts{display:flex;gap:8px}.evx .acts .btn{flex:1 1 0;min-width:0;width:auto;padding:12px 4px;font-size:13px}.evx .acts .btn:disabled{opacity:.35}
.pfx canvas{width:100%;display:block;border-radius:14px;touch-action:none;background:#14161f}
.pfx .row{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.pfx .cand{border:3px solid #ffffff33;border-radius:12px;padding:0;background:#e9e5d3;overflow:hidden;cursor:pointer}
.pfx .cand canvas{border-radius:0}
.pfx .cand.bad{border-color:#ff5a6e;animation:shk .35s}
.pfx .cand.ok{border-color:#2e9e57;box-shadow:0 0 16px #2e9e57}
.pfx .cand.hint{border-color:#ffd54f;box-shadow:0 0 14px #ffd54f}
.pfx .bar{height:8px;border-radius:5px;background:#ffffff22;overflow:hidden}.pfx .bar u{display:block;height:100%;width:0;background:#ffd54f;transition:width .15s}

/* ---- YATAY EKRAN ---- */
@media (orientation:landscape) and (max-height:560px){
 #wrap{max-width:none!important}
 .scr:not(.search){padding:44px 18px 56px!important;justify-content:flex-start!important;overflow-y:auto!important;overflow-x:hidden}
 .scr:not(.search)>*{flex-shrink:0!important}
 .scr:not(.search) .panel,.scr:not(.search) .found,.scr:not(.search) .dlg{max-height:none!important;overflow:visible!important}
 .scr.talk{display:grid!important;grid-template-columns:minmax(150px,34%) 1fr;grid-auto-rows:min-content;column-gap:14px;row-gap:8px;align-content:start}
 .scr.talk>.stage2{grid-column:1;grid-row:1/span 6;align-self:start;height:calc(100dvh - 60px);min-height:0!important;max-height:none}
 .scr.talk>*:not(.bg):not(.shade):not(.stage2){grid-column:2;min-width:0}
 .scr.talk>.bg+.shade+*:not(.stage2){grid-column:1/-1}
 .labdoc{width:min(94vw,640px)!important;max-height:none!important}
 .scr:not(.search)>.labdoc{margin:0 auto}
 .acards{flex-wrap:wrap}
 .panel.ord{display:grid!important;grid-template-columns:1fr 1fr;column-gap:14px;align-items:start}
 .panel.ord>h3,.panel.ord>.hl{grid-column:1/-1}
 .panel.ord .opts{display:flex;flex-direction:column;gap:6px}
 .panel.ord .opt{padding:9px;font-size:13px}
 .mg{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(70px,92px))!important;justify-content:center;max-width:100%}
 .mg .opt{min-width:0}
 .evx .tbl{height:120px}.evx .itm{font-size:56px}
 .pfx canvas.cv,.pfx canvas.top{max-height:46vh;width:auto;margin:0 auto}
 .pfx .row{grid-template-columns:repeat(4,minmax(0,90px));justify-content:center}
 .modal .box{max-height:94vh;overflow-y:auto}
 .logo{max-width:640px;margin:0 auto}
}
/* ---- sahne cilası ---- */
.lscape .lstage,.search .stage{--g:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .14 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
.lscape .lstage img,.search .stage img{filter:contrast(1.07) saturate(1.12) brightness(.96)}
.lscape .lstage::after,.search .stage .pic::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:3;
 background:radial-gradient(ellipse at 50% 45%,transparent 52%,#000000aa 100%),var(--g);background-blend-mode:normal;mix-blend-mode:multiply;opacity:.9}
.lscape .lstage::before{content:'';position:absolute;inset:-20% -10%;pointer-events:none;z-index:3;mix-blend-mode:screen;
 background:linear-gradient(105deg,transparent 30%,#ffe9b055 38%,transparent 46%),linear-gradient(105deg,transparent 52%,#ffe0a033 58%,transparent 66%);animation:beam 9s ease-in-out infinite alternate}
@keyframes beam{from{transform:translateX(-6%) skewX(-3deg);opacity:.55}to{transform:translateX(8%) skewX(2deg);opacity:1}}
.dust{position:absolute;inset:0;pointer-events:none;z-index:3}
`;
document.head.appendChild(st);

/* toz zerrecikleri: sahne resmine canlılık verir */
function dustOn(stage){
 if(!stage||stage.querySelector('.dust'))return;
 const c=document.createElement('canvas');c.className='dust';stage.appendChild(c);
 const x=c.getContext('2d');let P=[],w=0,h=0;
 const fit=()=>{w=c.width=stage.clientWidth||300;h=c.height=stage.clientHeight||150;P=Array.from({length:Math.max(14,w*h/9000|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:.6+Math.random()*1.6,vx:(Math.random()-.4)*.18,vy:-.05-Math.random()*.15,a:.15+Math.random()*.4,p:Math.random()*6}))};
 fit();let t=0;
 (function loop(){if(!c.isConnected)return;t+=.016;x.clearRect(0,0,w,h);for(const p of P){p.x+=p.vx+Math.sin(t+p.p)*.12;p.y+=p.vy;if(p.y<-4){p.y=h+4;p.x=Math.random()*w}if(p.x>w+4)p.x=-4;x.globalAlpha=p.a*(.6+.4*Math.sin(t*2+p.p));x.fillStyle='#fff3c8';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}requestAnimationFrame(loop)})();
}
new MutationObserver(()=>{document.querySelectorAll('.lscape .lstage').forEach(dustOn)}).observe(document.body,{childList:true,subtree:true});


/* aynı nesneden sahnede birden fazla olanları (ördek, ayı, peluş, bebek) listeden çıkar: her nesneden sahnede yalnızca 1 tane kalsın */
try{for(const k of Object.keys(FILL))FILL[k]=FILL[k].filter(f=>!/ördek|ayı|peluş|^bebek/i.test(f[0]))}catch(e){}


/* ---- OYUN SADECE YATAY ---- */
const rs=document.createElement('style');rs.textContent=`
#rot{position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 40%,#2b2370,#0d0f17 70%);color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:24px;font:800 22px system-ui}
#rot .ph{font-size:84px;animation:rotph 2.2s ease-in-out infinite}#rot span{font:600 15px system-ui;opacity:.75}
@keyframes rotph{0%,20%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}
@media (orientation:portrait){#rot{display:flex}}
.lcol,.rcol{display:flex;flex-direction:column;gap:8px;min-width:0}
@media (orientation:landscape) and (max-height:560px){
 .logo[data-sp]{display:grid!important;grid-template-columns:1fr 1fr;gap:6px 22px;max-width:820px;margin:0 auto;align-items:center;padding:12px 20px!important}
 .logo[data-sp] h1{font-size:44px!important;line-height:1.05}.logo[data-sp] .cast i{width:44px;height:44px}
 .logo[data-sp] .btn{padding:10px!important;font-size:15px}.logo[data-sp] .pwa{display:flex;gap:6px}.logo[data-sp] .pwa .btn{flex:1;font-size:12px;padding:8px 4px!important}
}`;document.head.appendChild(rs);
const rot=document.createElement('div');rot.id='rot';rot.innerHTML='<div class="ph">📱</div><div>Oyun yatay oynanır</div><span>Telefonu yan çevir</span>';document.body.appendChild(rot);
function splitLogo(){const l=document.querySelector('.logo');if(!l)return;if(!l.dataset.sp&&l.children.length>=8){l.dataset.sp=1;const L=document.createElement('div'),R=document.createElement('div');L.className='lcol';R.className='rcol';[...l.children].forEach((c,i)=>(i<5?L:R).appendChild(c));l.append(L,R)}
 const rc=l.querySelector(':scope>.rcol'),pw=l.querySelector(':scope>.pwa');if(rc&&pw)rc.appendChild(pw)}
new MutationObserver(splitLogo).observe(document.body,{childList:true,subtree:true});splitLogo();
addEventListener('pointerdown',()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}},{once:true});

/* araba yol bulmacasını kaldır */
STEP.road=function(){next()};

/* ===== 1) OLAYLARI SIRALA: anında geri bildirim ===== */
STEP.order=function(s){
 const items=s.items,n=items.length;let picked=0,fails=0,tries=0;
 const mix=items.map((x,i)=>i).sort(()=>Math.random()-.5);if(mix.every((v,i)=>v===i))mix.reverse();
 const sc=screen('studio','<div class="panel ord"><h3>🧩 '+T(s.title)+'</h3><p class="hl">'+T('Olayları oluş sırasına göre dokun. Yanlış olursa hemen söylerim.')+'</p><ol class="lst" style="padding:0"></ol><div class="opts"></div></div>','talk');
 const lst=sc.querySelector('.lst'),opts=sc.querySelector('.opts'),hl=sc.querySelector('.hl');
 const slots=()=>{lst.innerHTML='';for(let i=0;i<n;i++){const li=document.createElement('li');li.className=i<picked?'':'slot';li.innerHTML='<b>'+(i+1)+'</b><span>'+(i<picked?items[i]:'…')+'</span>';lst.appendChild(li)}};
 const btns={};
 mix.forEach(i=>{const b=el('<button class="opt" data-o="'+i+'">'+items[i]+'</button>');btns[i]=b;opts.appendChild(b);
  b.onclick=()=>{
   if(i===picked){SFX.tap();b.remove();delete btns[i];picked++;tries=0;slots();
    Object.values(btns).forEach(x=>x.classList.remove('hint'));
    if(picked<n){hl.textContent=T('Doğru. Sıradaki hangisi?');return}
    SFX.win();score({g:fails>2?4:fails?7:10});
    const m=screen('studio','<div class="panel"><h3>✅ '+T('Zaman çizelgesi oturdu')+'</h3><ol>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ol><button class="btn">'+T('Devam ▸')+'</button></div>','talk');m.querySelector('.btn').onclick=next;return}
   SFX.bad();fails++;tries++;b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');
   hl.textContent=picked===0?T('Bu ilk olay olamaz. Her şeyi başlatan şeyi bul.'):T('Bu daha sonra olmuş. Önceki olayın sonucunu düşün.');
   if(tries>=2&&btns[picked])btns[picked].classList.add('hint');
  }});
 slots();
};

/* ===== 2) DELİL TOPLAMA: fotoğrafla, torbala, etiketle ===== */
STEP.give=function(s){
 const e=EV[s.ev],p=PEOPLE[s.who]||{n:'Tanık'},no=(S.ev?S.ev.length:0)+1,d=new Date();
 const sc=screen(s.who,'<div class="found evx"><small>'+T(p.n+' bir delil getirdi. Usulüne uygun topla.')+'</small><div class="tbl"><div class="itm">'+e.i+'</div><div class="tent">'+no+'</div><div class="bag"></div><div class="lbl"></div><div class="ruler"></div><div class="flash"></div></div><h3>'+e.n+'</h3><p>'+e.d+'</p><div class="acts"><button class="btn a1">📷 '+T('Fotoğrafla')+'</button><button class="btn a2" disabled>🧤 '+T('Torbala')+'</button><button class="btn a3" disabled>✍️ '+T('Etiketle')+'</button></div><button class="btn ok" style="display:none">'+T('Dosyaya ekle ▸')+'</button></div>','talk');
 const q=x=>sc.querySelector(x),a1=q('.a1'),a2=q('.a2'),a3=q('.a3');
 a1.onclick=()=>{SFX.tap();const f=q('.flash');f.classList.add('go');q('.tent').classList.add('on');a1.disabled=true;a2.disabled=false;toast(T('Delil numarası ve cetvelle fotoğraflandı'))};
 a2.onclick=()=>{SFX.tap();q('.tent').classList.remove('on');q('.bag').classList.add('on');const it=q('.itm');it.style.transform='translate(-50%,-30%) rotate(0) scale(.62)';setTimeout(()=>q('.bag').classList.add('seal'),500);a2.disabled=true;a3.disabled=false};
 a3.onclick=()=>{SFX.buzz();const l=q('.lbl');l.innerHTML='<b>DELİL #'+no+'</b><br>'+e.n+'<br>'+d.toLocaleDateString('tr-TR')+' '+d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})+'<br>Alan: '+p.n+'<i>Müfettiş</i>';l.classList.add('on');a3.disabled=true;addEv(s.ev);score({g:1});const ok=q('.ok');ok.style.display='';ok.onclick=next;if(typeof flas==='function')flas()};
};

/* ===== 3) PARMAK İZİ: toz serp, kaldır, eşleştir ===== */
function rr(a){return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function drawPrint(c,seed,type,col){
 const w=c.width,h=c.height,x=c.getContext('2d'),R=rr(seed*977+type*131+5);
 const lw=Math.max(1.6,w/105),gap=lw*2.4,ph=R()*6,ph2=R()*6,amp=.04+R()*.05;
 x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';
 x.save();
 if(type===3){x.translate(w/2,h/2);x.rotate(Math.PI/2);x.translate(-w/2,-h/2)}
 const cx=w/2+(R()-.5)*w*.1,cy=h*(type===0?.5:.46)+(R()-.5)*h*.05,N=Math.floor(Math.min(w,h)*.46/gap);
 for(let k=1;k<=N;k++){
  const r=k*gap;x.beginPath();
  if(type===2){
   const y=h*.18+k*(h*.72/N);for(let i=0;i<=40;i++){const u=i/40,xx=w*.1+u*w*.8,yy=y-Math.sin(u*Math.PI)*h*.22*(1-k/N*.7)+Math.sin(u*9+ph)*h*.008;i?x.lineTo(xx,yy):x.moveTo(xx,yy)}
  }else{
   const full=type===0,a0=full?0:Math.PI,a1=full?Math.PI*2:Math.PI*2,sq=full?1.25:1.1;
   for(let i=0;i<=60;i++){const u=a0+(a1-a0)*i/60,wob=1+amp*Math.sin(3*u+ph)+amp*.6*Math.sin(5*u+ph2);const xx=cx+Math.cos(u)*r*wob,yy=cy+Math.sin(u)*r*wob*sq;i?x.lineTo(xx,yy):x.moveTo(xx,yy)}
   if(!full){const xa=cx+r,xb=cx-r,wob=1+amp*Math.sin(ph);x.moveTo(xa*1,cy);x.lineTo(xa+Math.sin(k+ph)*2,h*.97);x.moveTo(xb,cy);x.lineTo(xb+Math.sin(k+ph2)*2,h*.97)}
  }
  x.stroke();
 }
 x.restore();
 /* kendine özgü ayrıntılar: kopukluklar, yara izi, nokta */
 x.globalCompositeOperation='destination-out';for(let i=0;i<5;i++){x.beginPath();x.arc(w*(.25+R()*.5),h*(.22+R()*.56),lw*2.2,0,7);x.fill()}x.globalCompositeOperation='source-over';
 x.strokeStyle=col;x.lineWidth=lw*1.2;const sx=w*(.3+R()*.4),sy=h*(.3+R()*.3);x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+w*.14,sy+h*.1);x.stroke();
 x.fillStyle=col;x.beginPath();x.arc(w*(.35+R()*.3),h*(.35+R()*.3),lw*1.5,0,7);x.fill();
}
function printOn(c,seed,type,col){const t=document.createElement('canvas');t.width=c.width;t.height=c.height;drawPrint(t,seed,type,col);const x=c.getContext('2d');x.fillStyle='#f1e7c7';x.fillRect(0,0,c.width,c.height);x.drawImage(t,0,0)}
const _lab=STEP.lab;
STEP.lab=function(s){
 if(!/parmak/i.test(s.title||''))return _lab(s);
 const seed=(s.n||7)*31+3,truth=(seed%4),types=[0,1,2,3].sort((a,b)=>(rr(seed+a)()-rr(seed+b)())),seeds=[0,1,2,3].map(i=>seed+i*17);
 const W=360,H=320;
 const sc=screen(s.bg||'studio','<div class="panel pfx"><h3>🔎 '+T('Parmak izi: sen yap')+'</h3><p class="hl">'+T('1) Fırçayı sürterek tozu serp, iz belirsin.')+'</p><canvas class="cv" width="'+W+'" height="'+H+'"></canvas><div class="bar"><u></u></div><button class="btn go" disabled>'+T('Bantla kaldır ▸')+'</button></div>','talk');
 const cv=sc.querySelector('.cv'),x=cv.getContext('2d'),hl=sc.querySelector('.hl'),bar=sc.querySelector('.bar u'),go=sc.querySelector('.go');
 /* gizli iz */
 const pr=document.createElement('canvas');pr.width=W;pr.height=H;const tType=types[truth]%4;drawPrint(pr,seeds[truth],tType,'#e9f2ff');
 const mask=document.createElement('canvas');mask.width=W;mask.height=H;const mx=mask.getContext('2d');
 const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;const tx=tmp.getContext('2d');
 const cells=new Set(),need=(()=>{let c=0;const pd=pr.getContext('2d').getImageData(0,0,W,H).data;const g=new Set();for(let y=0;y<H;y+=20)for(let xx=0;xx<W;xx+=20){let hit=0;for(let j=0;j<20;j+=4)for(let i=0;i<20;i+=4)if(pd[((y+j)*W+xx+i)*4+3]>50)hit++;if(hit>3)g.add((y/20|0)*100+(xx/20|0))}return g})();
 const paint=()=>{x.fillStyle='#14161f';x.fillRect(0,0,W,H);
  /* cam yüzey */
  const gr=x.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2b3140');gr.addColorStop(.5,'#3a4254');gr.addColorStop(1,'#232836');x.fillStyle=gr;x.fillRect(0,0,W,H);
  x.fillStyle='#ffffff10';x.beginPath();x.moveTo(0,0);x.lineTo(W*.5,0);x.lineTo(W*.2,H);x.lineTo(0,H);x.fill();
  /* yarı saydam bulanık lekeler (ipucunu gizler) */
  x.fillStyle='#ffffff08';for(let i=0;i<24;i++){x.beginPath();x.arc((i*97)%W,(i*53)%H,6+i%5*4,0,7);x.fill()}
  tx.clearRect(0,0,W,H);tx.globalCompositeOperation='source-over';tx.drawImage(pr,0,0);tx.globalCompositeOperation='destination-in';tx.drawImage(mask,0,0);tx.globalCompositeOperation='source-over';x.drawImage(tmp,0,0)};
 paint();let down=false;
 const brush=(e)=>{const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*W,py=(e.clientY-r.top)/r.height*H;
  const g=mx.createRadialGradient(px,py,2,px,py,26);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');mx.fillStyle=g;mx.beginPath();mx.arc(px,py,26,0,7);mx.fill();
  cells.add((py/20|0)*100+(px/20|0));let h=0;need.forEach(k=>{if(cells.has(k)||cells.has(k+1)||cells.has(k-1)||cells.has(k+100)||cells.has(k-100))h++});
  const pct=Math.min(1,h/Math.max(1,need.size)/.85);bar.style.width=pct*100+'%';paint();
  /* fırça */
  x.fillStyle='#7a5a3a';x.fillRect(px-3,py-34,6,26);x.fillStyle='#d9d9d9';x.fillRect(px-7,py-10,14,5);x.fillStyle='#222';x.beginPath();x.ellipse(px,py-2,9,6,0,0,7);x.fill();
  if(pct>=1&&go.disabled){go.disabled=false;SFX.find();hl.textContent=T('İz ortaya çıktı. Şimdi bantla kaldır.')}};
 cv.onpointerdown=e=>{down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}brush(e)};cv.onpointermove=e=>{if(down)brush(e)};cv.onpointerup=()=>{down=false;paint()};
 go.onclick=()=>{SFX.tap();paint();
  const lifted=document.createElement('canvas');lifted.width=W;lifted.height=H;
  printOn(lifted,seeds[truth],tType,'#1f1f1f');
  const lc=sc.querySelector('.panel');lc.innerHTML='<h3>🔎 '+T('Parmak izi: sen yap')+'</h3><p class="hl">'+T('2) Kaldırılan iziyle aynı olanı kayıtlardan seç.')+'</p><canvas class="top" width="'+W+'" height="'+H+'"></canvas><div class="row"></div>';
  const top=lc.querySelector('.top'),hl2=lc.querySelector('.hl');top.getContext('2d').drawImage(lifted,0,0);top.style.maxHeight='34vh';top.style.objectFit='contain';
  const row=lc.querySelector('.row');let fails=0,done=false;const cs=[];
  const lab=['A','B','C','D'];
  for(let i=0;i<4;i++){const b=document.createElement('button');b.className='cand';const c=document.createElement('canvas');c.width=130;c.height=120;printOn(c,seeds[i],types[i]%4,'#1f1f1f');b.appendChild(c);const sm=document.createElement('small');sm.textContent=lab[i];sm.style.cssText='display:block;color:#333;font-weight:800;padding:2px';b.appendChild(sm);row.appendChild(b);cs.push(b);
   b.onclick=()=>{if(done)return;if(i===truth){done=true;b.classList.add('ok');SFX.win();score({g:fails>1?2:4});hl2.textContent=T('Eşleşti. İz, şüpheli kayıtlarından biriyle aynı.');setTimeout(()=>_lab(s),1400)}else{fails++;SFX.bad();b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');hl2.textContent=T('Hayır. Ana çizgilerin şekline ve yara izine bak.');if(fails>=2)cs[truth].classList.add('hint')}};
  }
 };
};

/* ===== CRIMINAL CASE DÜZENİ: alt sekmeler, şüpheli kartı, mahkeme, aferin ===== */
const cs=document.createElement('style');cs.textContent=`
#tabs{position:fixed;left:0;right:0;bottom:0;z-index:25;display:none;height:46px;background:linear-gradient(#1b1f3a,#0e1024);border-top:2px solid #8d7bff66;box-shadow:0 -6px 20px #0008}
#tabs.on{display:flex}
#tabs button{flex:1;border:0;background:none;color:#cfd3ff;font:700 12px system-ui;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;border-right:1px solid #ffffff14;padding:0 4px}
#tabs button b{font-size:18px}
#tabs button.cur{background:linear-gradient(#3b44c8,#2a2f94);color:#fff;box-shadow:inset 0 3px 0 #ffd54f}
.lscape~#tabs,.lscape #tabs{display:none}
.tabov{position:fixed;inset:0;z-index:70;background:#0b0d1aef;display:flex;flex-direction:column;padding:12px 16px 56px;color:#fff;overflow:auto}
.tabov h3{font-size:18px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center}.tabov h3 button{background:#d6293f;border:0;color:#fff;border-radius:10px;padding:6px 12px;font-weight:800;cursor:pointer}
.tabov .grid,.tabov .pcard{flex:none}
.tabov .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.tabov .it{background:#1c2250;border:2px solid #8d7bff55;border-radius:12px;padding:10px;display:flex;gap:10px;align-items:flex-start}
.tabov .it b{display:block;font-size:14px}.tabov .it small{display:block;opacity:.8;line-height:1.35;font-size:12px;margin-top:2px}.tabov .it .e{font-size:28px}
.tabov .it img{width:90px;height:56px;object-fit:cover;border-radius:8px}
.pcard{background:linear-gradient(#2f6fb1,#1f4f86);border:3px solid #9fd0ff;border-radius:14px;padding:8px;position:relative;color:#fff;text-align:center;overflow:hidden}
.pcard .hd{background:#0d2a4e;border-radius:8px;padding:4px 8px;font-weight:900;letter-spacing:.5px;font-size:13px;color:#cfe8ff}
.pcard .pr{display:flex;gap:8px;margin-top:6px;align-items:center;text-align:left}
.pcard .pr .av{width:64px;height:64px;border-radius:10px;border:2px solid #fff;background-size:cover;background-position:50% 15%;flex:none}
.pcard .pr small{display:block;opacity:.9;font-size:11px;line-height:1.35}
.pcard .ic{display:flex;gap:6px;margin-top:6px;justify-content:center}
.pcard .ic span{width:38px;height:38px;border-radius:8px;background:#0d2a4e;border:2px solid #6aa7e6;display:grid;place-items:center;font-size:17px}
.pcard .ic span.q{opacity:.55;font-weight:900}
.pcard .ic span.m{border-color:#7dff9b;background:#12532a}
.pcard .stp{position:absolute;right:4px;top:-2px;transform:rotate(-8deg);color:#ff3b5c;border:3px solid #ff3b5c;border-radius:8px;padding:1px 6px;font-weight:900;font-size:13px;background:#fffd}
.court{display:flex;flex-direction:column;gap:10px;align-items:center;min-height:0}
.court .bench{width:min(560px,92%);height:110px;border-radius:14px 14px 0 0;background:repeating-linear-gradient(90deg,#6b3f1d 0 16px,#5a3216 16px 32px);border:3px solid #3a200d;position:relative;box-shadow:inset 0 -20px 30px #0006}
.court .judge{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);width:84px;height:96px;border-radius:50% 50% 8px 8px;background-size:cover;background-position:50% 18%;border:3px solid #111;box-shadow:0 0 0 4px #1a1a1a}
.court .scale{position:absolute;right:14px;top:6px;font-size:34px}
.wd{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;background:#000a;animation:up .3s}
.wd .bd{background:#0f1c3a;border:4px solid #ffd54f;border-radius:20px;padding:18px 34px;text-align:center;box-shadow:0 0 40px #ffd54f88;transform:rotate(-4deg);animation:stamp .5s ease}
.wd .bd i{font-style:normal;font-size:64px;display:block}.wd .bd b{display:block;font-size:44px;letter-spacing:4px;color:#ffd54f;text-shadow:0 3px 0 #7a5d00}.wd .bd span{display:block;margin-top:6px;opacity:.85}
.scr.talk .dlg{background:#fbfbfb!important;color:#1d2433!important;border:2px solid #cfd6e6!important;border-radius:12px!important;box-shadow:0 6px 20px #0007!important}
.scr.talk .dlg *{color:inherit}
`;document.head.appendChild(cs);

/* takip: bu bölümün mekânları, laboratuvar sonuçları, şüpheliler */
const TRK={scenes:[],labs:[],sus:[],prof:null,tr:{},cul:null,ch:-1};
const trkReset=()=>{if(TRK.ch!==chI){TRK.ch=chI;TRK.scenes=[];TRK.labs=[];TRK.sus=[];TRK.prof=null;TRK.tr={};TRK.cul=null}};
const tabs=document.createElement('div');tabs.id='tabs';
const TB=[['scene','🔎','Suç Mahalleri'],['kit','🧰','Adli Kit'],['lab','🧪','Laboratuvar'],['sus','🕵️','Şüpheliler']];
tabs.innerHTML=TB.map(t=>'<button data-t="'+t[0]+'"><b>'+t[1]+'</b><span>'+T(t[2])+'</span></button>').join('');
(document.getElementById('wrap')||document.body).appendChild(tabs);
const ICO=['🩸','✋','👓'];
function pcard(id,full){const P=PEOPLE[id]||{n:'?',r:''},tr=TRK.tr[id],pf=TRK.prof;
 let ic='',match=false;
 if(tr){const ms=tr.map(t=>pf&&pf.includes(t));match=ms.every(Boolean);ic=tr.map((t,i)=>'<span class="'+(ms[i]?'m':'')+'" title="'+t+'">'+ICO[i]+'</span>').join('')}
 else ic=ICO.map(i=>'<span class="q">?</span>').join('');
 return '<div class="pcard">'+(match&&full?'<div class="stp">'+T('EŞLEŞME!')+'</div>':'')+'<div class="hd">'+P.n.toLocaleUpperCase('tr')+'</div><div class="pr"><div class="av" style="background-image:url('+img(id)+')"></div><div><small><b>'+P.r+'</b></small>'+(tr?'<small>'+tr.join(' · ')+'</small>':'<small>'+T('Profil bilgisi henüz yok')+'</small>')+'</div></div><div class="ic">'+ic+'</div></div>'}
function openTab(k){trkReset();const ov=document.createElement('div');ov.className='tabov';let h='';
 const name={scene:'Suç Mahalleri',kit:'Adli Kit',lab:'Laboratuvar',sus:'Şüpheliler'}[k];
 if(k==='scene'){h=TRK.scenes.length?TRK.scenes.map(c=>'<div class="it"><img src="'+img(c.scene)+'"><div><b>'+c.title+'</b><small>'+T('Bu mekânda delil arandı.')+'</small></div></div>').join(''):'<p>'+T('Henüz mekân yok.')+'</p>'}
 if(k==='kit'){const L=(S.ev||[]).map(id=>EV[id]).filter(Boolean);h=L.length?L.map(e=>'<div class="it"><span class="e">'+e.i+'</span><div><b>'+e.n+'</b><small>'+e.d+'</small></div></div>').join(''):'<p>'+T('Henüz delil toplanmadı.')+'</p>'}
 if(k==='lab'){h=TRK.labs.length?TRK.labs.map(l=>'<div class="it"><span class="e">🧪</span><div><b>'+l.title+'</b><small>'+l.rows.map(r=>r[0]+': '+r[1]).join('<br>')+'</small></div></div>').join(''):'<p>'+T('Henüz rapor yok.')+'</p>'}
 if(k==='sus'){h=TRK.sus.length?'<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">'+TRK.sus.map(id=>pcard(id,true)).join('')+'</div>':'<p>'+T('Henüz şüpheli yok.')+'</p>'}
 ov.innerHTML='<h3>'+T(name)+'<button>✕</button></h3>'+(k==='sus'?h:'<div class="grid">'+h+'</div>');
 ov.querySelector('button').onclick=()=>ov.remove();document.body.appendChild(ov)}
tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{const o=document.querySelector('.tabov');if(o)o.remove();openTab(b.dataset.t)});

/* her adımda evreyi işaretle ve takip et */
const PH={search:'scene',give:'kit',match:'kit',order:'kit',lab:'lab',ask:'sus',say:'sus',slip:'sus',arrest:'sus',verdict:'sus'};
for(const k of Object.keys(STEP)){const f=STEP[k];STEP[k]=function(st){trkReset();
  if(k==='search'&&!TRK.scenes.some(c=>c.scene===st.scene))TRK.scenes.push({scene:st.scene,title:st.title||'Olay yeri'});
  if(k==='lab'&&st.rows)TRK.labs.push({title:st.title,rows:st.rows});
  if(k==='ask'&&st.who&&!TRK.sus.includes(st.who)&&PEOPLE[st.who]&&/^p/.test(st.who))TRK.sus.push(st.who);
  if(k==='arrest'){TRK.prof=st.prof;TRK.cul=st.cul;st.sus.forEach(x=>{TRK.tr[x.id]=x.tr;if(!TRK.sus.includes(x.id))TRK.sus.push(x.id)})}
  if(k==='verdict'&&st.list){const g=st.list.find(x=>x.guilty);if(g)TRK.cul=g.id}
  const ph=PH[k];tabs.classList.add('on');tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('cur',b.dataset.t===ph));
  return f.apply(this,arguments)}}

/* tutuklama kartlarına EŞLEŞME damgası */
const _arr=STEP.arrest;STEP.arrest=function(st){_arr(st);const cards=[...app.querySelectorAll('.acard')];cards.forEach((c,i)=>{const x=st.sus[i];if(x&&x.tr.every(t=>st.prof.includes(t))){const d=document.createElement('div');d.className='stp';d.textContent=T('EŞLEŞME!');d.style.cssText='position:absolute;right:4px;top:6px;transform:rotate(-12deg);color:#ff3b5c;border:3px solid #ff3b5c;border-radius:8px;padding:1px 6px;font:900 13px system-ui;background:#fffd;pointer-events:none';c.style.position='relative';c.appendChild(d)}})};

/* ===== MAHKEME + AFERİN ===== */
function wellDone(cb){const w=document.createElement('div');w.className='wd';w.innerHTML='<div class="bd"><i>🚓</i><b>'+T('AFERİN!')+'</b><span>'+T('Dosya kapandı. Katil adalete teslim edildi.')+'</span></div>';document.body.appendChild(w);try{SFX.win()}catch(e){}w.onclick=()=>{w.remove();cb()};setTimeout(()=>{if(w.isConnected){w.remove();cb()}},3600)}
function court(cb){trkReset();const kid=TRK.cul,kn=(PEOPLE[kid]||{n:'Sanık'}).n;const R=typeof rng==='function'?rng(chI*131+7):Math.random;
 let jf='';try{jf=portrait(R,true,'carsi','mahkeme').src}catch(e){}
 const lines=[
  'Duruşmayı açıyorum. Sanığın dosyası karşımda.',
  'Olay yerinden toplanan deliller, laboratuvar raporları ve ifadeler tek bir kişiyi gösteriyor.',
  'Sanığı kasten öldürmekten ağırlaştırılmış müebbet hapis cezasına çarptırıyorum. Duruşma sona erdi.'];
 let i=0;const sc=screen('studio','<div class="court"><div class="bench"><span class="scale">⚖️</span><div class="judge" style="background-image:url('+jf+')"></div></div><div class="dlg" style="width:min(640px,94%);padding:12px 16px;font-size:16px"><b style="color:#2563eb;display:block;font-size:13px">'+T('Yargıç Hilmi Kalkan')+' · '+T('Sanık')+': '+kn+'</b><p class="ct"></p></div><button class="btn" style="width:min(640px,94%)">'+T('Devam ▸')+'</button></div>','talk');
 const ct=sc.querySelector('.ct'),b=sc.querySelector('.btn');
 const show=()=>{ct.textContent=T(lines[i]);try{say(lines[i],'anlat')}catch(e){}b.textContent=i<lines.length-1?T('Devam ▸'):T('Karar ▸')};show();
 b.onclick=()=>{i++;if(i<lines.length)return show();hush();wellDone(cb)}}
const _ti=title;title=function(){tabs.classList.remove('on');return _ti.apply(this,arguments)};
const _ec=endChapter;endChapter=function(){if(window.__courtDone===chI)return _ec();window.__courtDone=chI;court(()=>_ec())};

})();
