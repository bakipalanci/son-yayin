/* ===== DİKEY EKRAN: telefon dik tutularak oynanır; yan çevrilirse yatay düzen de çalışır ===== */
(function(){
const st=document.createElement('style');st.textContent=`
#hud{padding-top:calc(8px + env(safe-area-inset-top))}
#tabs{height:calc(46px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom)}
.acard .av{background-position:50% 15%}
.lmap{display:none}
@media (orientation:portrait){
 #wrap{max-width:620px}
 .scr:not(.search){padding-top:calc(60px + env(safe-area-inset-top))}
 .gec{top:calc(58px + env(safe-area-inset-top))!important}
 .scr.hasgec{padding-top:calc(114px + env(safe-area-inset-top))!important}
 .scr{padding-bottom:calc(72px + env(safe-area-inset-bottom))!important}
 /* alt sekmeler: simge üstte, yazı altta */
 #tabs{height:calc(58px + env(safe-area-inset-bottom))}
 #tabs button{flex-direction:column;gap:1px;font-size:11px;line-height:1.1;padding:4px 2px}
 #tabs button b{font-size:21px;line-height:1.1}
 .tabov{padding:calc(12px + env(safe-area-inset-top)) 14px calc(72px + env(safe-area-inset-bottom))}
 .tabov .grid{grid-template-columns:1fr!important}
 /* olay yeri: resim ekranın boyunu doldurur, sağa sola kaydırılır */
 .lscape .ltop{flex-wrap:wrap;gap:4px 10px;padding:calc(6px + env(safe-area-inset-top)) 12px 6px;font-size:15px}
 .lscape .ltop>span:nth-child(3){order:-1;flex:1 0 100%;text-align:center;font-size:17px;color:#ffd54a}
 .lscape .lcb i{padding:2px 8px;font-size:12px}
 .lscape .lbar{flex-wrap:wrap;gap:6px 10px;padding:8px 10px calc(8px + env(safe-area-inset-bottom))}
 .lscape .lw{order:-1;flex:1 0 100%;max-height:72px;justify-content:center;align-content:flex-start;gap:6px}
 .lscape .lwd{font-size:15px;padding:5px 11px;border-radius:9px}
 .lscape .lcnt{flex:1;text-align:start;font-size:22px}.lscape .lcnt small{display:inline;font-size:13px;margin-inline-start:6px}
 .lscape .hint{font-size:26px;padding:6px 26px}.lscape .hint small{font-size:12px}
 .lscape .btn.done{flex:1 0 100%;order:9}
 .lscape .lzoom{right:10px;top:auto;bottom:12px}.lscape .lzoom button{width:44px;height:44px;font-size:22px}
 .lmap{display:block;position:absolute;left:10px;bottom:12px;width:132px;aspect-ratio:16/9;border:2px solid #fff;border-radius:8px;overflow:hidden;z-index:5;box-shadow:0 4px 14px #000a}
 .lmap img{width:100%;height:100%;object-fit:cover;filter:brightness(.6)!important;display:block}
 .lmap i{position:absolute;border:2px solid #ffd54a;border-radius:4px;box-shadow:0 0 0 200px #0006;pointer-events:none}
 .found2 b{font-size:22px}
 /* tutuklama: şüpheliler alt alta, profil yan yana okunur */
 .acards{flex-direction:column}
 .acard{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:2px 10px;align-items:center;text-align:start;padding:8px;flex:none}
 .acard .av{grid-row:1/span 2;width:64px;height:64px;margin:0}
 .acard b{font-size:16px;grid-column:2}.acard ul{grid-column:2;margin:0;display:flex;flex-wrap:wrap;gap:2px 8px}.acard li{font-size:12.5px;color:#cfd3ff}
 .acard .cuff{grid-column:3;grid-row:1/span 2;padding:12px 8px;font-size:13px}
 .panel.arr .chip{font-size:13px}
 .panel.ord .opt{padding:11px}
 .pfx canvas.top{max-height:30vh;width:auto;max-width:100%;margin:0 auto}
 .labdoc{font-size:14px}.lres{font-size:14px}
 .scr .evx .acts .btn:not(.alt):not(.stop){font-size:14px;padding:12px 2px;min-height:56px;letter-spacing:-.2px}
 .court .bench{width:100%;height:150px}.court .judge{width:104px;height:124px}
 .logo .btn{min-height:52px}
}
@media (orientation:portrait) and (max-height:700px){
 .scr .btn:not(.alt):not(.stop){min-height:52px}.cine .btn.go{min-height:56px}
 .st .stage2{min-height:140px}.opt{padding:9px 11px}.logo h1{font-size:40px}
}`;document.head.appendChild(st);
/* küçük harita: resmin neresine bakıldığını gösterir, dokununca oraya gider */
let anlat=0;const _s=STEP.search;STEP.search=function(s){_s(s);const sc=app.firstElementChild,stage=sc.querySelector('.stage');if(!stage)return;
const m=el('<div class="lmap"><img alt="" draggable="false" src="'+img(s.scene)+'"><i></i></div>'),k=m.querySelector('i');stage.appendChild(m);
sc._gor=(x,y,w,h,W,H)=>{k.style.cssText='left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%'};
const git=e=>{e.stopPropagation();if(e.type==='pointerup'||(e.type==='pointermove'&&!e.buttons))return;const r=m.getBoundingClientRect();sc._center((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)};
['pointerdown','pointermove','pointerup'].forEach(t=>m.addEventListener(t,git));
if(innerHeight>innerWidth&&anlat++<2)toast('Resmi parmağınla sağa sola kaydır')};
})();
