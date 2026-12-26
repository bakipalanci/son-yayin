/* ===== MAĞAZA UYGULAMASI: yalnız App Store / Google Play kopyasında bulunur =====
   Gizlilik ve bilgi ekranı, kayıtları silme, telefonun geri tuşu, titreşim, kaydın yedeği. */
import {Capacitor} from '@capacitor/core';
import {App} from '@capacitor/app';
import {Haptics} from '@capacitor/haptics';
import {Preferences} from '@capacitor/preferences';
import {Share} from '@capacitor/share';
import {SplashScreen} from '@capacitor/splash-screen';

const AYAR = __AYAR__, GIZLILIK = __GIZLILIK__;
const yerel = Capacitor.isNativePlatform(), ios = Capacitor.getPlatform() === 'ios';
const W = (a, en, ar, ko) => { DICT[a] = [en, ar, ko]; return a };
const T = {
  dugme: W('Gizlilik ve bilgi', 'Privacy and info', 'الخصوصية والمعلومات', '개인정보 및 안내'),
  hak: W('Oyun hakkında', 'About the game', 'عن اللعبة', '게임 안내'),
  kurgu: W('Bu oyundaki bütün kişiler, programlar ve olaylar kurgudur. Semt adları yalnız hikâye için kullanıldı. Gerçek kişi, program ya da olaylarla ilgisi yoktur.',
    'All people, shows and events in this game are fictional. District names are used only for the story. There is no link to real people, shows or events.',
    'جميع الأشخاص والبرامج والأحداث في هذه اللعبة خيالية. استُخدمت أسماء الأحياء من أجل القصة فقط. لا علاقة لها بأشخاص أو برامج أو أحداث حقيقية.',
    '이 게임의 모든 인물, 프로그램, 사건은 허구입니다. 지역 이름은 이야기를 위해서만 쓰였습니다. 실제 인물, 프로그램, 사건과 관련이 없습니다.'),
  yz: W('Yüzlerin, mekânların ve seslerin çoğu yapay zekâ ile üretildi. Görünen yüzler gerçek insanlara ait değildir.',
    'Most of the faces, places and voices were made with AI. The faces shown do not belong to real people.',
    'أُنشئت معظم الوجوه والأماكن والأصوات بالذكاء الاصطناعي. الوجوه الظاهرة لا تعود إلى أشخاص حقيقيين.',
    '얼굴, 장소, 목소리는 대부분 AI로 만들었습니다. 나오는 얼굴은 실제 사람이 아닙니다.'),
  uyari: W('Oyun cinayet soruşturması ve otopsi sahneleri içerir.', 'The game contains murder investigation and autopsy scenes.', 'تحتوي اللعبة على مشاهد تحقيق في جرائم قتل وتشريح.', '게임에 살인 수사와 부검 장면이 나옵니다.'),
  sil: W('Kayıtlarımı sil', 'Delete my data', 'احذف بياناتي', '내 데이터 삭제'),
  emin: W('Bütün ilerlemen ve puanların silinecek. Geri alınamaz.', 'All your progress and scores will be deleted. This cannot be undone.', 'سيُحذف كل تقدّمك ونقاطك. لا يمكن التراجع.', '모든 진행 상황과 점수가 삭제됩니다. 되돌릴 수 없습니다.'),
  evet: W('Evet, sil', 'Yes, delete', 'نعم، احذف', '네, 삭제'),
  vaz: W('Vazgeç', 'Cancel', 'إلغاء', '취소'),
  kapat: W('Kapat', 'Close', 'إغلاق', '닫기'),
  surum: W('Sürüm', 'Version', 'الإصدار', '버전'),
  paylas: W('🔗 Arkadaşınla paylaş', '🔗 Share with a friend', '🔗 شارك مع صديق', '🔗 친구에게 공유'),
  dene: W('Bu soruşturma oyununu dene:', 'Try this investigation game:', 'جرّب لعبة التحقيق هذه:', '이 수사 게임을 해 보세요:'),
  rapor: W('ADLİ TIP RAPORU', 'FORENSIC REPORT', 'تقرير الطب الشرعي', '법의학 보고서')
};
const say = s => tr(s);

