/* Son Yayin: yapboz delilleri (yirtik fotograf, yirtik not, kiyilmis belge) */
(function(){
const css=document.createElement('style');css.textContent=".yz{padding:56px 10px 10px;justify-content:flex-start;gap:8px;overflow:hidden}.yz .bg{filter:blur(8px) brightness(.35)}.scr.yz>:nth-child(3){margin-top:0}.yzbar{display:flex;justify-content:space-between;font-weight:800;font-size:14px}.yzwrap{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;container-type:size}.yzb{position:relative;width:min(92cqw,70cqh);aspect-ratio:3/4;touch-action:none;user-select:none;-webkit-user-select:none;background:#0007;outline:2px dashed #fff4;outline-offset:6px}.yzb canvas{position:absolute;pointer-events:none;filter:drop-shadow(0 2px 4px #000b);transition:left .18s,top .18s}.yzb canvas.sel{filter:drop-shadow(0 0 8px #ffd54f) brightness(1.2);z-index:3}.yzb canvas.drag{transition:none;z-index:4;scale:1.06}.yzb canvas.ok{filter:none}.yzb canvas.new{animation:yzok .5s}@keyframes yzok{40%{filter:brightness(1.8) drop-shadow(0 0 10px #4cff8a)}}.yzfull{width:min(60%,32vh);align-self:center;border-radius:6px;box-shadow:0 10px 30px #000;rotate:-2deg}.stars{font-size:34px;letter-spacing:6px;color:#ffd54f}.yzres .stamp{font-size:19px;padding:5px 12px;white-space:nowrap}";document.head.appendChild(css);
const W=600,H=800,PAD=22;
function wrapText(c,t,x,y,max,lh){let line='';for(const w of t.split(' ')){const n=line?line+' '+w:w;if(c.measureText(n).width>max&&line){c.fillText(line,x,y);y+=lh;line=w}else line=n}c.fillText(line,x,y);return y+lh}
function source(s,done){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
if(s.kind==='photo'){const im=new Image();im.onload=()=>{const k=Math.max(W/im.width,H/im.height);c.drawImage(im,(W-im.width*k)/2,0,im.width*k,im.height*k);c.strokeStyle='#f4efe2';c.lineWidth=26;c.strokeRect(13,13,W-26,H-26);done(cv)};im.onerror=()=>done(cv);im.src=img(s.img);return}
const note=s.kind==='note';c.fillStyle=note?'#f1e6c8':'#f6f6f2';c.fillRect(0,0,W,H);c.strokeStyle=note?'#7fa6c955':'#0000001a';c.lineWidth=2;for(let y=150;y<H-20;y+=58){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
c.fillStyle='#a3182b';c.font='bold 42px Georgia,serif';c.fillText(s.head,40,90);c.fillStyle='#1c2340';c.font=(note?'italic 40px ':'36px ')+(note?'Georgia,serif':'"Courier New",monospace');let y=190;for(const l of s.lines)y=wrapText(c,l,40,y,W-80,58);
c.save();c.translate(430,700);c.rotate(-.25);c.strokeStyle=c.fillStyle='#c4233bcc';c.lineWidth=6;c.strokeRect(-130,-40,260,70);c.font='bold 36px sans-serif';c.textAlign='center';c.fillText('GİZLİ',0,10);c.restore();done(cv)}
function pieces(full,cols,rows,seed,torn){const R=rng(seed*53+11),w=W/cols,h=H/rows,N=6,J=torn?13:0;
const V=[],Hh=[];for(let x=0;x<=cols;x++){V[x]=[];for(let y=0;y<rows;y++){const p=[];for(let i=0;i<=N;i++)p.push([x*w+((x&&x<cols&&i&&i<N)?(R()-.5)*2*J:0),y*h+h*i/N]);V[x][y]=p}}
for(let y=0;y<=rows;y++){Hh[y]=[];for(let x=0;x<cols;x++){const p=[];for(let i=0;i<=N;i++)p.push([x*w+w*i/N,y*h+((y&&y<rows&&i&&i<N)?(R()-.5)*2*J:0)]);Hh[y][x]=p}}
const out=[];for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const poly=[].concat(Hh[y][x],V[x+1][y],Hh[y+1][x].slice().reverse(),V[x][y].slice().reverse());const cv=document.createElement('canvas');cv.width=w+PAD*2;cv.height=h+PAD*2;const c=cv.getContext('2d');c.translate(PAD-x*w,PAD-y*h);c.beginPath();poly.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.save();c.clip();c.drawImage(full,0,0);c.restore();c.strokeStyle='rgba(255,252,240,.85)';c.lineWidth=torn?4:2;c.stroke();out.push(cv)}return out}
const best=()=>{try{return JSON.parse(localStorage.getItem('sonyayin_yz'))||{}}catch(e){return{}}};
STEP.puzzle=function(s){const n=s.cols*s.rows,par=n*6;if(typeof hush==='function')hush();
const sc=screen(s.bg||'studio','<div class="stitle">🧩 '+s.title+'</div><div class="yzbar"><span class="t"></span><span class="p"></span></div><div class="clock"><b></b></div><div class="yzwrap"><div class="yzb"></div></div><p class="ask">'+(s.kind==='shred'?'Şeritleri doğru sıraya diz.':'Parçaları yerine oturt.')+' Sürükle ya da iki parçaya sırayla dokun. Hızlı olan çok puan alır!</p><div class="sbar"><button class="mini peek">👁️ Göz at (+5 sn)</button><button class="btn alt help" style="display:none">🚓 Komiser tamamlasın (puansız)</button></div>','yz');
const board=sc.querySelector('.yzb'),tT=sc.querySelector('.t'),tP=sc.querySelector('.p'),bar=sc.querySelector('.clock b');
const pts=t=>100+Math.round(Math.max(0,par-t)*20);let time=0,over=false,sel=null,full,at=[],els=[],drag=null;
const upd=()=>{tT.textContent='⏱ '+time.toFixed(1)+' sn';tP.textContent='⭐ '+pts(time)+' puan';bar.style.width=Math.max(0,100-time/par*100)+'%'};
const place=i=>{const e=els[at[i]],x=i%s.cols,y=i/s.cols|0,w=W/s.cols,h=H/s.rows;e.style.left=((x*w-PAD)/W*100)+'%';e.style.top=((y*h-PAD)/H*100)+'%';e.classList.toggle('ok',at[i]===i)};
const slot=e=>{const r=board.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*s.cols),y=Math.floor((e.clientY-r.top)/r.height*s.rows);return x<0||y<0||x>=s.cols||y>=s.rows?-1:y*s.cols+x};
const unsel=()=>{if(sel!==null)els[at[sel]].classList.remove('sel');sel=null};
const swap=(a,b)=>{[at[a],at[b]]=[at[b],at[a]];let good=0;for(const i of [a,b]){place(i);if(at[i]===i){good++;const e=els[at[i]];e.classList.remove('new');void e.offsetWidth;e.classList.add('new')}}good?SFX.find():SFX.tap();if(at.every((v,i)=>v===i))finish(false)};
board.onpointerdown=e=>{const i=slot(e);if(over||i<0||at[i]===i)return;e.preventDefault();try{board.setPointerCapture(e.pointerId)}catch(x){}drag={i,x:e.clientX,y:e.clientY,moved:false}};
board.onpointermove=e=>{if(!drag||over)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>8)drag.moved=true;if(drag.moved){const c=els[at[drag.i]];c.classList.add('drag');c.style.translate=dx+'px '+dy+'px'}};
board.onpointercancel=()=>{if(!drag)return;const c=els[at[drag.i]];c.classList.remove('drag');c.style.translate='';drag=null};
board.onpointerup=e=>{if(!drag||over)return;const d=drag;drag=null;const c=els[at[d.i]];c.classList.remove('drag');c.style.translate='';const j=slot(e);
if(d.moved){unsel();if(j>=0&&j!==d.i&&at[j]!==j)swap(d.i,j);return}
if(sel===null){sel=d.i;c.classList.add('sel');SFX.tap()}else if(sel===d.i)unsel();else{const a=sel;unsel();swap(a,d.i)}};
sc.querySelector('.peek').onclick=()=>{if(over||!full)return;time+=5;upd();const m=el('<canvas width="600" height="800" style="left:0;top:0;width:100%;height:100%;z-index:6"></canvas>');m.getContext('2d').drawImage(full,0,0);board.appendChild(m);setTimeout(()=>m.remove(),1500)};
function finish(helped){if(over)return;over=true;clearInterval(clk);const p=helped?0:pts(time),stars=helped?0:time<=par*.4?3:time<=par*.75?2:1;
const key=s.id,B=best(),rec=!helped&&(!B[key]||time<B[key]);if(rec){B[key]=time;try{localStorage.setItem('sonyayin_yz',JSON.stringify(B))}catch(e){}}
if(!S.pzDone)S.pzDone={};if(!S.pzDone[key]){S.pzDone[key]=1;S.pz=(S.pz||0)+p;if(stars)score({g:stars*3,r:stars*2})}
EV[s.id]={i:s.kind==='photo'?'🖼️':'📄',n:s.ev,d:s.clue};addEv(s.id);
els.forEach(c=>c.classList.add('ok'));SFX.win();const f=el('<div class="fx"></div>');document.getElementById('wrap').appendChild(f);setTimeout(()=>f.remove(),600);
setTimeout(()=>{if(!sc.isConnected)return;const r=screen(s.bg||'studio','<div class="found yzres"><div class="stamp">DELİL ORTAYA ÇIKTI!</div><img class="yzfull" alt="'+s.ev+'" src="'+full.toDataURL('image/jpeg',.85)+'"><div class="stars">'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</div><h3>+'+p+' puan · '+time.toFixed(1)+' sn'+(rec?' · 🏆 Rekor':'')+'</h3><p><b>'+s.ev+':</b> '+s.clue+'</p><p><small>Toplam yapboz puanın: '+(S.pz||0)+'</small></p><button class="btn">Dosyaya ekle ▸</button></div>','talk');r.querySelector('.btn').onclick=next},900)}
sc.querySelector('.help').onclick=()=>{if(!full)return;at=at.map((v,i)=>i);els.forEach((c,i)=>place(i));finish(true)};
let clk;upd();
source(s,cv=>{if(!sc.isConnected)return;full=cv;els=pieces(cv,s.cols,s.rows,s.seed,s.kind!=='shred');const R=rng(s.seed*97+5);at=els.map((c,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(R()*i);[at[i],at[j]]=[at[j],at[i]]}
els.forEach(c=>{c.style.width=(c.width/W*100)+'%';c.style.height=(c.height/H*100)+'%';board.appendChild(c)});at.forEach((v,i)=>place(i));
let last=Date.now();clk=setInterval(()=>{if(!sc.isConnected)return clearInterval(clk);const now=Date.now();if(!document.querySelector('.modal')&&!document.hidden){time+=(now-last)/1000;upd();if(time>par)sc.querySelector('.help').style.display=''}last=now},100)})};
/* delil kayitlari: kayitli oyundan donunce de dosyada gorunsun */
const mk=(id,o)=>{const s=Object.assign({t:'puzzle',id,cols:3,rows:o.kind==='shred'?1:o.kind==='note'?3:4},o);if(o.kind==='shred')s.cols=o.cols||7;EV[id]={i:o.kind==='photo'?'🖼️':'📄',n:o.ev,d:o.clue};return s};
const STORYPZ=[
[0,'bedroom',{kind:'photo',img:'derya',bg:'bedroom',seed:1,title:'Yırtık fotoğrafı birleştir',ev:'Yırtılmış fotoğraf',clue:'Derya\'nın fotoğrafı odada parça parça bulundu. Biri bu kareyi yok etmek istemiş.'}],
[0,'gallery',{kind:'note',bg:'gallery',seed:2,title:'Yırtık notu birleştir',head:'NOT',lines:['Bu gece konuşmamız lazım.','Kimseye söyleme.','Saat 23.40, terminal.'],ev:'Yırtık not',clue:'"Saat 23.40, terminal." Biri o gece buluşma ayarlamış.'}],
[1,'workshop',{kind:'shred',bg:'workshop',seed:3,title:'Kıyılmış belgeyi diz',head:'ATÖLYE KAYDI',lines:['Akşam kapanış: 21.00','Gece kapı tekrar açıldı.','İçeri giren: kayıtsız','Sayfanın devamı koparılmış.'],ev:'Kıyılmış kayıt',clue:'Atölye kapısı kapanıştan sonra tekrar açılmış.'}],
[2,'villa',{kind:'photo',img:'villa',bg:'villa',seed:4,title:'Parçalanmış kareyi birleştir',ev:'Villa fotoğrafı',clue:'Biri villanın fotoğrafını yırtıp saklamış. Kareyi dosyada tut.'}],
[2,'boathouse',{kind:'note',bg:'boathouse',seed:5,title:'Islak mektubu birleştir',head:'MEKTUP',lines:['Beni arayacaklar.','Para meselesini açma.','İskeledeki kayda güvenme.'],ev:'Parçalı mektup',clue:'"Para meselesini açma." Saklanan bir hesap var.'}],
[3,'bedroom',{kind:'shred',cols:9,bg:'bedroom',seed:6,title:'İzleyen Göz\'ün zarfı',head:'SANA',lines:['Her yayını izliyorum.','Bir sonraki dosyayı','ben seçeceğim.','— Göz'],ev:'Göz\'ün mesajı',clue:'İzleyen Göz doğrudan sana yazmış.'}]];
STORYPZ.forEach(([ch,scene,o],k)=>{const st=CH[ch].steps,i=st.findIndex(x=>x.t==='search'&&x.scene===scene);if(i>=0)st.splice(i+1,0,mk('yz'+k,o))});
const _gen=gen;gen=function(n,tc){const c=_gen(n,tc),R=rng(n*131+7),lv=n-STORY,kind=['photo','note','shred'][lv%3],T=c.title.split(': ')[1]||c.title;
const o={kind,bg:c.cover,seed:n+100};
if(kind==='photo')Object.assign(o,{img:c.cover,title:'Yırtık fotoğrafı birleştir',ev:'Olay yeri fotoğrafı',clue:T+' dosyasından yırtık bir kare. Biri görülmesini istememiş.',cols:lv>=12?4:3,rows:lv>=12?5:4});
if(kind==='note')Object.assign(o,{title:'Yırtık notu birleştir',head:'NOT',lines:['Kimse bir şey bilmiyor sanıyorsun.','Üç ifadeden biri yalan.','Kayıtlara iyi bak.'],ev:'İsimsiz not',clue:'"Üç ifadeden biri yalan. Kayıtlara iyi bak."',rows:lv>=12?4:3,cols:lv>=12?4:3});
if(kind==='shred')Object.assign(o,{title:'Kıyılmış belgeyi diz',head:'DOSYA '+(n+1),lines:[T,'Şüpheli sayısı: 3','Her ifadeyi delille','karşılaştır.'],ev:'Kıyılmış dosya sayfası',clue:'Her ifadeyi bir delille karşılaştır.',cols:Math.min(7+(lv/6|0),11)});
const s=mk('yz'+n,o);if(o.cols&&kind!=='shred'){s.cols=o.cols;s.rows=o.rows}const i=c.steps.findIndex(x=>x.t==='give');c.steps.splice(i<0?2:i,0,s);return c};
/* kalin devam butonu + ekranin sag yarisina dokununca gecis */
(function(){const s=document.createElement('style');s.textContent=".scr .btn:not(.alt):not(.stop){min-height:64px;font-size:19px}.cine .btn.go{min-height:72px;font-size:30px}";document.head.appendChild(s);
const wrap=document.getElementById('wrap');let seen=null,since=0;
new MutationObserver(()=>{const c=app.firstElementChild;if(c!==seen){seen=c;since=Date.now()}}).observe(app,{childList:true});
const adv=()=>{const sc=app.querySelector('.scr');if(!sc||sc.matches('.search,.yz')||sc.querySelector('.opt,.evbtn,.logo,.stop'))return null;const b=[...sc.querySelectorAll('.btn')].filter(x=>x.offsetParent);return b.length===1?b[0]:null};
s.textContent+=".gec{position:absolute;top:58px;right:12px;z-index:12;min-width:96px;min-height:48px;background:#d6293f;color:#fff;border:2px solid #fff;border-radius:24px;font-size:17px;font-weight:800;cursor:pointer;box-shadow:0 4px 14px #000a}.scr.hasgec{padding-top:114px}.intro .skip{position:absolute!important;top:14px!important;right:12px!important;bottom:auto!important;left:auto!important;z-index:12;min-height:48px;min-width:96px;font-size:17px}";
const g=el('<button class="gec" hidden>Geç ⏭</button>');wrap.appendChild(g);
const sync=()=>{const on=!!adv(),sc=app.querySelector('.scr');g.hidden=!on;if(sc&&sc.classList.contains('hasgec')!==on)sc.classList.toggle('hasgec',on)};
new MutationObserver(sync).observe(app,{childList:true,subtree:true});sync();
const go=()=>{if(Date.now()-since<350||document.querySelector('.modal'))return;const b=adv();if(b)b.click()};
g.onclick=go;
wrap.addEventListener('click',e=>{const sc=app.querySelector('.scr');if(!sc||!sc.contains(e.target)||e.target.closest('button,a,input,.opts,.grid,.evlist'))return;const r=wrap.getBoundingClientRect();if(e.clientX>=r.left+r.width/2)go()})
})();
})();
