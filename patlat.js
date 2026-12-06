/* Son Yayin: ipucu icin patlatma oyunu (3'lu eslestirme) */
(function(){
const N=7,ICONS=['🔍','🔑','💍','📱','📷','✉️'],MOVES=18,TARGET=900;
const rnd=()=>Math.random()*ICONS.length|0;
function runs(g){const hit=new Set();let big=0,max=0;for(let d=0;d<2;d++)for(let a=0;a<N;a++){let st=0;for(let b=1;b<=N;b++){const at=k=>d?k*N+a:a*N+k;if(b<N&&g[at(b)]!==null&&g[at(b)]===g[at(st)])continue;const len=b-st;if(len>=3&&g[at(st)]!==null){max=Math.max(max,len);for(let k=st;k<b;k++)hit.add(at(k));if(len>3)big+=(len-3)*30}st=b}}return{hit,big,max}}
function drop(g){for(let x=0;x<N;x++){let w=N-1;for(let y=N-1;y>=0;y--)if(g[y*N+x]!==null)g[w--*N+x]=g[y*N+x];while(w>=0)g[w--*N+x]=rnd()}}
const sw=(g,a,b)=>{const t=g[a];g[a]=g[b];g[b]=t};
const near=(a,b)=>Math.abs(a%N-b%N)+Math.abs((a/N|0)-(b/N|0))===1;
function movesOf(g){const m=[];for(let i=0;i<N*N;i++)for(const j of [i%N<N-1?i+1:-1,i+N<N*N?i+N:-1]){if(j<0)continue;sw(g,i,j);const n=runs(g).hit.size;sw(g,i,j);if(n)m.push([i,j,n])}return m}
function fresh7(){let g;do{g=Array.from({length:N*N},rnd)}while(runs(g).hit.size||!movesOf(g).length);return g}
window.PATLAT_CORE={N,MOVES,TARGET,runs,drop,sw,movesOf,fresh7};
const css=document.createElement('style');css.textContent=".pt .box{padding:12px;gap:8px;max-height:96vh}.ptg{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;touch-action:none;user-select:none;-webkit-user-select:none;width:min(100%,56vh);align-self:center}.ptg i{aspect-ratio:1;display:grid;place-items:center;font-style:normal;font-size:min(7.5vw,32px);border-radius:10px;background:#262b4a;cursor:pointer;transition:transform .18s,opacity .18s}.ptg i.s{outline:3px solid #ffd54f;transform:scale(1.08)}.ptg i.boom{transform:scale(1.4);opacity:0}.ptg i.c0{background:#1f4e79}.ptg i.c1{background:#7a5a12}.ptg i.c2{background:#5b2a6e}.ptg i.c3{background:#14603f}.ptg i.c4{background:#7a2332}.ptg i.c5{background:#3d4559}.pth{display:flex;justify-content:space-between;font-weight:800}.hot{outline:4px solid #ffd54f!important;animation:pulse 1s infinite}";document.head.appendChild(css);
css.textContent+=".pt .box{overflow:hidden}.ptg{position:relative}.ptg i{will-change:transform}.ptg i.drag{z-index:3;box-shadow:0 0 0 3px #fff,0 6px 16px #000c;filter:brightness(1.35)}.ptg i.boom{animation:ptboom .3s ease-out forwards;transition:none}@keyframes ptboom{35%{transform:scale(1.35);filter:brightness(3)}100%{transform:scale(0);opacity:0}}.ptbit{position:absolute;width:9px;height:9px;border-radius:50%;pointer-events:none;z-index:5;transition:transform .5s ease-out,opacity .5s}.ptword{position:absolute;left:0;right:0;top:40%;text-align:center;font-weight:900;font-size:34px;color:#ffd54f;text-shadow:0 3px 0 #a3182b,0 0 18px #000;z-index:6;pointer-events:none;animation:stamp .35s ease}.ptg.quake{animation:shake .12s 3}";
function boomSound(len,chain){const big=len>=5?2:len===4?1:0;noise(.16+big*.14,.45+big*.2,0,big===2?120:big?400:900);tone(150-big*35,.2+big*.15,'sine',.22);tone(520+chain*120,.12,'triangle',.08,.03);if(big)tone(780+chain*100,.18,'triangle',.08,.12);if(big===2){noise(.45,.4,.16,200);[659,880,1175,1568].forEach((f,i)=>tone(f,.22,'triangle',.07,.18+i*.08))}if(!muted&&navigator.vibrate)try{navigator.vibrate(big===2?[80,40,160]:big?[60,30,60]:35)}catch(e){}}
function effects(box,cells,hit,max,chain){const b=box.getBoundingClientRect();[...hit].forEach(i=>{const r=cells[i].getBoundingClientRect(),x=r.left-b.left+r.width/2,y=r.top-b.top+r.height/2;for(let k=0;k<(max>=4?8:5);k++){const d=document.createElement('span');d.className='ptbit';d.style.cssText='left:'+x+'px;top:'+y+'px;background:'+['#ffd54f','#ff4d63','#4fc3f7','#fff'][k%4];box.appendChild(d);d.getBoundingClientRect();const a=Math.random()*6.28,q=25+Math.random()*(max>=5?90:45);d.style.transform='translate('+Math.cos(a)*q+'px,'+Math.sin(a)*q+'px) scale(.3)';d.style.opacity=0;setTimeout(()=>d.remove(),520)}});
const word=max>=5?'💥 BEŞLİ! MUHTEŞEM!':max===4?'⚡ DÖRTLÜ! SÜPER!':chain>1?'🔥 ZİNCİR x'+chain:'';if(word){const w=document.createElement('div');w.className='ptword';w.textContent=word;box.appendChild(w);setTimeout(()=>w.remove(),700)}
if(max>=4||chain>2){box.classList.remove('quake');void box.offsetWidth;box.classList.add('quake')}}
function play(onWin){const m=modal('<h3>🍬 İpucu için patlat</h3><div class="pth"><span class="mv"></span><span class="sc"></span></div><div class="clock"><b></b></div><div class="ptg"></div><p class="ask">Simgeyi sağa, sola, yukarı ya da aşağı kaydır. 3, 4, 5 yan yana: patlat!</p><button class="mini x">Vazgeç</button>');m.classList.add('pt');
const box=m.querySelector('.ptg');let goal=TARGET,g,left,pts,busy,sel=null,down=null;
const cells=Array.from({length:N*N},(_,i)=>{const c=document.createElement('i');c.dataset.i=i;box.appendChild(c);return c});
const draw=()=>{cells.forEach((c,i)=>{c.textContent=g[i]===null?'':ICONS[g[i]];c.className=(g[i]===null?'':'c'+g[i])+(sel===i?' s':'')});m.querySelector('.mv').textContent='Hamle: '+left;m.querySelector('.sc').textContent=pts+' / '+goal;m.querySelector('.clock b').style.width=Math.min(100,pts/goal*100)+'%'};
const start=()=>{g=fresh7();left=MOVES;pts=0;busy=false;sel=null;draw()};
const wait=t=>new Promise(r=>setTimeout(r,t));
const step=()=>({x:cells[1].offsetLeft-cells[0].offsetLeft,y:cells[N].offsetTop-cells[0].offsetTop});
const shift=(i,x,y,ms)=>{cells[i].style.transition=ms?'transform '+ms+'ms cubic-bezier(.3,1.3,.5,1)':'none';cells[i].style.transform=x||y?'translate('+x+'px,'+y+'px)':''};
const calm=i=>{cells[i].style.transition='';cells[i].style.transform=''};
async function slide(a,b,ms){const s=step(),dx=(b%N-a%N)*s.x,dy=((b/N|0)-(a/N|0))*s.y;shift(a,dx,dy,ms);shift(b,-dx,-dy,ms);tone(330,.1,'sine',.06);tone(494,.1,'sine',.05,.07);await wait(ms+30)}
async function fall(){const d=Array(N*N).fill(0);for(let x=0;x<N;x++){let w=N-1;for(let y=N-1;y>=0;y--)if(g[y*N+x]!==null){d[w*N+x]=w-y;w--}const holes=w+1;while(w>=0){d[w*N+x]=holes;w--}}drop(g);draw();const s=step();d.forEach((n,i)=>{if(n)shift(i,0,-n*s.y,0)});box.getBoundingClientRect();d.forEach((n,i)=>{if(n)shift(i,0,0,260)});await wait(290);cells.forEach((c,i)=>calm(i));tone(220,.07,'triangle',.05)}
async function move(a,b){if(busy||!near(a,b))return;busy=true;sel=null;cells[a].classList.remove('s','drag');await slide(a,b,190);if(!m.isConnected)return;sw(g,a,b);cells.forEach((c,i)=>calm(i));draw();let r=runs(g);
if(!r.hit.size){await wait(120);await slide(a,b,190);sw(g,a,b);cells.forEach((c,i)=>calm(i));SFX.bad();busy=false;return draw()}left--;let chain=1;
while(r.hit.size){effects(box,cells,r.hit,r.max,chain);boomSound(r.max,chain);r.hit.forEach(i=>cells[i].classList.add('boom'));pts+=(r.hit.size*10+r.big)*chain;await wait(r.max>=5?520:320);if(!m.isConnected)return;r.hit.forEach(i=>g[i]=null);await fall();draw();r=runs(g);chain++}
if(pts>=goal){SFX.win();await wait(350);if(!m.isConnected)return;m.remove();return onWin()}
if(!left){SFX.bad();const o=document.createElement('button');o.className='btn';o.textContent='Olmadı! Tekrar dene ('+pts+' puan)';m.querySelector('.box').insertBefore(o,m.querySelector('.x'));o.onclick=()=>{o.remove();goal=Math.max(600,goal-150);start()};return}
if(!movesOf(g).length){toast('Hamle kalmadı, karıştırılıyor');g=fresh7()}busy=false;draw()}
const idx=e=>{const c=document.elementFromPoint(e.clientX,e.clientY);return c&&c.parentNode===box?+c.dataset.i:-1};
const clamp1=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const reset=()=>{cells.forEach((c,i)=>{c.classList.remove('drag');if(c.style.transform)shift(i,0,0,150)})};
box.onpointerdown=e=>{const i=idx(e);if(busy||i<0)return;e.preventDefault();try{box.setPointerCapture(e.pointerId)}catch(x){}cells.forEach((c,k)=>calm(k));down={i,x:e.clientX,y:e.clientY,j:-1,moved:false};cells[i].classList.add('drag')};
box.onpointermove=e=>{if(!down||busy)return;const d=down,s=step();let dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)<5&&!d.moved)return;d.moved=true;const h=Math.abs(dx)>Math.abs(dy),col=d.i%N,row=d.i/N|0;
if(h){dx=clamp1(dx,col?-s.x:0,col<N-1?s.x:0);dy=0}else{dy=clamp1(dy,row?-s.y:0,row<N-1?s.y:0);dx=0}
const j=dx>0?d.i+1:dx<0?d.i-1:dy>0?d.i+N:dy<0?d.i-N:-1;if(d.j>=0&&d.j!==j)shift(d.j,0,0,100);d.j=j;shift(d.i,dx,dy,0);if(j>=0)shift(j,-dx,-dy,0)};
box.onpointercancel=()=>{down=null;reset()};
box.onpointerup=e=>{if(!down||busy)return;const d=down;down=null;cells[d.i].classList.remove('drag');
if(d.moved){const s=step(),dist=Math.hypot(e.clientX-d.x,e.clientY-d.y);if(d.j>=0&&dist>s.x*.3){sel=null;cells.forEach(c=>c.classList.remove('s'));return move(d.i,d.j)}return reset()}
if(sel!==null&&near(sel,d.i))return move(sel,d.i);sel=sel===d.i?null:d.i;SFX.tap();draw()};
m.querySelector('.x').onclick=()=>m.remove();start()}
window.PATLAT=play;
/* delil arama: ipucu artik oyunla kazaniliyor */
const _search=STEP.search;STEP.search=function(s){_search(s);const sc=app.firstElementChild,h=sc.querySelector('.hint'),pic=sc.querySelector('.pic');h.textContent='🍬 İpucu kazan (patlatma oyunu)';
h.onclick=()=>play(()=>{if(!sc.isConnected)return;const chips=[...sc.querySelectorAll('.chip')],k=chips.findIndex(c=>!c.classList.contains('on'));const p=(HOT[s.scene]||{})[s.find[k]];if(!p)return;const r=el('<div class="ring" style="left:'+p[0]+'%;top:'+p[1]+'%"></div>');pic.appendChild(r);try{r.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}catch(e){}toast('İpucu kazandın! 💡');setTimeout(()=>r.remove(),4000)})};
/* yuzlestirme: dogru delili oyunla ogren */
let cur=null;const _conf=STEP.confront;STEP.confront=function(s){cur=s;_conf(s)};
const add=()=>{const sc=app.querySelector('.scr.confront');if(!sc||!cur||!sc.querySelector('.grid')||sc.querySelector('.ptb'))return;const s=cur,b=el('<button class="mini ptb">🍬 İpucu kazan (patlatma oyunu)</button>');b.onclick=()=>play(()=>{const e=[...sc.querySelectorAll('.evbtn')].find(x=>s.ok.includes(x.dataset.ev));if(e){e.classList.add('hot');e.scrollIntoView({block:'nearest'});toast('Doğru delil parlıyor 💡')}});sc.appendChild(b)};
new MutationObserver(add).observe(app,{childList:true});
})();
