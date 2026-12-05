/* ===== DİLLER ===== */
const LANGS={tr:'Türkçe',en:'English',ar:'العربية',ko:'한국어'};
let LANG;try{LANG=localStorage.getItem('sonyayin_lang')}catch(e){}
if(!LANGS[LANG]){const n=(navigator.language||'tr').slice(0,2);LANG=LANGS[n]?n:'en'}
const LI=['en','ar','ko'].indexOf(LANG);
document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ar'?'rtl':'ltr';
const PAT=[
[/^(.+) dosyasından yırtık bir kare\. Biri görülmesini istememiş\.$/,'A torn shot from the $1 file. Someone didn\'t want it seen.','لقطة ممزقة من ملف $1. أحدهم لم يرد أن تُرى.','$1 사건의 찢어진 사진. 누군가 숨기려 했다.'],
[/^DOSYA (\d+)$/,'CASE $1','الملف $1','사건 $1'],
[/^Toplam yapboz puanın: (\d+)$/,'Total puzzle score: $1','مجموع نقاط الأحجية: $1','퍼즐 총점: $1'],
[/^⏱ ([\d.]+) sn$/,'⏱ $1 s','⏱ $1 ث','⏱ $1초'],
[/^⭐ (\d+) puan$/,'⭐ $1 points','⭐ $1 نقطة','⭐ $1점'],
[/^\+(\d+) puan · ([\d.]+) sn( · 🏆 Rekor)?$/,'+$1 points · $2 s','+$1 نقطة · $2 ث','+$1점 · $2초'],
[/^Yol: %(\d+)$/,'Road: $1%','الطريق: $1%','도로: $1%'],
[/^Olay yerine vardın! (⭐+) ▸$/,'You made it! $1 ▸','وصلت! $1 ▸','도착! $1 ▸'],
[/^Toplam yıldız: (\d+)$/,'Total stars: $1','مجموع النجوم: $1','총 별: $1'],
[/^Olmadı! Tekrar dene \((\d+) puan\)$/,'Not quite! Try again ($1 points)','لم تنجح! حاول مجدداً ($1)','실패! 다시 ($1점)'],
[/^🔥 ZİNCİR x(\d+)$/,'🔥 CHAIN x$1','🔥 سلسلة x$1','🔥 연쇄 x$1'],
[/^Bölüm (\d+): ([\s\S]+)$/,'Level $1: $2','المرحلة $1: $2','$1단계: $2'],
[/^Bölüm (\d+)$/,'Level $1','المرحلة $1','$1단계'],
[/^Bölüm (\d+) tamam$/,'Level $1 complete','اكتملت المرحلة $1','$1단계 완료'],
[/^Toplam yıldız: (\d+)$/,'Total stars: $1','مجموع النجوم: $1','총 별: $1'],
[/^Devam et \(Bölüm (\d+)\)$/,'Continue (Level $1)','متابعة (المرحلة $1)','이어하기 ($1단계)'],
[/^Hamle: (\d+)$/,'Moves: $1','الحركات: $1','이동: $1'],
[/^Sor bakalım\. \((\d+) soru hakkın var\)$/,'Ask away. (Questions left: $1)','اسأل. (الأسئلة المتبقية: $1)','물어보세요. (남은 질문: $1)'],
[/^(.+) bir delil getirdi$/,'$1 brought evidence','$1 يقدّم دليلاً','$1이(가) 증거를 가져왔다'],
[/^(Gerçek|Adalet|Reyting) ([+-]?\d+)$/,'$1 $2','$1 $2','$1 $2'],
[/^Yanlış tutuklama: (\d+)$/,'Wrongful arrests: $1','توقيفات خاطئة: $1','잘못된 구속: $1'],
[/^Yanlış delil: (\d+)$/,'Wrong evidence: $1','أدلة خاطئة: $1','틀린 증거: $1'],
[/^KARAR (\d+)\/(\d+)$/,'VERDICT $1/$2','القرار $1/$2','판결 $1/$2'],
[/^(.+) dosyası önünde\. Üç kişi, üç ifade\. Biri yalan söylüyor\.$/,'The $1 file is open. Three people, three stories. One is lying.','ملف $1 أمامنا. ثلاثة أشخاص وثلاث روايات. أحدهم يكذب.','$1 사건입니다. 세 사람, 세 진술. 한 명은 거짓말을 합니다.'],
[/^AKSOY HATTI – (.+)$/,'AKSOY HOTLINE – $1','خط أكسوي – $1','악소이 핫라인 – $1'],
[/^(.+) son günlerde bir tuhaftı, ama günahını almayayım\.$/,'$1 has been acting odd lately, but I don\'t want to accuse anyone.','$1 تصرفاته غريبة مؤخراً، لكني لا أريد أن أظلم أحداً.','$1이(가) 요즘 좀 이상했지만, 함부로 말하긴 그래요.'],
[/^(.+) mikrofon açık kaldı sanmıyor\. Dikkatli dinle\.$/,'$1 doesn\'t know the mic is still on. Listen carefully.','$1 لا يدري أن الميكروفون ما زال مفتوحاً. أنصت جيداً.','$1은(는) 마이크가 켜진 줄 모른다. 잘 들으세요.'],
[/^(.+) delil karşısında çözüldü\.$/,'$1 broke down in the face of the evidence.','انهار $1 أمام الدليل.','$1은(는) 증거 앞에서 무너졌다.'],
[/^(.+) haksız yere gözaltına alındı\.$/,'$1 was wrongly detained.','أُوقف $1 ظلماً.','$1은(는) 억울하게 구속됐다.'],
[/^(.+) serbest kaldı, dosyada soru işareti var\.$/,'$1 walked free; the file still has a question mark.','خرج $1 حراً وبقيت في الملف علامة استفهام.','$1은(는) 풀려났고 사건엔 의문이 남았다.'],
[/^(.+) aklandı\.$/,'$1 was cleared.','بُرّئ $1.','$1은(는) 혐의를 벗었다.'],
[/^Av\. Selin fısıldadı: “(.+)” kaydına bir bak\.$/,'Attorney Selin whispered: take a look at “$1”.','همست المحامية سيلين: انظر إلى «$1».','셀린 변호사가 속삭였다: “$1”을(를) 보세요.'],
[/^Sıra tutmadı\. İlk (\d+) adım doğruydu\.$/,'Wrong order. Correct steps from the start: $1.','الترتيب خاطئ. عدد الخطوات الأولى الصحيحة: $1.','순서가 틀렸어요. 처음부터 맞은 단계: $1.'],
[/^Delil yetersiz bulundu\. ([\s\S]+)$/,'The evidence was ruled insufficient. $1','اعتُبر الدليل غير كافٍ. $1','증거 불충분. $1'],
[/^(.+?) \((.+?)\): “([\s\S]+)”$/,'$1 ($2): “$3”','$1 ($2): «$3»','$1 ($2): “$3”'],
[/^“([\s\S]+)”$/,'“$1”','«$1»','“$1”',1],
[/^(.+), (\d+)$/,'$1, $2','$1، $2','$1, $2',1],
[/^([^:“”\n]{2,40}): ([\s\S]+)$/,'$1: $2','$1: $2','$1: $2',1]];
function look(c){const d=DICT[c];if(d)return d[LI];
for(const p of PAT){const m=c.match(p[0]);if(!m)continue;let hit=false;const g=m.slice(1).map(x=>{const y=tr(x);if(y!==x)hit=true;return y});if(p[4]&&!hit)continue;return p[LI+1].replace(/\$(\d)/g,(a,n)=>g[n-1])}
const low=c.charAt(0).toLocaleLowerCase('tr')+c.slice(1);if(low!==c&&DICT[low]){const t=DICT[low][LI];return t.charAt(0).toUpperCase()+t.slice(1)}
if(c.includes(' · ')){const a=c.split(' · '),b=a.map(tr);if(b.some((x,i)=>x!==a[i]))return b.join(' · ')}
return null}
function tr(s){if(LI<0||!s)return s;if(DICT[s])return DICT[s][LI];const m=s.match(/^(\s*[^\p{L}\p{N}“"'(«]*)([\s\S]*?)(\s*▸?\s*)$/u);if(!m||!m[2])return s;const r=look(m[2]);return r==null?s:m[1]+r+m[3]}
const deep=o=>typeof o==='string'?tr(o):Array.isArray(o)?o.map(deep):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,deep(v)])):o;
function fix(n){if(n.nodeType===3){const t=tr(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t}else if(n.nodeType===1&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'&&!n.classList.contains('lang')){for(const a of ['aria-label','alt']){const v=n.getAttribute(a);if(v){const t=tr(v);if(t!==v)n.setAttribute(a,t)}}n.childNodes.forEach(fix)}}
new MutationObserver(l=>{for(const m of l){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(fix)}}).observe(document.body,{childList:true,characterData:true,subtree:true});
function langbar(){const l=document.querySelector('.logo');if(!l||l.querySelector('.lang'))return;const w=el('<div class="lang" dir="ltr" style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0"></div>');for(const[k,n]of Object.entries(LANGS)){const b=el('<button class="mini"></button>');b.textContent=n;b.dataset.l=k;if(k===LANG)b.style.cssText='border:2px solid #ffb74d;color:#ffb74d';b.onclick=()=>{try{localStorage.setItem('sonyayin_lang',k)}catch(e){}location.reload()};w.appendChild(b)}l.querySelector('h1').before(w)}
new MutationObserver(langbar).observe(document.body,{childList:true,subtree:true});
