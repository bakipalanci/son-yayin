window.BOT=(kotu)=>{const vis=e=>{for(let n=e;n&&n.style;n=n.parentElement)if(n.style.display==='none'||n.hidden)return false;return true};
const wd=document.querySelector('.wd');if(wd){wd.click();return 'aferin'}
const m=[...document.querySelectorAll('.modal')].pop();if(m){const b=m.querySelector('.btn');if(b){b.click();return 'modal'}}
const A=s=>[...app.querySelectorAll(s)].filter(vis),q=s=>A(s)[0];const tx=q('.tx');
if(!app.firstElementChild)return 'none';
if(window.BOT_EK){const r=BOT_EK(A,q,kotu);if(r)return r}
if(q('.scr.oto')){q('.otg').click();return 'otopsi geç'}
if(q('.scr.search')){const sc=app.firstElementChild;if(q('.done')){q('.done').click();return 'arama bitti'}const l=sc._items();if(!l.length)return 'w';sc._tapAt(l[0][0],l[0][1]);return 'ara'}
if(q('.sorgu')){const v=CH[chI].steps.find(s=>s.t==='verdict'),i2=A('.iki2 button'),onk=q('.onk');
 if(onk){const ids=A('.els button').map(b=>b.dataset.k);window.ELLER=(window.ELLER||[]);let id=ids.find(x=>x[0]==='#');if(!id){const cl=q('.bln span')?.textContent;const svu=document.querySelector('.svu').textContent,k=+svu.match(/\d+/)[0]-1;
   const nm=document.querySelector('.np b').textContent,w=v.list.find(x=>PEOPLE[x.id].n===nm);id=w.proof[0]}
  if(ids.filter(x=>x===id).length!==1||new Set(ids).size!==ids.length||ids.length<4)return 'ELYOK '+ids;
  if(kotu&&!q('.els .yok')){const y=A('.els button').find(b=>b.dataset.k!==id);y.click();onk.click();return 'yanlış delil'}
  const b=A('.els button').find(b=>b.dataset.k===id);b.click();if(onk.disabled)return 'w';onk.click();return 'delil koy'}
 if(i2.length){const nm=document.querySelector('.np b').textContent,w=v.list.find(x=>PEOPLE[x.id].n===nm);
  if(q('.hal')){const of=/Masaya|Ayağa|table|shouting|الطاولة|الصراخ|책상|소리치/.test(q('.hal').textContent);i2[(of!==!!kotu)?0:1].click();return 'yaklaşım'}
  if(kotu&&!window.__k){window.__k=1;i2[w.guilty?1:0].click();return 'yanlış yargı'}window.__k=0;i2[w.guilty?0:1].click();return 'yargı'}
 const d=q('.dvm');if(d){d.click();return 'sorgu devam'}return 'w'}
if(q('.yzb')){q('.help').click();return 'yapboz'}
if(q('.mg')){const b=q('.panel>.btn');if(b){b.click();return 'eslesti'}const c=A('.mg .opt').filter(x=>x.textContent==='❔');if(!c.length)return 'w';const p=c.find(x=>x!==c[0]&&x.dataset.i===c[0].dataset.i);c[0].click();p&&p.click();return 'eslestir'}
if(q('.panel.pfx')){const go=q('.go');if(go){go.disabled=false;go.click();return 'iz'}const c=A('.cand');c.forEach(x=>x.click());return 'iz2'}
if(q('.panel.ord')){const o=A('.opt[data-o]').sort((a,b)=>a.dataset.o-b.dataset.o);o[0].click();return 'sira'}
if(q('.acard')){const s=CH[chI].steps.find(x=>x.t==='arrest');const c=A('.acard'),k=s.sus.findIndex(x=>x.id===s.cul);if(kotu&&!c.some(x=>x.disabled)){c[(k+1)%3].click();return 'yanlış tutukla'}c[k].click();return 'tutukla'}
if(q('.stop'))return 'w';
if(q('.evx')){for(const k of ['.a1','.a2','.a3'])q(k)&&q(k).click();q('.ok').click();return 'delil'}
if(q('.opts .opt')){A('.opts .opt')[0].click();return 'sec'}
const lg=q('.lgo');if(lg){if(lg.disabled)return 'w';lg.click();return 'lab'}
const b=A('.btn:not(.alt)').pop()||q('.btn');if(b){b.click();return 'btn'}return 'none'};
