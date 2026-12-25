/* ===== ÖLÜM NEDENLERİ: her konunun kendi nedeni, otopsi adımları ve olay yeri aleti =====
   vaka.js'ten sonra, otopsi.js'ten önce yüklenir. Bölüm üretimindeki rastgele sayı sırasına dokunmaz (kayıtlı konuşmalar bozulmasın):
   gen bittikten sonra yalnız metinler ve ilk aramadaki alet değişir.
   adim: otopsi adımları (sıra dahil) · yon: rapordaki yön satırı · alet: sahne -> [nesne, simge, metin] */
(function(){
const W=(...a)=>{DICT[a[0]]=a.slice(1);return a[0]},V=VAKA.V;
const G=['Ölüm gece 23.00 ile 01.00 arasında.','Death between 11 pm and 1 am.','الوفاة بين 23:00 و01:00.','사망 시각은 밤 11시에서 새벽 1시 사이.'],A=['Ölüm akşam 20.00 ile 22.00 arasında.','Death between 8 pm and 10 pm.','الوفاة بين 20:00 و22:00.','사망 시각은 저녁 8시에서 10시 사이.'];
const Z=(t,s)=>W(...t.map((x,i)=>x+' '+s[i]));
const N={nefes:['Nefessiz bırakılmış.','Smothered.','مات خنقاً.','질식사.'],delici:['Göğüste tek delici yara.','A single stab wound to the chest.','طعنة واحدة في الصدر.','가슴에 찔린 상처 하나.'],gogus:['Göğse sert darbe, iç kanama.','Hard blow to the chest, internal bleeding.','ضربة قوية على الصدر ونزيف داخلي.','가슴에 강한 타격, 내출혈.'],akim:['Elektrik akımı kalbi durdurmuş.','An electric current stopped the heart.','تيار كهربائي أوقف القلب.','전류가 심장을 멈췄다.'],su:['Suda boğulmuş.','Drowned.','مات غرقاً.','익사.'],zehir:['Zehirlenmiş.','Poisoned.','مات مسموماً.','독살.']};
const YON={el:[W('El izi','Hand mark','أثر اليد','손자국'),W('Baş parmak izi sağda. Saldırgan solak.','Thumb mark on the right. The attacker is left-handed.','أثر الإبهام على اليمين. المهاجم أعسر.','엄지 자국이 오른쪽. 범인은 왼손잡이다.'),W('Baş parmak izi solda. Saldırgan sağ elini kullanıyor.','Thumb mark on the left. The attacker is right-handed.','أثر الإبهام على اليسار. المهاجم أيمن.','엄지 자국이 왼쪽. 범인은 오른손잡이다.')],
 yara:[W('Yaranın yönü','Direction of the wound','اتجاه الجرح','상처 방향')],darbe:['Darbe yönü']};
const lif=W('Üstünden iplik kopmuş. Kurbanın yüzüne bununla bastırılmış.','Fibres are torn from it. It was pressed on the victim\'s face.','انتُزعت منه ألياف. ضُغط به على وجه الضحية.','섬유가 뜯겨 있다. 이것으로 피해자의 얼굴을 눌렀다.'),akim=W('Kablosu soyulmuş, ucu yanık. Kurban buna dokununca akıma kapılmış.','The cable is stripped and the end is burnt. The victim touched it and was electrocuted.','سلكه مكشوف وطرفه محترق. لمسه الضحية فصعقه التيار.','전선 피복이 벗겨지고 끝이 탔다. 피해자가 만지자 감전됐다.'),gogus=W('Tabanında kumaş izi var. Kurbanın göğsüne bununla vurulmuş.','There is a fabric print on the base. It was used to strike the chest.','على قاعدته أثر قماش. ضُرب به صدر الضحية.','바닥에 천 자국이 있다. 이것으로 가슴을 가격했다.');
const YUZ={0:[50,38,2.5],6:[50,33,2],7:[50,34,2.6],8:[50,41,2.4],15:[50,27,3.1]};
VAKA.OLUM=[
/* 0 dede */{z:Z(N.nefes,G),yon:'el',adim:['elizi','kesi','organ','boru','kan'],org:['o_kalp','o_akciger'],kusur:['o_akciger','nokta',1240],f_org:'f_nokta',alet:{villa:['Mor maske','🎭',lif]}},
/* 1 taksici */{z:Z(N.delici,G),yon:'yara',adim:['sonda','kesi','emme','organ','tirnak'],yara:[59,38],kanyer:[[.12,.4,.34,.21],[-.12,.62,.3,.16]],ml:1400,org:['o_karaciger','o_kalp'],kusur:['o_kalp','delik'],f_org:'f_kdelik',alet:{terminal:['Gökkuşağı sırt çantası','🔪',W('Ön gözünde silinmiş bir bıçak var. Kabzada kan kalmış.','A wiped knife is in the front pocket. Blood is left on the handle.','في جيبها الأمامي سكين ممسوحة. بقي دم على المقبض.','앞주머니에 닦은 칼이 있다. 손잡이에 피가 남았다.')]}},
/* 2 iki evli adam */{z:V[2].z,yon:'darbe',adim:['rontgen','beyin','kesi','organ','kan'],org:['o_kalp','o_karaciger','o_akciger'],f_org:'f_saglam'},
/* 3 eksper */{z:Z(N.gogus,G),yon:'darbe',adim:['kaburga','kesi','emme','organ','saat'],kanyer:[[.16,.56,.32,.17],[-.06,.76,.36,.15],[.24,.36,.18,.12]],ml:1800,org:['o_kalp','o_dalak'],kusur:['o_dalak','yirtik'],f_org:'f_dalak',alet:{workshop:['Ödül kupası','🏆',gogus]}},
/* 4 bilişim uzmanı */{z:Z(N.akim,G),yon:'el',adim:['avuc','elizi','kesi','mikro','saat'],mik:1,alet:{esenyurt:['Tavan lambası','💡',akim],diyarbakir:['Pirinç tepsi','⚡',W('Altına elektrik kablosu bağlanmış. Kurban tepsiyi tutunca akıma kapılmış.','An electric cable is tied underneath. The victim held the tray and was electrocuted.','رُبط تحتها سلك كهرباء. أمسكها الضحية فصعقه التيار.','밑에 전선이 묶여 있다. 피해자가 쟁반을 잡자 감전됐다.')]}},
/* 5 tekne sahibi */{z:Z(N.su,G),yon:'el',adim:['elizi','kesi','organ','mikro','tirnak'],mik:2,org:['o_karaciger','o_akciger'],kusur:['o_akciger','su',1680],f_org:'f_su',alet:{boathouse:['Can simidi','🛟',W('Hâlâ ıslak. Kurban denizden bununla çekilip buraya taşınmış.','Still wet. The victim was pulled from the sea with it and moved here.','ما زال مبللاً. سُحب به الضحية من البحر ونُقل إلى هنا.','아직 젖어 있다. 이것으로 피해자를 바다에서 끌어내 이곳으로 옮겼다.')]}},
/* 6 salon sorumlusu */{z:Z(N.zehir,G),yon:'el',adim:['kesi','mide','test','elizi','saat'],mide:2,alet:{bedroom:['Çaydanlık','☕',W('Dibinde erimiş ilaç kapsülleri var. Çaya katılmış.','Dissolved capsules are at the bottom. They were put in the tea.','في قاعه كبسولات ذائبة. وُضعت في الشاي.','바닥에 녹은 캡슐이 있다. 차에 탄 것이다.')]}},
/* 7 dairenin sahibi */{z:Z(N.nefes,G),yon:'el',adim:['isik','elizi','kesi','boru','organ'],iz:'i_agiz',r:'r_7',org:['o_akciger','o_kalp','o_dalak'],kusur:['o_akciger','nokta',1190],f_org:'f_nokta',alet:{esenyurt:['Çiçekli koltuk','🛋️',W('Minderinden iplik kopmuş. Kurbanın yüzüne bu minderle bastırılmış.','Fibres are torn from its cushion. It was pressed on the victim\'s face.','انتُزعت ألياف من وسادتها. ضُغط بها على وجه الضحية.','쿠션에서 섬유가 뜯겼다. 이 쿠션으로 피해자의 얼굴을 눌렀다.')],diyarbakir:['Mavi minder','🟦',lif]}},
/* 8 ebe */{z:Z(N.zehir,G),yon:'el',adim:['elizi','kesi','mide','test','tirnak'],mide:1,alet:{esenyurt:['Saksı bitkisi','🪴',W('Toprağında zehirli yemişler saklı. Yemeğe bunlardan katılmış.','Poisonous berries are hidden in the soil. Some were put in the food.','في تربتها ثمار سامة مخبأة. أُضيف منها إلى الطعام.','흙 속에 독 열매가 숨겨져 있다. 음식에 넣은 것이다.')],diyarbakir:['Nar ağacı','🌳',W('Dibinde zehirli yemişler var, nar değil. Yemeğe bunlardan katılmış.','Poisonous berries lie under it, not pomegranates. Some were put in the food.','تحتها ثمار سامة لا رمان. أُضيف منها إلى الطعام.','밑에 석류가 아닌 독 열매가 있다. 음식에 넣은 것이다.')]}},
/* 9 baba */{z:Z(N.delici,G),yon:'yara',adim:['isik','sonda','kesi','organ','kan'],iz:'i_cene',r:'r_g',yara:[64,36],org:['o_kalp','o_akciger'],kusur:['o_akciger','adelik'],f_org:'f_adelik',alet:{villa:['Şemsiye','☂️',W('Metal ucunda kan izi var. Yara bununla açılmış.','There is blood on the metal tip. It made the wound.','على طرفها المعدني دم. هي التي أحدثت الجرح.','금속 끝에 핏자국이 있다. 이것으로 찔렀다.')]}},
/* 10 veznedar */{z:Z(N.gogus,A),yon:'darbe',adim:['kesi','kaburga','organ','emme','saat'],kanyer:[[-.14,.52,.3,.18],[.1,.72,.36,.17]],ml:2100,org:['o_dalak','o_akciger','o_karaciger'],kusur:['o_karaciger','kyirtik'],f_org:'f_karaciger',alet:{kadikoy:['Asma terazi','⚖️',gogus]}},
/* 11 daire sahibi */{z:Z(N.akim,G),yon:'el',adim:['saat','avuc','kesi','mikro','elizi'],mik:1},
/* 12 taş ustası */{z:V[12].z,yon:'darbe',adim:['isik','rontgen','beyin','kesi','kan']},
/* 13 dernek başkanı */{z:V[13].z,yon:'darbe',adim:['saat','rontgen','beyin','kesi','organ'],org:['o_akciger','o_kalp','o_karaciger'],f_org:'f_saglam'},
/* 14 tablo onarımcısı */{z:Z(N.akim,G),yon:'el',adim:['elizi','avuc','kesi','mikro','kan'],mik:1},
/* 15 bağlama ustası */{z:Z(N.zehir,G),yon:'el',adim:['elizi','kesi','mide','test','tirnak'],mide:1},
/* 16 sandık başkanı */{z:Z(N.gogus,G),yon:'darbe',adim:['tirnak','kaburga','kesi','emme','organ'],kanyer:[[.14,.54,.32,.17],[-.1,.74,.34,.16]],ml:1600,org:['o_kalp','o_karaciger','o_dalak'],kusur:['o_dalak','yirtik'],f_org:'f_dalak'}];
VAKA.OLUM[11].alet=VAKA.OLUM[4].alet;
VAKA.OLUM.forEach((o,k)=>{V[k].z=o.z;if(YUZ[k]){o.el='v'+k+'.jpg';o.elz=YUZ[k]}});
VAKA.OLUM[4].el=VAKA.OLUM[11].el=VAKA.OLUM[14].el='avuc0.jpg';VAKA.OLUM[4].elz=VAKA.OLUM[11].elz=VAKA.OLUM[14].elz=[48,78,2.5];VAKA.OLUM[5].el='g5.jpg';VAKA.OLUM[5].elz=[50,31.5,1.6];
const yer1=c=>((c&&c.steps||[]).find(s=>s.t==='search')||{}).scene;
VAKA.OLUM[0].lif=()=>'#7d3fc0';VAKA.OLUM[7].lif=()=>yer1(CH[chI])==='esenyurt'?'#e05a78':'#2f8fd0';
V[0].c=W('Önce eceli sanıldı. Adli tıp, dedenin nefessiz bırakıldığını buldu.','It looked like a natural death. Forensics found that he had been smothered.','ظنوه موتاً طبيعياً. لكن الطب الشرعي وجد أنه خُنق.','자연사로 보였다. 그러나 부검에서 질식사로 밝혀졌다.');
V[0].s=V[0].s.slice();V[0].s[1]=W('Gece dede nefessiz bırakıldı','At night Grandfather was smothered','في الليل خُنق الجد','밤에 할아버지가 질식당했다');
V[5].s=V[5].s.slice();V[5].s[3]=W('Ev sahibi gece denizde öldürüldü','At night the host was killed in the sea','قُتل المضيف ليلاً في البحر','밤에 집주인이 바다에서 살해됐다');

const _g=gen;gen=function(n,tc){const c=_g(n,tc),ot=c.steps.find(s=>s.kind==='otopsi');if(!ot||!ot.rows||ot.rows.length!==5)return c;const k=V.findIndex(v=>ot.sub.startsWith(v.k+' · '));if(k<0)return c;const o=VAKA.OLUM[k],y=YON[o.yon],sol=/^Soldan/.test(ot.rows[1][1]);
 ot.rows[1]=[y[0],y[1]?(sol?y[1]:y[2]):ot.rows[1][1]];
 const s=c.steps.find(x=>x.t==='search'),a=o.alet&&o.alet[s.scene];if(a){const ilk=VAKA.OLAY[s.scene][0][1],e=s.liste.findIndex(x=>x[0]===ilk&&x[5]),bul=ad=>VAKA_SAHNE(s.scene,ad);if(e>=0){const id=s.liste[e][5],f=s.liste.findIndex(x=>x[0]===a[0]);if(f>=0&&f!==e)s.liste[f]=bul(ilk).concat(null);s.liste[e]=bul(a[0]).concat(id);EV[id]={i:a[1],n:a[0],d:a[2]}}}
 return c};
const VAKA_SAHNE=(sc,ad)=>SAHNE[sc].find(x=>x[0]===ad);

/* eski kayıt: kalan adımlar yeni metinlerle sürsün */
const _r=resume;resume=function(sv){try{if(sv&&sv.gv===4&&sv.q&&sv.q.length&&sv.ch>=STORY){ensure(sv.ch,sv);const y=CH[sv.ch].steps.slice(-sv.q.length);if(y.length===sv.q.length&&y.every((x,i)=>x.t===sv.q[i].t))sv.q=y}}catch(e){}return _r(sv)};
})();
