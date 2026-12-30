# TPS Lab

Karakter odaklı speedcube setup'ları üreten küp tuning atölyesi TPS Lab'in resmi web sitesi.

**Canlı site:** https://kaanmetemalcok.github.io/TPS-Labs/

## Signature Series

| Kod | Setup | Slogan |
| --- | --- | --- |
| A-001 | Apex | Her dönüşte kusursuz denge. |
| M-002 | Momentum | Her dönüşün bir adım önünde. |
| V-003 | Velvet | Yumuşak, yavaş demek değildir. |
| F-004 | Forge | Hassasiyet için dövüldü. |
| D-005 | Drift | Her hamlede akışta kal. |

## Sayfalar

- `index.html`: ana sayfa ve Signature Series tanıtımı
- `setups.html`: setup kartları, profil karşılaştırması ve filtreler
- `bakim.html`: bakım rehberi (alışma süresi, bakım aralıkları, temizlik, yağ yenileme)
- `hizmet.html`: hizmet ve süreç (kabul edilen küpler, kargo, elden teslim, ödeme)
- `philosophy.html`: Hassasiyet, Deney, Performans, Evrim
- `sss.html`: sık sorulan sorular ve iletişim
- `istek.html`: setup istek formu (ziyaretçinin e-posta uygulamasında hazır mesaj açar)
- `404.html`: bulunamayan sayfa

## Özellikler

- Saf HTML, CSS ve JavaScript (ES modülleri)
- Cihaz tercihini izleyen, elle değiştirilebilen koyu/açık mod
- Sayfalar arası yumuşak geçiş
- Setup'lara doğrudan bağlantı (ör. `setups.html#velvet`)
- "Azaltılmış hareket" tercihine saygı
- Link önizlemeleri, site haritası ve web manifest

## Proje yapısı

```
css/     site.css (tema değişkenleri ve tüm stiller)
js/      site.js (giriş), router.js, filters.js, motion.js, mode.js, request.js
img/     küp görselleri, ikonlar, art/ ve og/ klasörleri
fonts/   Satoshi ve Rajdhani
```

## Yerelde çalıştırma

JavaScript modülleri `file://` üzerinden yüklenmediği için yerel bir sunucu gerekir:

```bash
git clone https://github.com/KaanMeteMalcok/TPS-Labs.git
cd TPS-Labs
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini açın.

## Geliştirme notları

- Dosya bağlantıları `?v=...` sürüm eki taşır. Bir dosyayı değiştirdiğinizde ona giden bağlantılardaki eki de güncelleyin, yoksa tarayıcı eski kopyayı gösterebilir.
- `404.html`, `/TPS-Labs/` ile başlayan yollar kullanır. Alan adı veya repo adı değişirse bu yollar, canonical/OG adresleri, `sitemap.xml` ve `robots.txt` de güncellenmelidir.

## Lisans ve imza

Satoshi fontunun lisansı `fonts/Satoshi-LICENSE.txt` dosyasındadır.

© 2026 TPS Lab. Designed & Tuned by Mete Malçok.
