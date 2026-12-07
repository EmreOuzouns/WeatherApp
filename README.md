# WeatherApp

**WeatherApp**, anlık hava durumu, 24 saatlik tahminler ve 7 günlük öngörüleri dinamik HTML5 Canvas atmosfer animasyonlarıyla sunan hafif bir Progressive Web App (PWA) uygulamasıdır. Vanilla HTML5, CSS3 ve JavaScript ile geliştirilmiştir; herhangi bir API anahtarı veya backend sunucusu gerektirmez.

Canlı Demo: https://havadurumuemre.netlify.app/

---

## Ekran Görüntüleri (Tüm Hava Durumu Modları)

Uygulama, Open-Meteo'dan gelen WMO hava durumu koduna (`weather_code`), rüzgâr hızına (`wind_speed_10m`) ve gündüz/gece durumuna (`is_day`) göre arka plan gradyanını ve Canvas partikül motorunu otomatik olarak değiştirir:

| Açık / Güneşli (Gündüz) | Açık Gece (Hilal Ay & Yıldızlar) |
| :---: | :---: |
| ![Açık Gündüz](screenshots/clear_day.png) | ![Açık Gece](screenshots/clear_night.png) |

| Bulutlu (Gündüz) | Rüzgarlı (Açık + Rüzgar Çizgileri) |
| :---: | :---: |
| ![Bulutlu](screenshots/cloudy_day.png) | ![Rüzgarlı](screenshots/windy_day.png) |

| Yağmurlu | Sağanak / Fırtına & Şimşek (Gece) |
| :---: | :---: |
| ![Yağmurlu](screenshots/rain_day.png) | ![Fırtına ve Şimşek](screenshots/heavy_rain_night.png) |

| Karlı | Mobil Görünüm |
| :---: | :---: |
| ![Karlı](screenshots/snow_day.png) | ![Mobil Görünüm](screenshots/mobile_view.png) |

---

## Tasarımsal Açıklamalar

- **Glassmorphism Kart Yapısı (`style.css`):** Arka plandaki tam ekran `<canvas>` animasyonunun okunabilirliği bozmaması için `.glass-card` bileşeninde yarı saydam koyu cam efekti (`rgba(12, 16, 36, 0.58)` + `backdrop-filter: blur(14px)`) ve ince kenarlık (`--glass-border`) kullanılmıştır.
- **Dinamik Gökyüzü Gradyanları:** `.weather-bg` sınıfı `clear`, `cloudy`, `rain`, `heavy_rain` ve `snow` durumlarının her biri için gündüz ve `.night` gece varyantlarına sahiptir; geçişler `transition: background 1s ease` ile yumuşatılır.
- **Mobil Öncelikli ve Duyarlı Düzen (`@media (max-width: 520px)`):**
  - Arama girişi ve aksiyon butonları mobilde dikey olarak ayrılır; input `16px` font boyutuyla iOS otomatik yakınlaştırmasını engeller.
  - `min-height: 100dvh` ile mobil tarayıcı adres çubuğu değişimlerinde taşma önlenir.
  - Saatlik (`hourly-container`) ve 7 günlük (`forecast-container`) tahmin kartları dokunmatik yatay kaydırma (`scroll-snap-type: x proximity`) ile düzenlenmiştir.

---

## Kodsal Açıklamalar

### 1. Canvas Partikül Motoru ve Hava Durumu Parametreleri (`script.js`)
`updateBackground(code, windSpeed, isDay)` fonksiyonu WMO kodlarını görsel modlara eşler ve `initCanvas()` ile katmanlı `Particle` nesneleri üretir:

| Parametre / Koşul | Mod (`weatherType`) | Üretilen Efekt ve Partikül Sayısı |
| :--- | :--- | :--- |
| `code` ∈ `{0, 1}`, `isDay = 1` | `clear` | Dönen ışık huzmeli güneş çizimi |
| `code` ∈ `{0, 1}`, `isDay = 0` | `clear` + `night` | Hilal şeklinde ay + **100** parıldayan yıldız (`star`) |
| `code` ∈ `{2, 3, 45, 48}` | `cloudy` | **20** adet radyal gradyanlı süzülen bulut katmanı |
| `code` ∈ `{51, 53, 56, 61, 63, 66, 80}` | `rain` | **200** adet açılı, derinlikli (`z`) yağmur damlası |
| `code` ∈ `{55, 57, 65, 67, 81, 82, 95, 96, 99}` | `heavy_rain` | **350** adet yoğun yağmur damlası + rastgele aralıklı şimşek (`flashOpacity`) |
| `code` ∈ `{71, 73, 75, 77, 85, 86}` | `snow` | **300** adet sinüs salınımlı kar tanesi (`snow`) |
| `windSpeed > 20` (km/s) | `isWindy = true` | Mevcut efekte ek **40** adet yatay rüzgar çizgisi (`wind`) |

