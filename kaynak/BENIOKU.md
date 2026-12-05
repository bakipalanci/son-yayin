# Son Yayın kaynak kodu

- `orig.html`: elle yazılmış 4 bölümlük asıl oyun.
- `endless.js`: sonsuz bölüm sistemi. Konular `THEMES` dizisinde.
- `build.py`: `site/` klasörünü üretir (`mkdir -p site && python3 build.py`).
- `test.py`: bütün konuları otomatik oynayıp kontrol eder (`python3 test.py`).

## Yeni konu ekleme

`THEMES` dizisinin **sonuna** ekle (sırayı değiştirme, silme):
`[başlık, kapak, [2 sahne satırı], [4 olay, oluş sırasıyla], [3 şüpheli]]`

Şüpheli: `[rol, ifade, simge, suçlu delil adı, suçlu delil açıklaması, masum delil adı, masum delil açıklaması]`

- Kapak: villa, terminal, bedroom, workshop, studio, boathouse, gallery.
- Her şüphelinin suçlu delili kendi ifadesini açıkça çürütmeli, masum delili onu açıkça aklamalı.
- Suçlu rastgele seçilir; üç şüphelinin üçü de suçlu olabilecek şekilde yazılmalı.
- Metinler cinsiyetten bağımsız olmalı. Herkes kurgusal ve yetişkin; gerçek kişi, marka yok.

Bu dal (`gelistirme`) yayına gitmez. `main` dalına kullanıcı onayı olmadan dokunma.
