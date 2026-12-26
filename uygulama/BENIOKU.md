# Son Yayın mağaza uygulaması

Oyunun App Store ve Google Play paketi. Oyun dosyaları uygulamanın içine konur, site açılmaz, internet kullanılmaz.

- `magaza_ayar.json`: sürüm, paket adı, destek e-postası, App Store numarası, otopsi görünümü (`acik` ya da `tarama`).
- `araclar/www_yap.py`: deponun kökündeki canlı oyundan `www/` klasörünü üretir. Canlı dosyaları değiştirmez.
- `kaynak/magaza.js`: yalnız uygulamada olan parça (gizlilik ekranı, kayıt silme, geri tuşu, titreşim, kayıt yedeği).
- `deneme/`: bölümleri kendisi oynayan deneme. Mağazaya gitmez.

Bu dal (`magaza`) yayına gitmez. `main` canlı sitedir.
