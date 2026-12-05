# Son Yayın kaynak kodu

- `orig.html`: elle yazılmış 4 bölümlük asıl oyun.
- `endless.js`: sonsuz bölüm sistemi. Konular `THEMES` dizisinde.
- `chars.js`: semt listeleri (`IST`, `DIS`), meslekler, düşünceler ve çizim portreler.
- `i18n.js`: dil seçimi (tr, en, ar, ko).
- `kadro.js` + `yuz/`: semte özel 3D karakter kadroları. Bir yüz yalnızca tek bölümde ve tek semtte kullanılır.
- `yol.js`: olay yerine giderken yol bulmacası. `tema.js`: görünüm, dosya haritası, karakter sesleri.
- `../ek.js`, `../yapboz.js`, `../patlat.js`: ses, yapboz ve patlatma paketleri; `build.py` bunları yamalayıp `site/` içine kopyalar.
- `ceviri.json`: `"Türkçe metin": [İngilizce, Arapça, Korece]`.
- `build.py`: `site/` klasörünü üretir (`mkdir -p site && python3 build.py`).
- `test.py`: bütün konuları otomatik oynayıp kontrol eder (`python3 test.py`).

## Yeni konu ekleme

`THEMES` dizisinin **sonuna** ekle (sırayı değiştirme, silme):
`[başlık, kapak, [2 sahne satırı], [4 olay, oluş sırasıyla], [3 şüpheli]]`

İsteğe bağlı 6. eleman: semt adı (`IST` ya da `DIS` listesinden, yoksa listeye ekle). Yeni konularda semti yaz.

Yeni her metni (başlık, sahne satırları, olaylar, rol, ifade, delil adları ve açıklamaları) `ceviri.json` dosyasına üç dilde ekle; test eksik çeviride kalır.
Rol yalnızca tek cinsiyete uyuyorsa (hala, görümce gibi) `endless.js` içindeki cinsiyet listesine ekle.

Şüpheli: `[rol, ifade, simge, suçlu delil adı, suçlu delil açıklaması, masum delil adı, masum delil açıklaması]`

- Kapak: villa, terminal, bedroom, workshop, studio, boathouse, gallery.
- Her şüphelinin suçlu delili kendi ifadesini açıkça çürütmeli, masum delili onu açıkça aklamalı.
- Suçlu rastgele seçilir; üç şüphelinin üçü de suçlu olabilecek şekilde yazılmalı.
- Metinler cinsiyetten bağımsız olmalı. Herkes kurgusal ve yetişkin; gerçek kişi, marka yok.

Bu dal (`gelistirme`) yayına gitmez. `main` dalı canlı siteye otomatik yayınlanır; kullanıcı onayı olmadan dokunma. Yayınlarken `site/` içeriği `main` köküne kopyalanır, `netlify.toml` korunur.
