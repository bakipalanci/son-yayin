/* ===== SONSUZ DOSYALAR ===== */
const STORY=4;
/* her tema: [başlık, kapak, sahne satırları, zaman çizelgesi, 3 şüpheli]
   şüpheli: [rol, ifade, simge, suçlu delili, açıklaması, masum delili, açıklaması] */
const THEMES=[
["Sahte Vasiyet","villa",["Dedenin ölümünden sonra ikinci bir vasiyet ortaya çıktı.","İmza tanıdık, tarih ise şüpheli."],["Dede rahatsızlandı","İlk vasiyet noterde okundu","İkinci vasiyet zarftan çıktı","Aile stüdyoya geldi"],[
["büyük yeğen","O zarfı ilk kez noterde gördüm.","🖨️","Yazıcı kaydı","Vasiyet, noterden iki gün önce onun yazıcısından basılmış.","Yazıcı kaydı temiz","Yazıcısı bir aydır serviste; servis fişi tarihli."],
["bakıcı","İmza günü evde değildim, izinliydim.","🚪","Kapı kayıt defteri","İmza saatinde siteye girişi kayıtlı.","Otobüs kartı","İmza saatinde kartı şehrin öbür ucunda basılmış."],
["eski ortak","Dedeyle yıllardır görüşmüyordum.","📞","Arama dökümü","Son hafta dedeyi on bir kez aramış.","Boş arama dökümü","Üç yıldır tek bir arama bile yok."]]],
["Gece Yarısı Kaçışı","terminal",["Nikâha üç gün kala valiz toplandı.","Ev halkı kaçırılma diyor, komşu başka şey anlatıyor."],["Akşam sofrada tartışma çıktı","Işıklar söndü","Sokakta bir araç bekledi","Sabah yatak boş bulundu"],[
["nişanlı","Gece boyunca telefonum kapalıydı, uyuyordum.","📶","Baz istasyonu kaydı","Telefonu gece 02.10'da terminal yakınında sinyal vermiş.","Akıllı saat uykusu","Saati 23.00-07.00 arası evde kesintisiz uyku gösteriyor."],
["komşu","O aracı hayatımda görmedim.","🚗","Otopark fotoğrafı","Aynı araç bir hafta önce onun kapısında park etmiş.","Kamera açısı","Penceresinden sokağın o tarafı hiç görünmüyor."],
["kuzen","Ona hiç para vermedim.","🏧","Para transferi","Kaçıştan bir gün önce bilet tutarı kadar para göndermiş.","Hesap hareketi","Hesabında o hafta hiçbir transfer yok."]]],
["Çifte Hayat","bedroom",["Bir adam iki ayrı evde iki ayrı hikâye anlatmış.","Birisi bunu öğrendi ve mesajlar yayıldı."],["İkinci ev tutuldu","İlk şüphe doğdu","Mesajlar akrabalara gönderildi","Yayın hattı arandı"],[
["iş arkadaşı","İkinci evden haberim yoktu.","🔑","Yedek anahtar","İkinci evin yedek anahtarı çekmecesinden çıktı.","Emlakçı ifadesi","Emlakçı onu hiç görmediğini, anahtarı vermediğini söylüyor."],
["baldız","Mesajları ben de herkes gibi sabah aldım.","⏰","Zamanlı gönderim","Mesajlar bir gece önce onun bilgisayarında zamanlanmış.","Okunma saati","Mesajı herkesten sonra, öğlene doğru açmış."],
["ev sahibi","Kiracımla kira dışında konuşmam.","✉️","Tehdit notu","Mesajlardaki yazım hatası onun notlarındakiyle aynı.","Yurt dışı damgası","O hafta yurt dışında; pasaport damgaları tutuyor."]]],
["Atölyedeki Yangın","workshop",["Sigortadan bir hafta sonra atölye yandı.","Kimse yaralanmadı ama herkesin bir hesabı var."],["Sigorta poliçesi yenilendi","Dükkân akşam kapandı","Duman görüldü","İtfaiye geldi"],[
["ortak","O akşam atölyeye uğramadım.","⛽","Benzinlik fişi","Atölyenin yanındaki benzinlikten yangından yarım saat önce bidon almış.","Maç bileti","Yangın saatinde turnikeden geçmiş, şehrin öbür ucunda."],
["çırak","Anahtarım haftalar önce kayboldu.","🗝️","Kilit kaydı","Akıllı kilit o gece onun anahtarıyla açılmış.","Kayıp tutanağı","Anahtar iptal edilmiş, kilit o anahtarı reddediyor."],
["rakip esnaf","Onlarla hiçbir alıp veremediğim yok.","🧾","Teklif mektubu","Dükkânı yok pahasına istemiş, reddedilince 'pişman olursunuz' yazmış.","Ortaklık sözleşmesi","Geçen ay dükkâna ortak olmuş; yanması onu da batırıyor."]]],
["Takipçi","studio",["Genç bir kadın aylardır aynı isimsiz hesaptan mesaj alıyor.","Hesap, evinin içinden detaylar biliyor."],["İlk mesaj geldi","Kapıya çiçek bırakıldı","Hesap evden fotoğraf attı","Kadın yayını aradı"],[
["kurye","O adrese sadece bir kez gittim.","📦","Teslimat rotası","Paketi olmayan günlerde de sokağa on dört kez sapmış.","Vardiya çizelgesi","Mesaj saatlerinin hepsinde başka ilçede dağıtımda."],
["eski ev arkadaşı","Eve ait hiçbir şeyim kalmadı.","📷","Eski kamera hesabı","Evdeki bebek kamerasına hâlâ onun telefonundan giriliyor.","Parola değişikliği","Kamera parolası o taşındıktan sonra değişmiş, girişi yok."],
["yönetici","Sosyal medya kullanmam.","💻","Kurtarma e-postası","İsimsiz hesabın kurtarma adresi onun iş e-postası.","Tuşlu telefon","Tek telefonu tuşlu; bina ağından da hiç bağlantı yok."]]],
["Teknedeki Son Akşam","boathouse",["Bir iş yemeği teknede bitti, ev sahibi eve dönmedi.","Sahil güvenlik sabah boş tekneyi buldu."],["Misafirler tekneye bindi","Tartışma duyuldu","Son bot kıyıya döndü","Boş tekne bulundu"],[
["kaptan","Saat onda inip evime gittim.","⚓","Motor kaydı","Motor gece yarısından sonra onun şifresiyle çalıştırılmış.","Apartman kamerası","22.30'da evine girmiş, sabaha dek çıkmamış."],
["muhasebeci","Hesaplarda hiçbir sorun yoktu.","📊","Silinen tablo","O gece sildiği tabloda büyük bir açık görünüyor.","Denetim raporu","Bağımsız denetim hesapları kuruşu kuruşuna doğruluyor."],
["misafir","Güverteye hiç çıkmadım.","👞","Islak ayakkabı izi","Güvertedeki iz onun özel yapım tabanıyla eşleşiyor.","Revir notu","Deniz tutmuş, gece boyu kamarada hemşireyle kalmış."]]],
["Düğün Sabotajı","bedroom",["Düğün sabahı gelinlik kesilmiş, salon iptal edilmişti.","İptali yapan kişi her şifreyi biliyordu."],["Kına gecesi yapıldı","Salona iptal e-postası gitti","Gelinlik odası kilitlendi","Sabah hasar görüldü"],[
["görümce","Salonun şifresini bilmiyorum.","🔐","Ekran görüntüsü","Telefonunda salon panelinin giriş ekranı duruyor.","Salon kaydı","Panele tanımlı değil; deneme girişi bile yok."],
["terzi","Gelinliği teslim edip çıktım.","✂️","Geri dönüş görüntüsü","Teslimden iki saat sonra makas çantasıyla geri girmiş.","Dükkân kamerası","Teslimden sonra gece yarısına dek dükkânında dikiş dikiyor."],
["eski aday","Düğün tarihini bile bilmiyordum.","📅","Takvim notu","Telefonunda o güne 'son şans' diye alarm kurmuş.","Nöbet listesi","Bütün hafta gemide nöbette, internet erişimi yok."]]],
["Hayali Kiralık Ev","gallery",["Aynı daire için beş aile kapora yatırdı.","İlanı veren ortada yok, hesabı başkasının."],["İlan yayınlandı","Daire gezdirildi","Kaporalar toplandı","İlan silindi"],[
["emlak çalışanı","O daireyi hiç göstermedim.","🎥","Asansör kamerası","Beş ailenin üçüyle asansörde görüntüsü var.","İzin belgesi","Gösterim günlerinde raporlu, memleketinde."],
["kapıcı","Anahtarı kimseye vermem.","💵","Zarf","Dolabında gösterim tarihleri yazılı beş zarf para var.","Anahtar tutanağı","Anahtar o hafta yönetimde imzayla duruyor."],
["hesap sahibi","Hesabımı başkası kullandı.","🏦","Bankamatik görüntüsü","Paraları her seferinde kendisi çekmiş.","Çalıntı kart bildirimi","Kartını ilandan önce çalıntı bildirmiş, banka onaylıyor."]]],
["Gizli Kardeş","villa",["Otuz yıl sonra biri 'ben de bu ailedenim' dedi.","Aynı gece aile albümü ve belgeler kayboldu."],["Yabancı kapıyı çaldı","DNA testi istendi","Albüm kayboldu","Test günü ertelendi"],[
["küçük oğul","Albümün yerini bile bilmem.","🧤","Dolap izi","Albüm dolabında taze parmak izi onun.","Uçuş kartı","Albüm kaybolduğu gece uçakta."],
["hala","Bu kişiyi ilk kez görüyorum.","🖼️","Eski fotoğraf","Cüzdanında o kişinin bebeklik fotoğrafı var.","Hastane yazısı","O yıllarda yurt dışında tedavide, aileyle teması yok."],
["aile avukatı","Test randevusunu ben ertelemedim.","📠","İptal faksı","İptal yazısı onun ofisinden gönderilmiş.","Ofis tadilatı","Ofisi bir haftadır kapalı, hatlar sökülü."]]],
["Şantaj Zarfı","studio",["Üç aileye aynı fotoğraflarla zarf bırakıldı.","Fotoğrafları çeken, hepsinin davetindeydi."],["Davet verildi","Fotoğraflar çekildi","Zarflar bırakıldı","İlk ödeme istendi"],[
["fotoğrafçı","Kartları aynı gece teslim ettim.","💾","Yedek disk","Evindeki diskte zarftaki karelerin kopyası var.","Teslim tutanağı","Kartlar mühürlü teslim edilmiş, kopyalama izi yok."],
["garson","Davette telefonum dolaptaydı.","🤳","Yansıma","Zarftaki bir karede aynada onun telefonu görünüyor.","Dolap kaydı","Dolap gece boyunca hiç açılmamış."],
["davet sahibi","Bu zarflar beni de mağdur etti.","📮","Pul fişi","Zarfların pullarını kendi kartıyla almış.","Hastane girişi","Zarfların bırakıldığı gece acilde serumda."]]]
];
const MEN=['Serkan','Volkan','Onur','Kerem','Sinan','Umut','Barış','Cem','Halil','Yavuz','Erdem','Tarık','Okan','Levent','Doruk','Fikret'],WOMEN=['Seda','Pınar','Melis','Aslı','Nesrin','Gizem','Hülya','Sevgi','Dilan','Ayten','Burcu','Neslihan','Tuğba','İpek','Feride','Yasemin'];
function rng(a){return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gen(n,tc){const R=rng(n*7919+13),pk=a=>a[Math.floor(R()*a.length)],mix=a=>a.map(x=>[R(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const T=THEMES[(n-STORY)%tc],fix_=T[5],loc=fix_?IST.concat(DIS).find(x=>x[0]===fix_)||[fix_,'carsi']:pk(R()<.72?IST:DIS),place=loc[0],kind=loc[1],cul=Math.floor(R()*3),used=[],views=mix(VIEWS),jobs=mix(JOBS);
const sus=T[4].map((s,r)=>{const coin=R()<.5,man=['baldız','görümce','hala'].includes(s[0])?false:['küçük oğul','eski aday'].includes(s[0])?true:coin;let nm;do nm=pk(man?MEN:WOMEN);while(used.includes(nm));used.push(nm);const id='p'+n+'x'+'abc'[r],face=portrait(R,man,kind,place);PEOPLE[id]={n:nm,r:s[0][0].toLocaleUpperCase('tr')+s[0].slice(1)+' · '+jobs[r]+', '+face.age};IMG[id]=face.src;const g=r===cul,e='z'+n+'_'+r;EV[e]={i:g?s[2]:'📌',n:nm+': '+(g?s[3]:s[5]),d:g?s[4]:s[6]};return{id,nm,s,g,e,view:views[r]}});
const steps=[{t:'cine',img:T[1],lines:['AKSOY HATTI – '+place.toLocaleUpperCase('tr'),T[2][0],T[2][1],SCENE[kind]]},
{t:'say',who:'host',bg:'studio',x:place+' dosyası önünde. Üç kişi, üç ifade. Biri yalan söylüyor.'}];
mix(sus).forEach(p=>{steps.push({t:'ask',who:p.id,bg:'studio',pick:2,qs:[['O gün için ne diyorsun?',p.s[1]],['Sen nasıl bir insansın?',p.view],['Neden senden şüphelensinler?',pk(['İnsanlar konuşur, ben bakmam.','Eskiden bir kırgınlık oldu, hepsi bu.','Yanlış zamanda yanlış yerde görülmüşümdür.','Benim saklayacak bir şeyim yok.'])],['Kimden şüpheleniyorsun?',pk(sus.filter(o=>o!==p)).nm+' son günlerde bir tuhaftı, ama günahını almayayım.']]});steps.push({t:'say',who:p.id,bg:'studio',x:p.s[1]})});
steps.push({t:'match',pairs:Math.min(3+Math.floor((n-STORY)/8),8),seed:n});
mix(sus).forEach(p=>steps.push({t:'give',ev:p.e,who:pk(['kadir','selin','host'])}));
if(n%3===0){const p=pk(sus.filter(o=>!o.g));steps.push({t:'slip',who:p.id,flag:'slip'+n,at:2,intro:p.nm+' mikrofon açık kaldı sanmıyor. Dikkatli dinle.',lines:['Yoruldum valla bu işten.','Hiç değilse çay verselerdi.',pk(['Zaten faturasız sattığım malları da sorarlarsa yandım.','Neyse ki kimse kaçak elektrik hattını sormadı.','O parayı kuzenin hesabından aklamasam bu kadar dert olmazdı.','Sahte raporla izin aldığım duyulmasın yeter.']),'Neyse, devam edelim.']})}
steps.push({t:'order',title:'Olayları sırala',items:T[3]});
steps.push({t:'verdict',list:mix(sus).map(p=>({id:p.id,q:p.nm+' ('+p.s[0]+'): “'+p.s[1]+'”',guilty:p.g,proof:[p.e],yes:p.g?p.nm+' delil karşısında çözüldü.':p.nm+' haksız yere gözaltına alındı.',no:p.g?p.nm+' serbest kaldı, dosyada soru işareti var.':p.nm+' aklandı.'}))});
return{title:'Bölüm '+(n+1)+': '+T[0]+' · '+place,cover:T[1],steps}}
function ensure(i,st){if(i<STORY)return;const tc=(st&&st.tc&&st.tcFor===i)?st.tc:THEMES.length;if(st){st.tc=tc;st.tcFor=i}CH[i]=gen(i,tc)}
STEP.match=function(s){const icons=['🔍','📱','🔑','💍','🧾','📷','🗝️','✉️'].slice(0,s.pairs),R=rng(s.seed*31+7),deck=icons.concat(icons).map(x=>[R(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);let open=[],done=0,moves=0,lock=false;
const sc=screen('studio','<div class="panel"><h3>🧠 Delil eşleştir</h3><p class="mv">Aynı iki simgeyi bul.</p><div class="mg" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px"></div></div>','talk');const g=sc.querySelector('.mg');
deck.forEach(ic=>{const b=el('<button class="opt card" style="text-align:center;font-size:26px;min-height:58px">❔</button>');b.dataset.i=ic;b.onclick=()=>{if(lock||b.textContent!=='❔')return;b.textContent=ic;SFX.tap();open.push(b);if(open.length<2)return;moves++;sc.querySelector('.mv').textContent='Hamle: '+moves;const[x,y]=open;open=[];if(x.dataset.i===y.dataset.i){SFX.find();if(++done===icons.length){score({g:moves<=icons.length*2?6:2});const n=el('<button class="btn">Devam ▸</button>');n.onclick=next;sc.querySelector('.panel').appendChild(n)}}else{lock=true;setTimeout(()=>{x.textContent=y.textContent='❔';lock=false},700)}};g.appendChild(b)})};
function startEndless(i){S.ev=[];S.flags={};S.hist=[];S.wrong=0;delete S.tc;ensure(i,S);startChapter(i)}
function levelDone(){const st=S.wrong+(S.flags.wrongJail||0),stars=st===0?3:st<2?2:1;S.stars=(S.stars||0)+stars;const nx=chI+1;S.ch=nx;S.ev=[];S.flags={};S.hist=[];S.wrong=0;delete S.tc;ensure(nx,S);save(S);SFX.win();const sc=screen(CH[nx].cover,'<div class="found"><div class="big">'+'⭐'.repeat(stars)+'</div><h3>Bölüm '+(chI+1)+' tamam</h3><p>Toplam yıldız: '+S.stars+'</p><button class="btn">Bölüm '+(nx+1)+' ▸</button></div>','talk');sc.querySelector('.btn').onclick=()=>startChapter(nx)}
