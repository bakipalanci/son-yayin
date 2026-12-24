/* ===== DİKEY EKRAN: telefon dik tutularak oynanır; yan çevrilirse yatay düzen de çalışır ===== */
(function(){
const st=document.createElement('style');st.textContent=`
#hud{padding-top:calc(8px + env(safe-area-inset-top))}
#tabs{height:calc(46px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom)}
.acard .av{background-position:50% 15%}
/* olay yeri: resim kaydırılmaz. Dik ekranda iki parça (sol, sağ), yan ekranda bütün. Üstüne karartma ve ışık binmez. */
#app .lscape .lstage::before,#app .lscape .lstage::after,#app .lscape .stage .pic::after{display:none!important}
#app .lscape .lstage img{filter:contrast(1.04) saturate(1.1) brightness(1.06)!important}
#app .lscape .lstage{cursor:pointer;touch-action:manipulation!important;background:#0b0e16;scrollbar-width:none}
#app .lscape .lad{flex:1;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#ffd54a}
#app .lscape .lyan{display:flex;gap:8px;padding:6px 10px;background:#1b2233;flex:none}
#app .lscape .lyan button{flex:1 1 0;min-width:0;min-height:40px;border:2px solid #4a5680;border-radius:12px;background:#28324f;color:#cfd3ff;font:700 15px system-ui;cursor:pointer}
#app .lscape .lyan button.on{background:#4f5be0;border-color:#ffd54f;color:#fff}#app .lscape .lyan button b{color:#ffd54f;margin-inline-start:4px}
#app .lscape .lyan button.ok b{color:#7dff9b}
#app .lscape .lyar{margin:0;color:#cfd3ff;font:500 13px/1.35 system-ui;text-align:center}
#app .lscape .lwd{border:2px solid #56649a;cursor:pointer;color:#fff;font:700 15px/1.2 system-ui;border-radius:12px;padding:8px 10px;min-height:44px;text-align:center}
#app .lscape .lwd i{font-style:normal}
#app .lscape .lwd.ev{background:#a8380b;border-color:#ff9a5c}
#app .lscape .lwd.var{background:#17402a;border-color:#2e9e57;color:#9fe5b8;opacity:.75}
#app .lscape .lw{max-height:none;overflow:visible}
#app .lscape .hint{min-height:46px;font-size:22px;padding:4px 18px;cursor:pointer}#app .lscape .hint small{display:inline;font-size:14px;margin-inline-start:6px;font-weight:700}
.parla{position:absolute;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;z-index:4;background:radial-gradient(circle,#ffe27a66,#ffd54f33 55%,#ffd54f00 72%);box-shadow:0 0 0 3px #ffe27acc,0 0 30px #ffd54f;animation:parla 1.2s ease-in-out infinite}
@keyframes parla{50%{opacity:.45}}
@media (orientation:landscape){
 #app .scr.search.lscape{display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr) minmax(170px,24vw);padding-left:env(safe-area-inset-left)!important;padding-right:env(safe-area-inset-right)!important}
 #app .lscape .ltop{grid-column:1/-1}#app .lscape .lyan{display:none}#app .lscape .lstage{height:auto;min-height:0}
 #app .lscape .lbar{flex-direction:column;align-items:stretch;overflow-y:auto;gap:6px}
 #app .lscape .lw{flex:0 0 auto;flex-direction:column;flex-wrap:nowrap}#app .lscape .lwd{min-height:34px;padding:4px 8px;font-size:13px}
 #app .lscape .lyar{font-size:11px}#app .lscape .btn.done{white-space:normal}
}
@media (orientation:portrait){
 #app .lscape .ltop{padding:calc(8px + env(safe-area-inset-top)) 12px 6px;font-size:15px}
 #app .lscape .lbar{flex:1 1 auto;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));min-height:0;overflow-y:auto}
 #app .lscape .lw{flex:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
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
 .court .dlg{display:block}.court .bench{width:100%;height:150px}.court .judge{width:104px;height:124px}
 .logo .btn{min-height:52px}
}
@media (orientation:portrait) and (max-height:700px){
 .scr .btn:not(.alt):not(.stop){min-height:52px}.cine .btn.go{min-height:56px}
 .st .stage2{min-height:140px}.opt{padding:9px 11px}.logo h1{font-size:40px}
}`;document.head.appendChild(st);
})();