/* ---- öbür dillerde Türkçe kalan yazılar ---- */
W('CANLI', 'LIVE', 'مباشر', '생방송'); W('ONAYLANDI', 'APPROVED', 'معتمد', '승인됨');
W('Sanığı kasten öldürmekten müebbet hapis cezasına çarptırıyorum. Duruşma sona erdi.', 'I sentence the defendant to life in prison for murder. The hearing is closed.', 'أحكم على المتهم بالسجن المؤبد بتهمة القتل العمد. رُفعت الجلسة.', '피고인에게 살인죄로 무기징역을 선고한다. 재판을 마친다.');
PAT.unshift(
  [/^(.+) bir delil getirdi\. Usulüne uygun topla\.$/, '$1 brought evidence. Collect it by the book.', 'أحضر $1 دليلاً. اجمعه حسب الأصول.', '$1이(가) 증거를 가져왔다. 절차대로 수집하라.'],
  [/^SERİ x(\d+)(.*)$/, 'STREAK x$1$2', 'سلسلة x$1$2', '연속 x$1$2'],
  [/^(\d+) puan$/, '$1 points', '$1 نقطة', '$1점'],
  [/^Dosya No: (SY-\d+) · Analiz Raporu$/, 'File no: $1 · Analysis report', 'ملف رقم: $1 · تقرير تحليل', '사건 번호: $1 · 분석 보고서']);

/* ---- görünüm ---- */
const st = document.createElement('style');
st.textContent = `.bilgi{max-height:calc(100dvh - 32px - env(safe-area-inset-top) - env(safe-area-inset-bottom))!important;text-align:start!important}
.bilgi .kay{overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:8px;line-height:1.45;font-size:15px;min-height:0}
.bilgi h3{font-size:19px}.bilgi h4{font-size:16px;color:#ffd54f;margin-top:8px}.bilgi small{opacity:.75}
.bilgi .btn{min-height:50px}.gzl{background:none;border:0;color:#cfd3ff;text-decoration:underline;font:600 14px system-ui;padding:12px;min-height:44px;cursor:pointer;align-self:center}
:lang(ar) .logo h1{line-height:1.5;padding:4px 0 10px}
:lang(en) .evx .bag.seal::after{content:'SEALED'}:lang(ar) .evx .bag.seal::after{content:'مختوم'}:lang(ko) .evx .bag.seal::after{content:'봉인됨'}
html{-webkit-text-size-adjust:100%}body{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;overscroll-behavior:none}.bilgi .kay{-webkit-user-select:text;user-select:text}
/* otopsinin iç muayenesi: tarama görüntüsü */
.tarama .ots:is([data-a=kesi],[data-a=organ],[data-a=emme],[data-a=beyin],[data-a=boru],[data-a=mide],[data-a=sonda]){filter:grayscale(1) contrast(1.25) brightness(.7) sepia(1) hue-rotate(155deg) saturate(1.7)}`;
document.head.appendChild(st);
if (AYAR.otopsi === 'tarama') document.documentElement.classList.add('tarama');

/* ---- gizlilik ve bilgi ---- */
const kacis = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function bilgi() {
  const g = GIZLILIK[LANG] || GIZLILIK.en, m = modal('');
  const kutu = m.querySelector('.box'); kutu.classList.add('bilgi');
  const bolum = g.bolum.filter(b => !/\{eposta\}/.test(b[1]) || AYAR.destek_eposta)
    .map(b => '<h4>' + kacis(b[0]) + '</h4><p>' + kacis(b[1]).replace('{eposta}', '<bdi>' + kacis(AYAR.destek_eposta) + '</bdi>') + '</p>').join('');
  kutu.innerHTML = '<div class="kay"><h3>' + say(T.hak) + '</h3><p>' + say(T.kurgu) + '</p><p>' + say(T.yz) + '</p><p>' + say(T.uyari) + '</p><h3>' + kacis(g.baslik) + '</h3>' + bolum +
    '<small>' + kacis(g.guncel) + ': ' + GIZLILIK.tarih + ' · ' + say(T.surum) + ' ' + AYAR.surum + '</small><button class="btn alt sl">' + say(T.sil) + '</button></div><button class="btn kp">' + say(T.kapat) + '</button>';
  kutu.querySelector('.kp').onclick = () => m.remove();
  kutu.querySelector('.sl').onclick = () => {
    const n = modal('<p>' + say(T.emin) + '</p><button class="btn ev">' + say(T.evet) + '</button><button class="btn alt vz">' + say(T.vaz) + '</button>');
    n.querySelector('.vz').onclick = () => n.remove();
    n.querySelector('.ev').onclick = async () => { siliniyor = true; anahtarlar().forEach(k => localStorage.removeItem(k)); if (yerel) await Preferences.remove({key: 'yedek'}); location.reload() };
  };
}
const magazaAdresi = () => ios ? (AYAR.app_store_id ? 'https://apps.apple.com/app/id' + AYAR.app_store_id : '') : (yerel ? 'https://play.google.com/store/apps/details?id=' + AYAR.paket : '');
function ekle() {
  const l = document.querySelector('.logo'); if (!l || l.querySelector('.gzl')) return;
  if (magazaAdresi()) { const p = document.createElement('button'); p.className = 'btn alt'; p.textContent = say(T.paylas); p.onclick = () => Share.share({title: 'Son Yayın', text: say(T.dene), url: magazaAdresi()}).catch(() => {}); l.appendChild(p) }
  const b = document.createElement('button'); b.className = 'gzl'; b.textContent = say(T.dugme); b.onclick = bilgi; l.appendChild(b);
}
new MutationObserver(ekle).observe(document.body, {childList: true, subtree: true}); ekle();