### 2. Konum Doğrulama ve Mahalle Bazlı Arama (`script.js`)
- **Girdi Kontrolü (`isValidSearchText`):** En az 2 karakter ve en az 2 harf içermeyen sorgular (yalnızca sayı veya noktalama) API'ye gitmeden reddedilir.
- **Yerleşim Filtresi (`isValidPlaceResult`):** OpenStreetMap **Nominatim**'den dönen sonuçlar yalnızca geçerli yerleşim ve idari birim türleriyle (`city`, `town`, `village`, `suburb`, `quarter`, `neighbourhood`, `district`, `province` vb.) sınırlandırılır; alakasız işletme/dükkân sonuçları elenir.
- **Akıllı Belirsizlik Yönetimi:** Tek kelimelik ve düşük öneme sahip belirsiz eşleşmelerde (ör. küçük bir köy adıyla çakışan sorgular) doğrudan yüklemek yerine kullanıcıya *"Tam eşleşme bulunamadı. Aradığınız konum bunlardan biri mi?"* listesi sunulur.
- **GPS & Ters Konum (`handleLocationSearch`):** `navigator.geolocation.getCurrentPosition` (`enableHighAccuracy: true`) ile alınan koordinat Nominatim `/reverse` ucuna gönderilerek bulunduğunuz mahalle, ilçe ve il adı çıkarılır.

### 3. Hava Durumu Verisi ve Saatlik Tahmin (`fetchWeatherData`)
- Open-Meteo `/v1/forecast` ucuna `models=best_match` ve `timezone=auto` parametreleriyle istek atılır.
- `findCurrentHourIndex()` fonksiyonu `current.time` değerini `hourly.time` dizisiyle eşleştirerek saatlik tahminleri gece yarısından değil, doğrudan **bulunulan saatten (`Şimdi`)** başlatıp sonraki 24 saati listeler.

### 4. PWA ve Önbellekleme (`manifest.json`, `sw.js`)
- `sw.js` (`weather-app-v19`), statik varlıkları önbelleğe alır ve `skipWaiting()` + `clients.claim()` ile güncellemelerin beklemeden aktif olmasını sağlar.

---

## Hava Durumu Doğruluğu ve Hata Payı

WeatherApp, ücretsiz ve açık kaynaklı meteoroloji kaynakları arasında en düşük hata payına sahip modellerden yararlanmak için Open-Meteo'nun `models=best_match` seçeneğini kullanır. Türkiye koordinatlarında bu yapı ağırlıklı olarak **ECMWF IFS (~9 km)** ve **DWD ICON-EU (~6.5 km)** sayısal hava tahmin (NWP) modellerini harmanlar ve koordinatın rakım bilgisini hesaba katar.

Bununla birlikte her meteoroloji modelinde doğası gereği belirli hata payları bulunabilir:

1. **Izgara (Grid) Çözünürlüğü (~6.5 – 9 km):** Modeller yeryüzünü belirli büyüklükte karelere bölerek hesaplama yapar. Aynı kare içinde kalan vadi, tepe, sahil şeridi veya yoğun yapılaşmış şehir merkezleri (kentsel ısı adası) arasında mikro iklim kaynaklı 1–3 °C farklar oluşabilir.
2. **Ani ve Yerel Yağışlar (Konvektif Olaylar):** Özellikle yaz aylarındaki ani sağanaklar veya yerel gök gürültülü fırtınalar küçük ölçekli atmosfer hareketlerine bağlıdır. Modeller bu yağışların saatini 1–2 saat kaydırabilir ya da birkaç kilometre ötede tahmin edebilir.
3. **Model Güncelleme Periyotları:** Küresel ve bölgesel modeller genellikle 6 saatte bir güncellenir. İki güncelleme arasında gelişen ani basınç veya rüzgâr değişimleri bir sonraki çalıştırmaya kadar anlık verilere tam yansımayabilir.
4. **Hissedilen Sıcaklık ve Rüzgâr:** Hissedilen sıcaklık; hava sıcaklığı, nem, rüzgâr hızı ve güneş radyasyonunun birleşiminden hesaplanır. Rüzgârdan korunaklı bir sokak ile açık bir alan arasında hissedilen sıcaklık farklılık gösterebilir.
5. **Saatlik vs. 15/30 Dakikalık Veri:** Türkiye üzerinde açık modellerde doğrudan 15–30 dakikalık yerel radar verisi üretilmediği için alt-saatlik değerler ara değer hesaplaması (interpolasyon) niteliğindedir. Bu nedenle uygulamada modelin kendi gerçek çözünürlüğü olan **1 saatlik** tahminler gösterilir.

---

## Lisans

Bu proje MIT Lisansı ile lisanslanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakabilirsiniz.
