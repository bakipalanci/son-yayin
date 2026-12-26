/* yalnız deneme yapımı: zamanlayıcıları hızlandırır */
(function(){const st=window.setTimeout,si=window.setInterval;window.__st=st.bind(window);window.setTimeout=(f,t,...a)=>st(f,(t||0)/12,...a);window.setInterval=(f,t,...a)=>si(f,Math.max(4,(t||0)/12),...a);
addEventListener('error',e=>console.log('SY_TEST HATA '+(e.message||e.target&&e.target.src||'?')+' '+(e.filename||'').slice(-40)+':'+(e.lineno||'')),true);addEventListener('unhandledrejection',e=>console.log('SY_TEST HATA söz '+(e.reason&&e.reason.message||e.reason)))})();