/* ---- otopsi adımının adı sahneye yazılsın (tarama görünümü için) ---- */
new MutationObserver(() => { const o = document.querySelector('.oto .ots'); if (!o) return; const c = CH[chI] && CH[chI].steps.find(x => x.kind === 'otopsi'); const k = VAKA.V.findIndex(v => c && c.sub.startsWith(v.k + ' · ')); const i = [...document.querySelectorAll('.otn i')].findIndex(x => x.className === 'on'), ad = k >= 0 && VAKA.OLUM[k].adim[i]; if (ad && o.dataset.a !== ad) o.dataset.a = ad }).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['class']});

/* ---- kayıt yedeği: sistem web kaydını temizlerse ilerleme geri gelir ---- */
let siliniyor = false, son = null;
const anahtarlar = () => Object.keys(localStorage).filter(k => k.startsWith('sonyayin_'));
const topla = () => JSON.stringify(Object.fromEntries(anahtarlar().sort().map(k => [k, localStorage.getItem(k)])));
async function yedekle() { if (!yerel || siliniyor) return; const v = topla(); if (v === son || !localStorage.getItem('sonyayin_v1')) return; son = v; try { await Preferences.set({key: 'yedek', value: v}) } catch (e) {} }
async function geriYukle() {
  if (!yerel || localStorage.getItem('sonyayin_v1')) return;
  try { const {value} = await Preferences.get({key: 'yedek'}); if (!value) return; const o = JSON.parse(value); for (const k in o) localStorage.setItem(k, o[k]); if (o.sonyayin_v1 && document.querySelector('.logo')) location.reload() } catch (e) {}
}
geriYukle(); setInterval(yedekle, 10000);

/* ---- tablet: oyun ekranı doldursun (görüntü alanı daraltılır, yazılar büyür) ---- */
const vp = document.querySelector('meta[name=viewport]'), tablet = Math.min(screen.width, screen.height) >= 700;
if (tablet && yerel) { let eski = ''; const ayarla = () => { const yan = matchMedia('(orientation:landscape)').matches, v = 'width=' + (yan ? 1000 : 640) + ',viewport-fit=cover'; if (v !== eski) { eski = v; vp.content = v } }; ayarla(); addEventListener('orientationchange', () => setTimeout(ayarla, 50)); matchMedia('(orientation:landscape)').addEventListener('change', ayarla) }

/* ---- telefon ---- */
const arka = () => { try { hush() } catch (e) {} try { if (AC && AC.state === 'running') AC.suspend() } catch (e) {} yedekle() };
const on = () => { try { if (AC && AC.state !== 'running') AC.resume() } catch (e) {} };
document.addEventListener('visibilitychange', () => document.hidden ? arka() : on());
if (yerel) {
  /* iPhone'da tarayıcı titreşimi yok; oyunun kendi titreşimleri telefonun titreşimine bağlanır */
  if (ios) try { Object.defineProperty(navigator, 'vibrate', {configurable: true, value: p => { const t = [].concat(p); let at = 0; t.forEach((ms, i) => { if (i % 2 === 0) setTimeout(() => Haptics.impact({style: ms > 100 ? 'HEAVY' : 'MEDIUM'}).catch(() => {}), at); at += ms }); return true }}) } catch (e) {}
  App.addListener('backButton', () => {
    const m = [...document.querySelectorAll('.modal')].pop();
    if (m) { const v = m.querySelector('.kp,.vz,.btn.alt'); if (v) v.click(); return }
    const t = document.querySelector('.tabov'); if (t) return t.remove();
    if (document.querySelector('.logo')) return App.minimizeApp();
    try { hush() } catch (e) {} title();
  });
  addEventListener('load', () => setTimeout(() => SplashScreen.hide().catch(() => {}), 150));
}
window.MAGAZA = {bilgi, AYAR};
