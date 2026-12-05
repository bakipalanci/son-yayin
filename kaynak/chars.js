/* ===== SEMTLER, KİŞİLİKLER VE ÇİZİM PORTRELER ===== */
const IST=[['Esenyurt','kule'],['Beylikdüzü','sahil'],['Başakşehir','site'],['Bahçeşehir','golet'],['Küçükçekmece','golet'],['Avcılar','sahil'],['Bağcılar','carsi'],['Esenler','carsi'],['Fatih','tarihi'],['Üsküdar','sahil'],['Kadıköy','carsi'],['Beşiktaş','carsi'],['Eyüpsultan','tarihi'],['Arnavutköy','site'],['Sultangazi','site'],['Maltepe','sahil'],['Pendik','sahil'],['Ataşehir','kule'],['Şişli','kule'],['Sarıyer','sahil']],
DIS=[['Diyarbakır Sur','tarihi'],['Diyarbakır Bağlar','carsi'],['Diyarbakır Kayapınar','site'],['Diyarbakır Yenişehir','carsi'],['İzmir Karşıyaka','sahil'],['Ankara Keçiören','site'],['Bursa Nilüfer','golet'],['Gaziantep Şahinbey','tarihi'],['Trabzon Ortahisar','sahil'],['Mardin Artuklu','tarihi']];
const SCENE={kule:'Yüksek katlı blokların arasında herkes birbirini asansörden tanıyor.',sahil:'Sahilde rüzgâr sert; dedikodu rüzgârdan hızlı.',site:'Yeni sitelerde kameralar çok, tanıklar az.',golet:'Gölet kenarındaki yürüyüş yolunda herkes bir şey görmüş.',carsi:'Çarşı kalabalık; her esnafın ayrı bir hikâyesi var.',tarihi:'Eski taş sokaklarda sır uzun süre saklanmıyor.'};
const JOBS=['emekli öğretmen','yazılımcı','pazarcı','berber','eczacı','servis şoförü','fırıncı','mimar','market işletmecisi','hemşire','elektrikçi','antikacı','çay ocağı işletmecisi','muhasebe stajyeri','müzisyen','spor antrenörü','çiçekçi','tercüman'];
const VIEWS=['Ben sözümün eriyim, bizde laf bir kere çıkar.','Herkese güvenmem, her şeyi not alırım.','Komşuluk bitti artık, kimse kimsenin kapısını çalmıyor.','Teknoloji yalan söylemez derler, ben pek inanmam.','Soframa gelen herkes misafirimdir, kimseyi ayırmam.','Para gelir gider, itibar bir kere giderse dönmez.','Ben gece insanıyım, gündüz olanlardan pek haberim olmaz.','Aile içindeki mesele televizyona taşınmamalıydı.','Gurbette büyüdüm, burada kimseyi tam çözemedim.','Rüyama bile girse yalan söylemem.','Hayat kısa, ben kimsenin işine karışmam.','Kanıt yoksa konuşmak günahtır bence.','Gençler her şeyi paylaşıyor, biz saklamayı biliriz.','Ben hesabımı bilen insanım, duyguyla iş yapmam.'];
function portrait(R,man,kind,place){const pk=a=>a[Math.floor(R()*a.length)],ch=p=>R()<p;
const skin=pk(['#f6d3b8','#eabf9c','#d9a47e','#c48a63','#a56d49','#7d4f33']),age=22+Math.floor(R()*45),grey=age>52,hair=grey?pk(['#b9b9b9','#8d8d8d','#dcdcdc']):pk(['#17120f','#2e1e14','#55331c','#8a5a2b','#7a2d1b']),cloth=pk(['#2f4b7c','#7c2f3a','#2f6b55','#c9903a','#4a3b63','#33363d','#b9b2a3','#1f6f8b','#8b4a2b','#d46a6a']),c2=pk(['#f2efe8','#e3b448','#222831','#a8c5da','#c94f4f']),
bg=pk([['#274060','#f4a261'],['#1d3557','#a8dadc'],['#3a2e39','#e9c46a'],['#14342b','#9bc1bc'],['#432818','#ffb4a2'],['#22223b','#c9ada7']]);
const p=[],r=(x,y,w,h,f,rx)=>p.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" fill="'+f+'"/>'),e=(x,y,a,b,f)=>p.push('<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>'),d=(s,f,st,w)=>p.push('<path d="'+s+'" fill="'+(f||'none')+'"'+(st?' stroke="'+st+'" stroke-width="'+w+'" stroke-linecap="round"':'')+'/>');
p.push('<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+bg[0]+'"/><stop offset="1" stop-color="'+bg[1]+'"/></linearGradient></defs>');r(0,0,600,1000,'url(#g)');
const dk='rgba(10,12,22,.38)';
if(kind==='kule'||kind==='site')for(let i=0;i<7;i++){const h=(kind==='kule'?330:190)+R()*200,x=i*88-8;r(x,760-h,70,h,dk,4);for(let y=780-h;y<730;y+=38)for(let k=0;k<3;k++)if(ch(.35))r(x+10+k*20,y,9,14,'rgba(255,224,150,.6)')}
else if(kind==='sahil'||kind==='golet'){r(0,590,600,410,'rgba(20,90,130,.55)');for(let i=0;i<9;i++)d('M'+R()*540+' '+(620+i*22)+'h60','','rgba(255,255,255,.35)',3);if(kind==='sahil'){d('M60 590h110l-22 28h-70z',dk);d('M112 500v88h52z','rgba(255,255,255,.6)')}else for(let i=0;i<8;i++){e(i*85+R()*30,565,38,52,'rgba(30,90,55,.75)')}}
else if(kind==='tarihi'){const w=/Diyarbakır/.test(place)?'rgba(35,35,40,.75)':'rgba(120,90,60,.55)';r(0,540,600,460,w);for(let i=0;i<8;i++)r(i*80,505,45,40,w);for(let i=0;i<3;i++)d('M'+(40+i*210)+' 760v-100a45 45 0 0 1 90 0v100z',dk)}
else for(let i=0;i<4;i++){r(i*155,430,140,330,dk,6);for(let k=0;k<5;k++)d('M'+(i*155+k*28)+' 520h28l-14 30z',k%2?'#c94f4f':'#f2efe8')}
p.push('<g transform="translate(300 335) scale(.8) translate(-300 -410)">');const scarf=!man&&ch(/Diyarbakır|Gaziantep|Mardin/.test(place)?.45:.3),long=!man&&ch(.6),sc=pk(['#7c2f3a','#2f4b7c','#2f6b55','#e8e1d5','#8a6d9e','#c9903a','#222831']);
if(scarf)d('M155 420C150 190 450 190 445 420C450 560 500 640 510 720L90 720C100 640 150 560 155 420Z',sc);else if(long)d('M165 400C150 200 450 200 435 400L465 660Q300 720 135 660Z',hair);
const w=man?250:215;d('M'+(300-w)+' 1200V1000C'+(300-w)+' 740 190 665 300 665S'+(300+w)+' 740 '+(300+w)+' 1000V1200Z',cloth);
r(258,545,84,140,skin,30);
const style=pk(man?['takim','gomlek','kazak','yelek','kapuson','onluk']:['ceket','bluz','kazak','trenc','hirka','onluk']);
if(style==='takim'||style==='ceket'||style==='trenc'){d('M240 668L300 840 360 668Z',c2);d('M240 668L300 840 215 780ZM360 668L300 840 385 780Z','rgba(0,0,0,.28)');if(style==='takim')d('M290 690h20l12 110-22 30-22-30z',pk(['#8b1e2d','#1b2a41','#7a5c1e']))}
else if(style==='gomlek'||style==='bluz'){d('M250 668l50 60 50-60 14 18-40 62-24-18-24 18-40-62z',c2);for(let i=0;i<4;i++)e(300,770+i*55,6,6,c2)}
else if(style==='yelek'||style==='hirka'){d('M235 672L300 900 365 672Z',c2);d('M215 690L295 1000M385 690L305 1000','',"rgba(0,0,0,.35)",12)}
else if(style==='kapuson'){d('M200 690Q300 790 400 690Q390 650 300 668Q210 650 200 690Z','rgba(0,0,0,.25)');d('M270 735v90M330 735v90','',c2,7)}
else if(style==='onluk'){r(225,760,150,240,c2,12);d('M235 765L265 672M365 765L335 672','',c2,12)}
else d('M250 670Q300 720 350 670','',c2,16);
if(/Diyarbakır/.test(place)&&man&&ch(.35)){d('M215 668Q300 760 385 668L360 800 300 765 240 800Z','#e8e1d5');d('M235 700l130 40M365 700l-130 40','','#8b1e2d',4)}
const fw=man?118:106,fh=man?148:142;e(300-fw,420,20,30,skin);e(300+fw,420,20,30,skin);e(300,410,fw,fh,skin);
const eye=pk(['#3b2314','#1d1b1a','#3f6b4d','#3d5a80']),lid=ch(.5)?0:3;
for(const x of [253,347]){e(x,398,23,14-lid,'#fff');e(x,399,9,10-lid,eye);e(x+3,395,3,3,'#fff')}
const brow=pk([[368,360,368],[366,366,366],[358,364,374],[374,360,362]]);d('M225 '+brow[0]+'Q252 '+brow[1]+' 280 '+brow[2],'',hair,man?10:6);d('M375 '+brow[0]+'Q348 '+brow[1]+' 320 '+brow[2],'',hair,man?10:6);
d('M300 405Q285 462 296 468Q306 474 316 466','','rgba(90,40,20,.45)',6);
const mouth=pk(['M262 505Q300 530 338 505','M268 512H332','M265 518Q300 498 335 518','M264 503Q305 524 340 497']);d(mouth,'',man?'#8a4a3c':'#b84a55',man?8:11);
if(age>48){d('M232 430q20 10 40 2M368 430q-20 10-40 2M258 340h84','','rgba(90,40,20,.25)',4)}
if(man){const f=pk(['yok','yok','biyik','sakal','kirli']);if(f==='biyik'||f==='sakal')d('M300 478Q270 470 242 502Q272 500 300 492Q328 500 358 502Q330 470 300 478Z',hair);if(f==='sakal')d('M184 430Q190 570 300 578Q410 570 416 430Q400 505 345 520Q300 545 255 520Q200 505 184 430Z',hair);if(f==='kirli')d('M192 470Q215 560 300 560Q385 560 408 470Q380 530 300 532Q220 530 192 470Z','rgba(30,20,15,.28)')}
if(scarf){d('M180 400C170 230 430 230 420 400C400 300 350 285 300 290C250 285 200 300 180 400Z',sc);d('M180 400Q185 540 262 590L220 640Q150 530 180 400ZM420 400Q415 540 338 590L380 640Q450 530 420 400Z',sc);d('M195 330Q300 262 405 330','',c2,7)}
else{const h=man?pk(['kisa','yan','kel','kivir','dalga','kep']):pk(long?['duz','kahkul','dalga']:['topuz','kisa','kivir']);
if(h==='kisa')d('M180 385C165 225 435 225 420 385C400 300 360 295 300 298C240 295 200 300 180 385Z',hair);
else if(h==='yan')d('M178 390C160 215 440 200 424 390C410 320 390 300 365 290C300 340 230 320 200 330Z',hair);
else if(h==='kel'){d('M182 410Q165 330 205 310Q195 360 198 410ZM418 410Q435 330 395 310Q405 360 402 410Z',hair)}
else if(h==='kivir')for(let i=0;i<13;i++){const a=Math.PI*(1+i/12);e(300+Math.cos(a)*112,372+Math.sin(a)*115,34,34,hair)}
else if(h==='dalga')d('M176 400C150 200 450 190 424 400Q405 315 370 320Q340 275 300 310Q260 270 232 325Q195 320 176 400Z',hair);
else if(h==='kep'){d('M182 335C190 205 410 205 418 335Z',cloth);r(170,318,260,30,'#222831',15)}
else if(h==='topuz'){e(300,235,55,48,hair);d('M180 385C165 225 435 225 420 385C385 295 215 295 180 385Z',hair)}
else if(h==='kahkul')d('M176 420C150 200 450 200 424 420L405 330Q300 355 195 330Z',hair);
else d('M176 430C150 200 450 200 424 430Q410 300 300 280Q190 300 176 430Z',hair)}
if(ch(.3)){for(const x of [253,347])p.push('<rect x="'+(x-36)+'" y="374" width="72" height="50" rx="'+(ch(.5)?24:8)+'" fill="none" stroke="#232323" stroke-width="6"/>');d('M289 392h22','','#232323',6)}
if(!man&&!scarf&&ch(.6)){const g=pk(['#e3b448','#f2efe8','#c94f4f']);e(190,462,9,13,g);e(410,462,9,13,g)}
p.push('</g>');const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 1000" width="600" height="1000" preserveAspectRatio="xMidYMid slice">'+p.join('')+'</svg>';
return{src:'data:image/svg+xml;base64,'+btoa(svg),age}}
