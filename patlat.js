/* Son Yayin: ipucu icin patlatma oyunu (3'lu eslestirme) */
(function(){
const N=7,ICONS=['🔍','🔑','💍','📱','📷','✉️'],MOVES=15,TARGET=1200;
const rnd=()=>Math.random()*ICONS.length|0;
function runs(g){const hit=new Set();let big=0;for(let d=0;d<2;d++)for(let a=0;a<N;a++){let st=0;for(let b=1;b<=N;b++){const at=k=>d?k*N+a:a*N+k;if(b<N&&g[at(b)]!==null&&g[at(b)]===g[at(st)])continue;const len=b-st;if(len>=3&&g[at(st)]!==null){for(let k=st;k<b;k++)hit.add(at(k));if(len>3)big+=(len-3)*30}st=b}}return{hit,big}}
function drop(g){for(let x=0;x<N;x++){let w=N-1;for(let y=N-1;y>=0;y--)if(g[y*N+x]!==null)g[w--*N+x]=g[y*N+x];while(w>=0)g[w--*N+x]=rnd()}}
const sw=(g,a,b)=>{const t=g[a];g[a]=g[b];g[b]=t};
const near=(a,b)=>Math.abs(a%N-b%N)+Math.abs((a/N|0)-(b/N|0))===1;
function movesOf(g){const m=[];for(let i=0;i<N*N;i++)for(const j of [i%N<N-1?i+1:-1,i+N<N*N?i+N:-1]){if(j<0)continue;sw(g,i,j);const n=runs(g).hit.size;sw(g,i,j);if(n)m.push([i,j,n])}return m}
function fresh7(){let g;do{g=Array.from({length:N*N},rnd)}while(runs(g).hit.size||!movesOf(g).length);return g}
window.PATLAT_CORE={N,MOVES,TARGET,runs,drop,sw,movesOf,fresh7};
const css=document.createElement('style');css.textContent=".pt .box{padding:12px;gap:8px;max-height:96vh}.ptg{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;touch-action:none;user-select:none;-webkit-user-select:none;width:min(100%,56vh);align-self:center}.ptg i{aspect-ratio:1;display:grid;place-items:center;font-style:normal;font-size:min(7.5vw,32px);border-radius:10px;background:#262b4a;cursor:pointer;transition:transform .18s,opacity .18s}.ptg i.s{outline:3px solid #ffd54f;transform:scale(1.08)}.ptg i.boom{transform:scale(1.4);opacity:0}.ptg i.c0{background:#1f4e79}.ptg i.c1{background:#7a5a12}.ptg i.c2{background:#5b2a6e}.ptg i.c3{background:#14603f}.ptg i.c4{background:#7a2332}.ptg i.c5{background:#3d4559}.pth{display:flex;justify-content:space-between;font-weight:800}.hot{outline:4px solid #ffd54f!important;animation:pulse 1s infinite}";document.head.appendChild(css);
function play(onWin){const m=modal('<h3>🍬 İpucu için patlat</h3><div class="pth"><span class="mv"></span><span class="sc"></span></div><div class="clock"><b></b></div><div class="ptg"></div><p class="ask">3 aynı simgeyi yan yana getir. Zincirleme patlamalar çok puan!</p><button class="mini x">Vazgeç</button>');m.classList.add('pt');
const box=m.querySelector('.ptg');let g,left,pts,busy,sel=null,down=null;
const cells=Array.from({length:N*N},(_,i)=>{const c=document.createElement('i');c.dataset.i=i;box.appendChild(c);return c});
const draw=()=>{cells.forEach((c,i)=>{c.textContent=g[i]===null?'':ICONS[g[i]];c.className=(g[i]===null?'':'c'+g[i])+(sel===i?' s':'')});m.querySelector('.mv').textContent='Hamle: '+left;m.querySelector('.sc').textContent=pts+' / '+TARGET;m.querySelector('.clock b').style.width=Math.min(100,pts/TARGET*100)+'%'};
const start=()=>{g=fresh7();left=MOVES;pts=0;busy=false;sel=null;draw()};
const wait=t=>new Promise(r=>setTimeout(r,t));
async function move(a,b){if(busy||!near(a,b))return;busy=true;sel=null;sw(g,a,b);draw();let r=runs(g);if(!r.hit.size){SFX.bad();await wait(220);sw(g,a,b);busy=false;return draw()}left--;let chain=1;
while(r.hit.size){r.hit.forEach(i=>cells[i].classList.add('boom'));pts+=(r.hit.size*10+r.big)*chain;tone(440+chain*160,.15,'triangle',.07);if(chain>1)toast('ZİNCİR x'+chain+' 🔥');await wait(230);if(!m.isConnected)return;r.hit.forEach(i=>g[i]=null);drop(g);draw();await wait(200);r=runs(g);chain++}
if(pts>=TARGET){SFX.win();await wait(350);if(!m.isConnected)return;m.remove();return onWin()}
if(!left){SFX.bad();const o=document.createElement('button');o.className='btn';o.textContent='Olmadı! Tekrar dene ('+pts+' puan)';m.querySelector('.box').insertBefore(o,m.querySelector('.x'));o.onclick=()=>{o.remove();start()};return}
if(!movesOf(g).length){toast('Hamle kalmadı, karıştırılıyor');g=fresh7()}busy=false;draw()}
const idx=e=>{const c=document.elementFromPoint(e.clientX,e.clientY);return c&&c.parentNode===box?+c.dataset.i:-1};
box.onpointerdown=e=>{const i=idx(e);if(busy||i<0)return;e.preventDefault();down={i,x:e.clientX,y:e.clientY}};
box.onpointerup=e=>{if(!down||busy)return;const d=down;down=null;const dx=e.clientX-d.x,dy=e.clientY-d.y;
if(Math.hypot(dx,dy)>14){const j=Math.abs(dx)>Math.abs(dy)?(dx>0?(d.i%N<N-1?d.i+1:-1):(d.i%N?d.i-1:-1)):(dy>0?d.i+N:d.i-N);if(j>=0&&j<N*N)move(d.i,j);return}
if(sel!==null&&near(sel,d.i))return move(sel,d.i);sel=sel===d.i?null:d.i;SFX.tap();draw()};
m.querySelector('.x').onclick=()=>m.remove();start()}
window.PATLAT=play;
/* delil arama: ipucu artik oyunla kazaniliyor */
const _search=STEP.search;STEP.search=function(s){_search(s);const sc=app.firstElementChild,h=sc.querySelector('.hint'),pic=sc.querySelector('.pic');h.textContent='🍬 İpucu kazan (patlatma oyunu)';
h.onclick=()=>play(()=>{if(!sc.isConnected)return;const chips=[...sc.querySelectorAll('.chip')],k=chips.findIndex(c=>!c.classList.contains('on'));const p=(HOT[s.scene]||{})[s.find[k]];if(!p)return;const r=el('<div class="ring" style="left:'+p[0]+'%;top:'+p[1]+'%"></div>');pic.appendChild(r);toast('İpucu kazandın! 💡');setTimeout(()=>r.remove(),4000)})};
/* yuzlestirme: dogru delili oyunla ogren */
let cur=null;const _conf=STEP.confront;STEP.confront=function(s){cur=s;_conf(s)};
const add=()=>{const sc=app.querySelector('.scr.confront');if(!sc||!cur||!sc.querySelector('.grid')||sc.querySelector('.ptb'))return;const s=cur,b=el('<button class="mini ptb">🍬 İpucu kazan (patlatma oyunu)</button>');b.onclick=()=>play(()=>{const e=[...sc.querySelectorAll('.evbtn')].find(x=>s.ok.includes(x.dataset.ev));if(e){e.classList.add('hot');e.scrollIntoView({block:'nearest'});toast('Doğru delil parlıyor 💡')}});sc.appendChild(b)};
new MutationObserver(add).observe(app,{childList:true});
})();
