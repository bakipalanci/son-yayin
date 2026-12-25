/* ===== DELİLLE SORGU =====
   verdict: üç şüphelinin sözünü delille sınama (delili seç, önüne koy, ne gösterdiğine karar ver).
   itiraf : tutuklanan zanlı inkâr eder; oyuncu delilleri sırayla koyup itiraf ettirir. arrest'ten sonra gelir.
   Kanıtların hepsi bölümün kendi raporundan (otopsi satırları, tutuklama profili, olay yeri aleti) okunur.
   gen'in rastgele sayı sırasına dokunulmaz: adımlar üretim bittikten sonra eklenir. */
(function(){
const W=(...a)=>{DICT[a[0]]=a.slice(1);return a[0]},T=s=>tr(s);
const st=document.createElement('style');st.textContent=`
.srg{flex:none;display:flex;flex-direction:column;gap:8px;min-width:0;width:100%}
.sorgu .stage2{background:#0a0c14!important}.sorgu .stage2 .lt{display:none}
.sorgu .stage2 .pbg{filter:blur(16px) brightness(.28) saturate(.7)}
.sorgu .port{filter:contrast(1.08) brightness(.86) saturate(.85)!important;scale:var(--yk,1);transition:scale .8s;animation:idle 4.5s ease-in-out infinite!important}
.sorgu .port.speak{animation:talk2 .34s ease-in-out infinite!important}
.sorgu .stage2 .tick{display:none}.sorgu .stage2{container-type:size}.sorgu .port{background-size:auto clamp(100cqh,125cqw,150cqh)!important;background-position:50% 32%!important;transform-origin:50% 40%!important}
@media (orientation:portrait){#app .srg{min-height:min(348px,48vh)}#app .srg>.btn,#app .srg>.iki2{margin-top:auto}.srg .bln{flex:none}}
.lmb{position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(ellipse 60% 46% at 50% 34%,#fff2c42e,transparent 70%),linear-gradient(#0000 60%,#000a)}
.kzl{position:absolute;inset:0;z-index:3;pointer-events:none;box-shadow:inset 0 0 90px 20px #ff1f3d;opacity:0;transition:opacity .6s}
.bsk{position:absolute;left:10px;right:10px;top:10px;z-index:5;display:flex;align-items:center;gap:8px;background:#05070dcc;border-radius:14px;padding:6px 10px;font:800 13px system-ui;color:#fff}
.bsk i{flex:1;height:12px;border-radius:7px;background:#ffffff26;overflow:hidden;position:relative}.bsk i u{position:absolute;inset:0 auto 0 0;width:0;border-radius:7px;background:linear-gradient(90deg,#ffc928,#ff3b3b);transition:width .8s cubic-bezier(.3,1.3,.5,1)}
.bsk em{font-style:normal;font-variant-numeric:tabular-nums;min-width:52px;text-align:end;color:#ff9aa6}
.svu{position:absolute;right:10px;top:46px;z-index:5;background:#05070dcc;border-radius:12px;padding:4px 9px;font:700 12px system-ui;color:#ffd54f}
.koy{position:absolute;left:66%;bottom:16px;z-index:6;width:min(56%,210px);transform:translateX(-50%) rotate(-3deg);background:#fffbe9;color:#1d2433;border-radius:10px;padding:10px 12px;font:800 15px/1.25 system-ui;text-align:center;box-shadow:0 14px 26px #000c;animation:koy .35s cubic-bezier(.2,1.5,.5,1)}@keyframes koy{from{transform:translate(-50%,160px) rotate(8deg) scale(1.3);opacity:0}}
.koy b{display:block;font-size:30px;line-height:1.2}
.bln{background:#fff;color:#1d2433;border-radius:16px;padding:12px 14px;font:600 17px/1.35 system-ui;min-height:50px;position:relative;box-shadow:0 6px 18px #0007}
.bln small{display:block;font:700 12px system-ui;color:#7a8196;margin-bottom:2px}
.sor{margin:0;text-align:center;color:#e8e9ff;font:700 15px/1.35 system-ui;text-shadow:0 1px 3px #000}
.els{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.els button{display:flex;align-items:center;gap:8px;min-height:56px;padding:7px 10px;border-radius:13px;border:2px solid #6b72c9;background:linear-gradient(#2d3272,#20245a);color:#fff;font:700 14px/1.2 system-ui;text-align:start;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;min-width:0}
.els button span{font-size:25px;flex:none}.els button b{font-weight:700;min-width:0;overflow-wrap:anywhere}
.els button.sec{border-color:#ffd54f;background:linear-gradient(#5a3fd0,#3a2aa0);box-shadow:0 0 0 2px #ffd54f66}
.els button.yok{opacity:.35;pointer-events:none}.els button.ipc{border-color:#ffd54f;animation:hpulse 1s infinite}
.acl{background:#0c0f2ee6;border:1px solid #ffffff2b;border-radius:13px;padding:9px 12px;color:#e8e9ff;font:500 14.5px/1.4 system-ui;min-height:58px;display:flex;align-items:center}
.iki2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.iki2 button{min-height:58px;border-radius:14px;border:0;color:#fff;font:800 15px/1.2 system-ui;padding:8px;cursor:pointer;background:linear-gradient(#5a62e6,#3a3fb0);box-shadow:0 4px 0 #23266f}
.iki2 .kr{background:linear-gradient(#f0506a,#c9223f);box-shadow:0 4px 0 #7c0f24}.iki2 .ys{background:linear-gradient(#35b56b,#1d8248);box-shadow:0 4px 0 #0e4d28}
.srg .btn{margin:0;width:100%}.srg .btn:disabled{opacity:.4}
.hal{background:#ffe9b0;color:#3b2500;border-radius:13px;padding:10px 12px;font:700 15px/1.35 system-ui;text-align:center}
.ucn{position:fixed;z-index:300;pointer-events:none;transform:translate(-50%,-60%) rotate(-4deg);background:#fffbe9;color:#1d2433;border-radius:10px;padding:10px 14px;font:800 15px system-ui;box-shadow:0 16px 26px #000b}
.sorgu .stage2.hdf{outline:3px dashed #ffd54f;outline-offset:-6px}
.sorgu .stamp{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%) rotate(-8deg);z-index:8;white-space:nowrap;margin:0}
.sorgu.sars .port{animation:sars .5s}@keyframes sars{20%{translate:-9px 0}40%{translate:9px 0}60%{translate:-6px 0}80%{translate:5px 0}}
@media (orientation:portrait) and (max-height:700px){.els button{min-height:48px;font-size:13px}.acl{font-size:13.5px;min-height:46px;padding:7px 10px}.bln{font-size:15.5px;padding:9px 12px}.srg{gap:6px}.sorgu .stage2{min-height:130px!important}}
@media (orientation:landscape) and (max-height:560px){#app .sorgu>.stage2{height:calc(100dvh - 108px)}.srg{gap:6px}.els button{min-height:44px;font-size:13px}.bln{font-size:15px;padding:8px 12px}.acl{min-height:0;font-size:13px;padding:6px 10px}.iki2 button{min-height:46px}}
`;document.head.appendChild(st);

const M={
 bas:W('Baskı','Pressure','الضغط','압박'),koy:W('Önüne koy ▸','Put it in front of them ▸','ضعه أمامه ▸','앞에 놓기 ▸'),
 sec:W('Bir delile dokun, ne olduğunu oku. Sonra önüne koy.','Tap a piece of evidence and read it. Then put it in front of them.','المس دليلاً واقرأه، ثم ضعه أمامه.','증거를 눌러 읽어 본 뒤 앞에 놓아라.'),
 s1:W('Hangi delil bu sözle ilgili?','Which evidence is about this statement?','أي دليل يخص هذا الكلام؟','어떤 증거가 이 말과 관련 있나?'),
 s2:W('Bu delil ne gösteriyor?','What does this evidence show?','ماذا يُظهر هذا الدليل؟','이 증거는 무엇을 보여 주나?'),
 yal:W('Yalanını çıkardı','It exposes a lie','يكشف كذبة','거짓말이 드러났다'),dog:W('Sözünü doğruluyor','It backs them up','يؤكد كلامه','말이 사실이다'),
 x1:W('Bu delil onun sözüyle ilgili değil.','This evidence has nothing to do with that statement.','هذا الدليل لا علاقة له بهذا الكلام.','이 증거는 그 말과 관련이 없다.'),
 x2:W('Delili bir daha oku. Söylediğiyle aynı şeyi mi anlatıyor?','Read the evidence again. Does it tell the same story?','اقرأ الدليل مرة أخرى. هل يروي الشيء نفسه؟','증거를 다시 읽어 보라. 같은 이야기를 하고 있나?'),
 x3:W('Bu delil bu sözü çürütmez. Başka birini dene.','This evidence does not break that claim. Try another one.','هذا الدليل لا يدحض هذا الكلام. جرّب غيره.','이 증거로는 그 말을 깰 수 없다. 다른 것을 써 보라.'),
 cel:W('ÇELİŞKİ!','CONTRADICTION!','تناقض!','모순이다!'),itf:W('İTİRAF!','CONFESSION!','اعتراف!','자백!'),
 h1:W('Bu sözü hangi delil çürütür?','Which evidence breaks this claim?','أي دليل يدحض هذا الكلام؟','어떤 증거가 이 말을 깨뜨리나?'),
 h2:W('Şimdi ne yaparsın?','What do you do now?','ماذا تفعل الآن؟','이제 어떻게 할까?'),
 sak:W('😌 Sesini alçalt','😌 Lower your voice','😌 اخفض صوتك','😌 목소리를 낮춘다'),ust:W('🔥 Üstüne git','🔥 Press harder','🔥 زد الضغط','🔥 더 몰아붙인다'),
 it0:W('Sorgu odası','Interrogation room','غرفة الاستجواب','취조실'),
 it1:W('Zanlı suçu kabul etmiyor. Delilleri sırayla önüne koy, itiraf ettir.','The suspect denies everything. Lay out the evidence and get a confession.','المتهم ينكر كل شيء. ضع الأدلة أمامه وانتزع اعترافه.','용의자는 모든 것을 부인한다. 증거를 내밀어 자백을 받아 내라.'),
 it2:W('Sorguya gir ▸','Start the interrogation ▸','ابدأ الاستجواب ▸','취조 시작 ▸'),
 gz:W('ZANLI GÖZALTINDA!','SUSPECT IN CUSTODY!','المتهم قيد التوقيف!','용의자 체포!'),
 gz2:W('Ama suçu kabul etmiyor. Son söz sorgu odasında.','But they deny it. It ends in the interrogation room.','لكنه ينكر. الكلمة الأخيرة في غرفة الاستجواب.','하지만 부인하고 있다. 마지막은 취조실이다.'),
 rap:W('Yalanı yakaladın. Şimdi profili ona uyuyor mu bak.','You caught the lie. Now check whether the profile fits.','كشفت الكذبة. تحقق الآن هل يطابقه الملف.','거짓말을 잡았다. 이제 프로필과 맞는지 보자.'),
 ay:W('Ayakkabı izi','Shoe print','أثر الحذاء','신발 자국'),pr:W('Parmak izi','Fingerprint','بصمة الإصبع','지문'),kn:W('Tırnak altındaki kan','Blood under the nails','الدم تحت الأظافر','손톱 밑의 피')};
/* şüphelinin tepkileri */
const RAHAT=[W('Gördünüz mü? Size doğruyu söyledim.','You see? I told you the truth.','أرأيتم؟ قلت لكم الحقيقة.','보셨죠? 사실대로 말했습니다.'),W('Oh be. Sonunda biri baktı şu kâğıda.','Finally. Someone looked at that paper.','أخيراً نظر أحد إلى تلك الورقة.','휴, 드디어 누가 그걸 봐 주네요.'),W('Ben de bunu anlatmaya çalışıyordum.','That is what I was trying to say.','هذا ما كنت أحاول قوله.','제가 하려던 말이 그겁니다.')];
const BOZUL=[W('Ben… onu karıştırmışım. Ama cinayetle ilgim yok!','I… mixed that up. But I had nothing to do with the murder!','أنا… اختلط عليّ الأمر. لكن لا علاقة لي بالقتل!','제가… 착각했습니다. 하지만 살인과는 상관없어요!'),W('Tamam, yalan söyledim. Korktum. Ama kimseyi öldürmedim!','Fine, I lied. I was scared. But I killed no one!','حسناً، كذبت. خفت. لكني لم أقتل أحداً!','네, 거짓말했어요. 무서웠어요. 하지만 아무도 안 죽였습니다!'),W('Bunu nereden buldunuz? O kâğıt hiçbir şeyi kanıtlamaz!','Where did you find that? It proves nothing!','من أين جئتم بهذا؟ هذا لا يثبت شيئاً!','그건 어디서 났습니까? 그걸로는 아무것도 증명 못 해요!')];
/* itiraf turları: y olay yeri (ayakkabı), p eşya (parmak izi), k kurban (kan). Sıra: SIRA */
const INK={
 y:[[W('O gece oraya hiç gitmedim. Yanlış kişiyi aldınız.','I never went there that night. You have the wrong person.','لم أذهب إلى هناك تلك الليلة. أمسكتم الشخص الخطأ.','그날 밤 거기 간 적 없습니다. 사람 잘못 봤어요.'),W('Ben o saatte evimdeydim. Olay yerine adımımı atmadım.','I was at home then. I never set foot at the scene.','كنت في بيتي حينها. لم تطأ قدمي المكان.','그 시간엔 집에 있었습니다. 현장엔 발도 안 디뎠어요.')],
    [W('Tamam, başka yerde olmuş olabilir. Ama ben oraya hiç gitmedim.','Fine, maybe somewhere else. But I never went there.','حسناً، ربما في مكان آخر. لكني لم أذهب إلى هناك.','다른 데서였을 수는 있죠. 하지만 거긴 안 갔습니다.')]],
 p:[[W('Oradaki hiçbir eşyaya dokunmadım.','I touched nothing in there.','لم ألمس أي شيء هناك.','거기 있는 물건엔 손도 안 댔습니다.')],[W('Peki, oradaydım. Ama hiçbir eşyaya dokunmadım.','All right, I was there. But I touched nothing.','حسناً، كنت هناك. لكني لم ألمس شيئاً.','좋아요, 거기 있었습니다. 하지만 아무것도 안 만졌어요.')]],
 k:[[W('Kurbanı o gece görmedim bile.','I did not even see the victim that night.','لم أرَ الضحية تلك الليلة أصلاً.','그날 밤 피해자를 보지도 못했습니다.')],[W('Belki oradaydım. Ama kurbana elimi sürmedim.','Maybe I was there. But I never laid a hand on the victim.','ربما كنت هناك. لكني لم ألمس الضحية.','거기 있었을지는 몰라도 피해자에겐 손대지 않았습니다.')]]};
const SIRA=['ypk','kyp','pyk'];
const OFKE=[W('Masaya vurdu, sesi yükseldi.','They hit the table and raised their voice.','ضرب الطاولة وارتفع صوته.','책상을 치며 목소리를 높였다.'),W('Ayağa kalktı, bağırmaya başladı.','They stood up and started shouting.','وقف وبدأ بالصراخ.','벌떡 일어나 소리치기 시작했다.')],
 COZ=[W('Gözlerini kaçırıyor, elleri titriyor.','They look away, hands shaking.','يتهرب بنظره ويداه ترتجفان.','눈을 피하고 손을 떤다.'),W('Terledi, sesi kısıldı.','They are sweating and their voice is fading.','يتصبب عرقاً وخفت صوته.','땀을 흘리고 목소리가 작아졌다.')],
 OK=[W('Sakin kaldın. O da yerine oturdu, konuşmaya devam ediyor.','You stayed calm. They sat down and kept talking.','بقيت هادئاً. جلس وتابع الكلام.','침착하게 있었다. 상대도 앉아서 말을 이어 간다.'),W('Tam zamanıydı. Söyleyecek söz bulamıyor.','Perfect timing. They have no words left.','في الوقت المناسب تماماً. لم يعد يجد ما يقول.','딱 좋은 때였다. 할 말을 잃었다.')],
 NO=[W('Bağırınca daha çok direndi. Baskı düştü.','Shouting made them resist. The pressure dropped.','الصراخ زاده عناداً. انخفض الضغط.','소리치자 더 버텼다. 압박이 줄었다.'),W('Nefes alacak zaman buldu. Baskı düştü.','They got time to breathe. The pressure dropped.','وجد وقتاً لالتقاط أنفاسه. انخفض الضغط.','숨 돌릴 틈을 줬다. 압박이 줄었다.')],
 SON=W('Yeter… Kaldırın şunları önümden. Anlatacağım.','Enough… Take these away. I will talk.','يكفي… أبعدوا هذه عني. سأتكلم.','그만… 이것 좀 치워 주세요. 말하겠습니다.');
/* konu sırasıyla itiraf sözleri */
VAKA.ITIRAF=[
W('Dede vasiyetin sahte olduğunu anlamıştı. Herkese söyleyecekti. Onu susturdum.','Grandfather knew the will was fake. He was going to tell everyone. I silenced him.','عرف الجد أن الوصية مزورة. كان سيخبر الجميع. فأسكتّه.','할아버지는 유언장이 가짜인 걸 알았습니다. 모두에게 말하려 했어요. 그래서 입을 막았습니다.'),
W('Taksici beni terminalde gördü. Sorsanız söyleyecekti. Buna izin veremezdim.','The driver saw me at the terminal. He would have told you. I could not let him.','رآني السائق في المحطة. لو سألتموه لأخبركم. لم أستطع السماح بذلك.','기사가 터미널에서 저를 봤습니다. 물어보면 말했을 겁니다. 그럴 수는 없었어요.'),
W('Mesajları ben yaydım. Öğrendi, üstüme geldi. O kavgada öldürdüm.','I spread the messages. He found out and came at me. I killed him in that fight.','أنا نشرت الرسائل. علم بالأمر وواجهني. قتلته في ذلك الشجار.','메시지는 제가 퍼뜨렸습니다. 알아채고 따지더군요. 그 싸움에서 죽였습니다.'),
W('Yangını ben çıkardım. Eksper raporu yazsa her şey bitecekti. Onu durdurdum.','I set the fire. That report would have ended me. I stopped the inspector.','أنا أشعلت الحريق. لو كُتب التقرير لانتهى أمري. فأوقفت الخبير.','불은 제가 냈습니다. 보고서가 나오면 끝이었어요. 그래서 막았습니다.'),
W('O hesap benimdi. Uzman adımı bulmuştu. Açıklamadan önce evine gittim.','That account was mine. The expert had my name. I went there before it came out.','ذلك الحساب كان لي. عرف الخبير اسمي. فذهبت إلى بيته قبل أن يكشفه.','그 계정은 제 것이었습니다. 전문가가 제 이름을 알아냈어요. 밝히기 전에 집으로 찾아갔습니다.'),
W('Yalanımı yakalamıştı. Herkes gidince baş başa kaldık. Onu orada öldürdüm.','He had caught my lie. When everyone left, we were alone. I killed him there.','كان قد كشف كذبتي. ولما رحل الجميع بقينا وحدنا. قتلته هناك.','제 거짓말을 알아챘습니다. 모두 떠나고 둘만 남았죠. 거기서 죽였습니다.'),
W('Düğünü ben bozdum. Sorumlu bunu çözdü. Kimseye söylemesin diye öldürdüm.','I ruined the wedding. The manager worked it out. I killed to keep it quiet.','أنا خرّبت العرس. اكتشف المدير ذلك. قتلته كي لا يخبر أحداً.','결혼식은 제가 망쳤습니다. 책임자가 알아냈어요. 말하지 못하게 죽였습니다.'),
W('Kaporaları ben aldım. Evin sahibi polise gidecekti. Onu öldürdüm.','I took the deposits. The owner was going to the police. I killed them.','أنا أخذت مبالغ العربون. كان المالك سيذهب إلى الشرطة. فقتلته.','계약금은 제가 챙겼습니다. 집주인이 경찰에 가려 했어요. 그래서 죽였습니다.'),
W('Ebe otuz yıllık sırrı açıklayacaktı. Aile dağılırdı. Onu susturdum.','The midwife was about to reveal a thirty-year-old secret. The family would have broken. I silenced her.','كانت القابلة ستكشف سراً عمره ثلاثون عاماً. كانت العائلة ستتفكك. فأسكتّها.','조산사가 30년 된 비밀을 밝히려 했습니다. 집안이 무너졌을 거예요. 그래서 입을 막았습니다.'),
W('Zarfları ben bıraktım. O baba kim olduğumu anladı. Onu öldürdüm.','I left the envelopes. That father worked out who I was. I killed him.','أنا تركت المظاريف. عرف ذلك الأب من أكون. فقتلته.','봉투는 제가 놓았습니다. 그 아버지가 제가 누군지 알아챘어요. 그래서 죽였습니다.'),
W('Kasayı ben boşalttım. Veznedar beni karanlıkta gördü. Onu öldürdüm.','I emptied the box. The cashier saw me in the dark. I killed him.','أنا أفرغت الصندوق. رآني أمين الصندوق في الظلام. فقتلته.','금고는 제가 털었습니다. 회계 담당자가 어둠 속에서 저를 봤어요. 그래서 죽였습니다.'),
W('Notları ben asıyordum. Daire sahibi beni gördü. O gece şifreyle içeri girdim.','I wrote the notes. The owner saw me. That night I used the code to get in.','أنا كنت أعلق الملاحظات. رآني صاحب الشقة. دخلت تلك الليلة بالرمز.','쪽지는 제가 붙였습니다. 집주인이 저를 봤어요. 그날 밤 비밀번호로 들어갔습니다.'),
W('Defteri alıp çıkacaktım. Usta sesi duydu, karşıma çıktı. Onu öldürdüm.','I only wanted the notebook. The master heard me and stood in my way. I killed him.','كنت سآخذ الدفتر وأخرج. سمع المعلم الصوت ووقف أمامي. فقتلته.','공책만 가지고 나가려 했습니다. 장인이 소리를 듣고 막아섰어요. 그래서 죽였습니다.'),
W('Kutuyu ben boşalttım. Başkan parayı sakladığım yerde bekliyordu. Onu öldürdüm.','I emptied the box. He was waiting where I had hidden the money. I killed him.','أنا أفرغت الصندوق. كان رئيس الجمعية ينتظر حيث خبأت المال. فقتلته.','상자는 제가 털었습니다. 회장이 돈을 숨긴 곳에서 기다리고 있었어요. 그래서 죽였습니다.'),
W('Tablo sahteydi, onu ben kaldırdım. Onarımcı her şeyi anlatacaktı. Onu depoya çağırdım.','The painting was a fake and I removed it. The restorer was going to tell. I called him to the storeroom.','كانت اللوحة مزيفة وأنا أخفيتها. كان المرمّم سيروي كل شيء. فدعوته إلى المخزن.','그림은 가짜였고 제가 치웠습니다. 복원가가 다 말하려 했어요. 그래서 창고로 불렀습니다.'),
W('Bağlamayı ben aldım. Usta ilanı görmüş, geri istedi. Yemeğine zehir kattım.','I took the bağlama. The master saw the listing and wanted it back. I poisoned his food.','أنا أخذت الساز. رأى المعلم الإعلان وطلب استعادته. فوضعت السم في طعامه.','바을라마는 제가 가져갔습니다. 장인이 광고를 보고 돌려 달라 했어요. 음식에 독을 넣었습니다.'),
W('Zarfları sandığa ben koydum. Sabah yeniden sayacaktı. O gece onu durdurdum.','I put the envelopes in the box. He was going to count again in the morning. I stopped him that night.','أنا وضعت المظاريف في الصندوق. كان سيعيد الفرز صباحاً. فأوقفته تلك الليلة.','봉투는 제가 넣었습니다. 아침에 다시 센다고 했어요. 그날 밤 막았습니다.')];
W('Olay yerindeki iz zanlının ayakkabısıyla aynı numara.','The print at the scene is the same size as the suspect\'s shoe.','الأثر في المكان بنفس مقاس حذاء المتهم.','현장의 발자국은 용의자의 신발과 같은 크기다.');
PAT.unshift([/^“(.+)” üzerindeki iz, gözaltında alınan parmak iziyle aynı\.$/,'The print on “$1” matches the one taken in custody.','البصمة على «$1» تطابق البصمة المأخوذة عند التوقيف.','“$1”에 남은 지문이 체포 후 채취한 지문과 같다.'],
[/^Kurbanın tırnak altındaki kan (.+)\. Zanlının kan grubu da aynı\.$/,'The blood under the victim\'s nails is $1. The suspect has the same type.','الدم تحت أظافر الضحية $1. وفصيلة المتهم نفسها.','피해자 손톱 밑의 피는 $1. 용의자의 혈액형도 같다.'],
[/^Olay yerindeki ayakkabı izi (\d+) numara\. Zanlının ayakkabısı da (\d+)\.$/,'The shoe print at the scene is size $1. The suspect wears size $2.','أثر الحذاء في المكان مقاسه $1. وحذاء المتهم مقاسه $2.','현장의 신발 자국은 $1 사이즈. 용의자의 신발도 $2 사이즈다.'],
[/^Tur (\d)\/3$/,'Round $1/3','الجولة $1/3','$1/3 라운드']);
W('Olay yerindeki bir eşyada zanlının parmak izi var.','The suspect\'s fingerprint is on an item at the scene.','بصمة المتهم على غرض في المكان.','현장의 물건에 용의자의 지문이 있다.');

const kar=(a,R)=>a.map(x=>[R(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const evk=id=>{const e=EV[id];return{id,i:e.i,n:T(e.n.replace(/^[^:]{2,20}: /,'')),d:T(e.d)}};
const adimlar=()=>(CH[chI]&&CH[chI].steps)||[];
/* konuyla ilgisi başka: olay yerinden bulunan ama aletin kendisi olmayan deliller */
const yerDelil=()=>{const a=[];adimlar().filter(x=>x.t==='search'&&!x.yan).forEach((s,k)=>s.liste.filter(o=>o[5]).forEach(o=>{if(!/a0$/.test(o[5]))a.push(o[5])}));return a.filter(id=>EV[id])};


/* ortak ekran: üstte zanlı, altta söz + el. */
let nabiz=0;
function oda(who,o){clearInterval(nabiz);const sc=screen(who,'<div class="srg"></div>','talk sorgu'),sg=sc.querySelector('.stage2');sg.appendChild(el('<div class="lmb"></div>'));sg.appendChild(el('<div class="kzl"></div>'));if(o.baski!=null){sg.appendChild(el('<div class="bsk"><span>'+T(M.bas)+'</span><i><u></u></i><em></em></div>'));if(o.tur)sg.appendChild(el('<div class="svu">'+T('Tur '+o.tur+'/3')+'</div>'))}
 const R={sc,sg,g:sc.querySelector('.srg'),b:o.baski||0,bas(v){R.b=Math.max(0,Math.min(100,v));const u=sg.querySelector('.bsk u');if(!u)return;u.style.width=R.b+'%';sg.querySelector('.bsk em').textContent='♥ '+Math.round(74+R.b*.78);sg.querySelector('.kzl').style.opacity=R.b/170;sc.style.setProperty('--yk',1+R.b/420);clearInterval(nabiz);nabiz=setInterval(()=>{if(!sc.isConnected)return clearInterval(nabiz);if(!document.hidden)SFX.heart()},Math.max(480,1500-R.b*10))},
  soz(t,cb,k){const b=el('<div class="bln">'+(k?'<small>'+k+'</small>':'')+'<span></span></div>'),old=R.g.querySelector('.bln');old?old.replaceWith(b):R.g.prepend(b);say(t,who);const w=type(b.querySelector('span'),T(t),cb);b.onclick=()=>w.skip();return b},
  damga(t){const d=el('<div class="stamp">'+T(t)+'</div>');sg.appendChild(d);SFX.sting();setTimeout(()=>d.remove(),1700)},
  sars(){sc.classList.remove('sars');void sc.offsetWidth;sc.classList.add('sars')},
  kart(c){sg.querySelectorAll('.koy').forEach(x=>x.remove());sg.appendChild(el('<div class="koy"><b>'+c.i+'</b>'+c.n+'</div>'))},
  temiz(){[...R.g.children].forEach(x=>{if(!x.classList.contains('bln'))x.remove()})}};
 if(o.baski!=null)R.bas(o.baski);return R}
/* el: kartlar. cb(kart) doğruysa true döner */
function elver(R,soru,kartlar,cb){R.temiz();let sec=null,kapali=false;
 const p=el('<p class="sor">'+T(soru)+'</p>'),g=el('<div class="els"></div>'),a=el('<div class="acl">'+T(M.sec)+'</div>'),b=el('<button class="btn onk" disabled>'+T(M.koy)+'</button>');
 const koy=k=>{if(kapali)return;SFX.tap();R.kart(k);const r=cb(k);if(r===true){kapali=true;return}
  SFX.bad();R.sars();const x=g.querySelector('[data-k="'+k.id+'"]');if(x)x.classList.add('yok');sec=null;b.disabled=true;a.textContent=r;setTimeout(()=>R.sg.querySelectorAll('.koy').forEach(x=>x.remove()),700)};
 const secim=k=>{sec=k;g.querySelectorAll('button').forEach(x=>x.classList.toggle('sec',x.dataset.k===k.id));a.textContent=k.d;b.disabled=false};
 kartlar.forEach(k=>{const x=el('<button data-k="'+k.id+'"><span>'+k.i+'</span><b>'+k.n+'</b></button>');let bas=null,uc=null;
  x.onpointerdown=e=>{if(kapali)return;bas=[e.clientX,e.clientY];try{x.setPointerCapture(e.pointerId)}catch(_){}};
  x.onpointermove=e=>{if(!bas)return;if(!uc&&Math.hypot(e.clientX-bas[0],e.clientY-bas[1])>14){secim(k);uc=el('<div class="ucn">'+k.i+' '+k.n+'</div>');document.body.appendChild(uc)}if(uc){uc.style.left=e.clientX+'px';uc.style.top=e.clientY+'px';const r=R.sg.getBoundingClientRect();R.sg.classList.toggle('hdf',e.clientY<r.bottom&&e.clientX>r.left&&e.clientX<r.right)}};
  const birak=e=>{if(!bas)return;bas=null;R.sg.classList.remove('hdf');if(uc){uc.remove();uc=null;const r=R.sg.getBoundingClientRect();if(e.type==='pointerup'&&e.clientY<r.bottom&&e.clientX>r.left&&e.clientX<r.right)koy(k)}};
  x.onpointerup=birak;x.onpointercancel=birak;x.onclick=()=>{if(kapali)return;SFX.tap();secim(k)};g.appendChild(x)});
 b.onclick=()=>sec&&koy(sec);R.g.append(p,g,a,b);
 return{ipucu(id){const x=g.querySelector('[data-k="'+id+'"]');if(x)x.classList.add('ipc')}}}
const ikili=(R,soru,l)=>{R.temiz();const g=el('<div class="iki2"></div>');l.forEach(o=>{const b=el('<button class="'+(o[2]||'')+'">'+T(o[0])+'</button>');b.onclick=()=>o[1](b);g.appendChild(b)});R.g.append(el('<p class="sor">'+T(soru)+'</p>'),g)};
const devam=(R,cb,t)=>{const b=el('<button class="btn dvm">'+T(t||'Devam ▸')+'</button>');b.onclick=()=>{SFX.tap();cb()};R.g.appendChild(b)};

/* ===== 1) Üç ifadeyi delille sına ===== */
STEP.verdict=function(s){hush();const ham=(adimlar().find(x=>x.t==='verdict')||s),R0=rng(chI*911+5),yer=yerDelil(),res=[];
 const liste=s.list.map(v=>ham.list.find(x=>x.id===v.id)||v).filter(v=>PEOPLE[v.id]);let k=0;
 const one=()=>{if(k>=liste.length)return son();const v=liste[k],q=(v.q.match(/“([\s\S]+)”/)||[,v.q])[1];let hata=0;
  const R=oda(v.id,{});R.sg.appendChild(el('<div class="svu">'+T('İFADE '+(k+1)+'/'+liste.length)+'</div>'));
  const kart=kar(liste.map(x=>evk(x.proof[0])).concat(kar(yer,R0).slice(0,1).map(evk)),R0);
  R.soz(q);
  const h=elver(R,M.s1,kart,c=>{if(c.id===v.proof[0]){SFX.find();shut();setTimeout(karar,500);return true}hata++;S.wrong+=hata===1?1:0;score({g:-2});if(hata>=2)h.ipucu(v.proof[0]);return T(M.x1)});
  const karar=()=>{ikili(R,M.s2,[['🤥 '+M.yal,()=>bak(true),'kr'],['✅ '+M.dog,()=>bak(false),'ys']]);R.g.insertBefore(el('<div class="acl">'+T(EV[v.proof[0]].d)+'</div>'),R.g.querySelector('.iki2'))};
  const bak=yalan=>{if(yalan!==!!v.guilty){hata++;if(hata===1)S.wrong++;SFX.bad();R.sars();score({a:-4});R.g.querySelector('.sor').textContent=T(M.x2);return}
   R.temiz();res.push({v,ok:!hata,t:v.guilty?v.yes:v.no});
   if(v.guilty){R.damga(M.cel);R.sars();score({a:hata?4:10,r:6});R.soz(BOZUL[chI%3])}else{SFX.win();score({a:hata?2:6});R.soz(RAHAT[(chI+k)%3])}
   devam(R,()=>{hush();k++;one()})}};
 const son=()=>{const sc=screen('studio','<div class="panel"><h3>📋 '+T('İfade raporu')+'</h3>'+res.map(r=>'<div class="res '+(r.v.guilty?'no':'ok')+'">'+(r.v.guilty?'🤥':'✔')+' '+T(r.t)+'</div>').join('')+'<p>'+T(M.rap)+'</p><button class="btn">'+T('Devam ▸')+'</button></div>','talk');sc.querySelector('.btn').onclick=next};one()};
const shut=()=>{noise_(.07,.5)};function noise_(d,v){try{tone(1700,.05,'square',.03);tone(900,.08,'triangle',.05,.05)}catch(e){}}

/* ===== 2) Tutuklanan zanlıyı itiraf ettir ===== */
function kanit(kod){const a=adimlar(),ot=a.find(x=>x.kind==='otopsi'),ar=a.find(x=>x.t==='arrest'),al=(a.find(x=>x.t==='search')||{liste:[]}).liste.find(o=>o[5]&&/a0$/.test(o[5]));
 if(kod==='y'){const m=/(\d+) numara/.exec(ar.prof[3])[1];return{id:'#y',i:'👟',n:T(M.ay),d:T('Olay yerindeki ayakkabı izi '+m+' numara. Zanlının ayakkabısı da '+m+'.')}}
 if(kod==='p')return{id:'#p',i:'🖐️',n:T(M.pr),d:T(al&&al[0]!=='Nar ağacı'?'“'+al[0]+'” üzerindeki iz, gözaltında alınan parmak iziyle aynı.':'Olay yerindeki bir eşyada zanlının parmak izi var.')};
 const g=/(A|B|0)\+/.exec(ot.rows[2][1])[0];return{id:'#k',i:'🩸',n:T(M.kn),d:T('Kurbanın tırnak altındaki kan '+g+'. Zanlının kan grubu da aynı.')}}
STEP.itiraf=function(s){hush();const a=adimlar(),who=s.who,R0=rng(chI*577+31),sira=SIRA[chI%3],k=s.konu,ver=a.find(x=>x.t==='verdict'),yer=kar(yerDelil(),R0),masum=ver.list.filter(v=>!v.guilty).map(v=>v.proof[0]);let tur=0,baski=8,hata=0;
 const g=screen(who,'<div class="srg"><div class="acl" style="flex-direction:column;align-items:flex-start"><b style="font-size:18px">🚨 '+T(M.it0)+'</b>'+T(M.it1)+'</div><button class="btn dvm">'+T(M.it2)+'</button></div>','talk sorgu');g.querySelector('.stage2').appendChild(el('<div class="lmb"></div>'));g.querySelector('.dvm').onclick=()=>{SFX.sting();round()};
 const round=()=>{const kod=sira[tur],R=oda(who,{baski,tur:tur+1}),dogru=kanit(kod),v=INK[kod][tur?1:0],soz=v[(chI/3|0)%v.length];
  const el4=kar([dogru].concat(masum.slice(tur%2,tur%2+1).map(evk),yer.slice(tur*2%Math.max(1,yer.length-1),tur*2%Math.max(1,yer.length-1)+2).map(evk)),R0);
  R.soz(soz);let y=0;
  const h=elver(R,M.h1,el4,c=>{if(c.id===dogru.id){baski+=26;R.bas(baski);R.damga(M.cel);R.sars();setTimeout(()=>tepki(R),1100);return true}y++;if(++hata===1)S.wrong++;score({g:-2});baski=Math.max(5,baski-5);R.bas(baski);if(y>=2)h.ipucu(dogru.id);return T(M.x3)})};
 const tepki=R=>{R.sg.querySelectorAll('.koy').forEach(x=>x.remove());if(tur===2)return cozul(R);
  const ofke=(chI+tur+(chI/2|0))%2===0,l=ofke?OFKE:COZ;ikili(R,M.h2,[[M.sak,()=>sec(false)],[M.ust,()=>sec(true),'kr']]);const b=R.g.querySelector('.bln');if(b)b.remove();R.g.prepend(el('<div class="hal">'+T(l[(chI+tur)%2])+'</div>'));
  const sec=git=>{const iyi=git!==ofke;baski+=iyi?8:-8;R.bas(baski);if(iyi){SFX.find();score({g:3})}else{SFX.bad();R.sars()}R.temiz();R.g.appendChild(el('<div class="acl">'+T(iyi?OK[ofke?0:1]:NO[ofke?0:1])+'</div>'));devam(R,()=>{tur++;round()})}};
 const cozul=R=>{R.bas(100);R.temiz();const son=R.soz(SON);devam(R,()=>{const x=VAKA.ITIRAF[k];R.temiz();R.damga(M.itf);clearInterval(nabiz);SFX.win();score({g:hata?6:12,a:8,r:12});R.soz(x);
   devam(R,()=>{hush();const m=modal('<div class="big">📝</div><h3>'+T('KATİL YAKALANDI!')+'</h3><p>'+T(s.win)+'</p><div class="scrow"><span>'+T('Yakalanan zanlı')+'</span><b>'+(S.arrests||1)+'</b></div><button class="btn">'+T('Devam ▸')+'</button>');say(s.win,'anlat');m.querySelector('.btn').onclick=()=>{hush();m.remove();next()}})})};
};

/* ===== bölüm üretimine ekle ===== */
const _g=gen;gen=function(n,tc){const c=_g(n,tc),ar=c.steps.findIndex(s=>s.t==='arrest'),ot=c.steps.find(s=>s.kind==='otopsi');if(ar<0||!ot||!ot.rows)return c;const k=VAKA.V.findIndex(v=>ot.sub.startsWith(v.k+' · '));if(k<0||!VAKA.ITIRAF[k])return c;
 c.steps.splice(ar+1,0,{t:'itiraf',who:c.steps[ar].cul,konu:k,win:c.steps[ar].win});return c};
/* eski kayıt: eklenen adımlar kalan sıraya girsin. Eski sıra = yeni sıranın yeni adımlar çıkarılmış hâli. */
window.YENI_ADIM=new Set(['itiraf']);window.SORGU={evk,kar,oda,elver,durdur:()=>clearInterval(nabiz)};
const _r=resume;resume=function(sv){try{if(sv&&sv.gv===4&&sv.q&&sv.q.length&&sv.ch>=STORY&&!sv.q.some(x=>x.yan)){ensure(sv.ch,sv);const y=CH[sv.ch].steps,q=sv.q.map(x=>x.t),es=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
  if(!es(y.slice(-q.length).map(x=>x.t),q)){const e=y.map((x,i)=>i).filter(i=>!y[i].yan&&!YENI_ADIM.has(y[i].t)),t=e.slice(-q.length);if(es(t.map(i=>y[i].t),q))sv.q=y.slice(t[0])}}}catch(e){}return _r(sv)};
})();
