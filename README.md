# WeatherApp

**WeatherApp**, anlık hava durumu, 24 saatlik tahminler ve 7 günlük öngörüleri dinamik HTML5 Canvas partikül animasyonlarıyla sunan, **Türkçe / İngilizce (TR / EN)** dil destekli hafif bir Progressive Web App (PWA) uygulamasıdır. Vanilla HTML5, CSS3 ve JavaScript ile geliştirilmiştir; herhangi bir API anahtarı veya backend sunucusu gerektirmez.

Canlı Demo: https://havadurumuemre.netlify.app/

---

## Özellikler ve Son Güncellemeler

- **Çift Dil Desteği (TR / EN):** Uygulama giriş ekranında ve üst çubukta yer alan dil seçici ile Türkçe ve İngilizce arasında anlık geçiş yapılır; seçilen dil `localStorage` üzerinde saklanır.
- **Mobil Uyumlu Tasarım:** Telefon ekranları (`<= 540px`) için optimize edilmiş düzen; tam genişlikte arama kutusu, kolay dokunulabilir butonlar, yatay kaydırmalı saatlik/günlük kartlar ve `100dvh` desteği.
- **Yüksek Okunabilirlik:** Tüm arayüz metinleri kalın (`600–800`) Outfit font ailesiyle ve sadeleştirilmiş düz metin etiketleriyle (ikon/sticker kalabalığı olmadan) tasarlanmıştır.
- **Akıllı Konum Doğrulama ve Mahalle Bazlı Arama:**
  - OpenStreetMap **Nominatim** altyapısı ile il, ilçe ve mahalle düzeyinde arama ve canlı otomatik tamamlama önerileri.
  - Geçersiz veya belirsiz aramalarda (ör. alakasız metinler veya düşük öneme sahip belirsiz eşleşmeler) rastgele konum açmak yerine doğrulama ve seçim listesi sunar.
  - **Konumumu Bul** özelliği yüksek doğruluklu GPS (`enableHighAccuracy: true`) ve ters konum çözümleme (reverse geocoding) ile bulunduğunuz konumu otomatik adlandırır.
- **Saatlik Tahmin ve Detaylı Veriler:**
  - Önümüzdeki **24 saat** için 1 saatlik aralıklarla sıcaklık, hissedilen sıcaklık, yağış ihtimali ve gece/gündüz ikonları.
  - Anlık görünümde hissedilen sıcaklık, nem, rüzgar, yağış ihtimali, basınç, UV indeksi, gün doğumu/batımı ve balık durumu.

---

## Ekran Görüntüleri (İngilizce Arayüz — London)

### Giriş ve Dil Seçimi Ekranı
![Welcome and Language Selector](screenshots/01-welcome-language.png)

### Dinamik Hava Durumu ve Partikül Efektleri

| Açık Gündüz (Clear Sky - Day) | Açık Gece (Clear Sky - Night) |
| :---: | :---: |
| ![Clear Day](screenshots/02-clear-day.png) | ![Clear Night](screenshots/03-clear-night.png) |

| Bulutlu (Overcast / Cloudy) | Yağmurlu (Moderate Rain) |
| :---: | :---: |
| ![Cloudy](screenshots/04-cloudy.png) | ![Rain](screenshots/05-rain.png) |

| Sağanak ve Fırtına (Thunderstorm / Heavy Rain) | Karlı (Moderate Snowfall) |
| :---: | :---: |
| ![Heavy Rain](screenshots/06-heavy-rain.png) | ![Snow](screenshots/07-snow.png) |

### Saatlik ve 7 Günlük Tahmin Görünümü (Hourly & 7-Day Forecast)
![Hourly and 7-Day Forecast](screenshots/08-hourly-daily-forecast.png)

---

## Tasarım ve Kod Mimarisi

### 1. Arayüz ve Tasarım (`index.html`, `style.css`)
- **Glassmorphism Kart Yapısı:** Tam ekran sabit `<canvas>` arka planının üzerinde yarı saydam, bulanık (`backdrop-filter: blur(14px)`) ve yüksek kontrastlı cam kart yer alır.
- **Tipografi:** Google Fonts `Outfit` (`500`, `600`, `700`, `800`) kalın font ağırlıklarıyla tüm başlık ve veri etiketlerinin her arka planda net okunması sağlanır.
- **Duyarlı (Responsive) Düzen:** Masaüstünde `max-width: 520px` ortalanmış kart, mobilde (`<= 540px`) arama çubuğu ve aksiyon butonlarını iki satıra bölen esnek yerleşim kullanılır.

### 2. Veri, Konum ve Animasyon Motoru (`script.js`)
- **Çok Dilli Yapı (`I18N` & `weatherCodesI18n`):** Tüm arayüz metinleri, WMO hava durumu kodları, tarih biçimleri ve hata mesajları `tr` / `en` sözlüklerinden dinamik olarak beslenir.
- **Konum Doğrulama (`searchLocations`, `isValidPlaceResult`):** Nominatim API yanıtları yalnızca geçerli yerleşim ve idari sınır türleriyle (`city`, `town`, `suburb`, `neighbourhood`, `district` vb.) filtrelenir; yinelenen kayıtlar temizlenir.
- **Saatlik ve Günlük Tahmin (`fetchWeatherData`, `updateHourlyForecast`):** Open-Meteo `models=best_match` üzerinden gelen verilerde `findCurrentHourIndex` ile yerel saate karşılık gelen saat dilimi bulunur ve sonraki 24 saatlik pencere kartlara aktarılır.
- **HTML5 Canvas Partikül Motoru (`Particle`, `updateBackground`, `animate`):** WMO hava durumu kodları ve `is_day` bilgisi `clear`, `cloudy`, `rain`, `heavy_rain` (şimşek efektli) ve `snow` sınıflarına eşlenir; güneş ışınları, hilal ay, parlayan yıldızlar, yağmur damlaları, kar taneleri ve rüzgar çizgileri `requestAnimationFrame` döngüsüyle çizilir.

### 3. PWA ve Çevrimdışı Destek (`manifest.json`, `sw.js`)
- Service Worker (`sw.js`) temel statik dosyaları önbelleğe alır ve yeni sürümlerde `skipWaiting` + `clients.claim` ile eski önbellekleri temizler.

---

## Hava Durumu Doğruluğu ve Hata Payı

WeatherApp, açık kaynaklı meteoroloji kaynakları arasında en düşük hata payına ulaşmak için Open-Meteo'nun `models=best_match` seçeneğini kullanır. Bölgeye göre **ECMWF IFS (~9 km)** ve **DWD ICON-EU (~6.5 km)** sayısal hava tahmin (NWP) modellerini harmanlar ve koordinatın rakım bilgisini hesaba katar.

Bununla birlikte her meteoroloji modelinde doğası gereği belirli hata payları oluşabilir:

1. **Izgara (Grid) Çözünürlüğü (~6.5 – 9 km):** Aynı kare içinde kalan vadi, tepe, sahil şeridi veya yoğun yapılaşmış şehir merkezleri (kentsel ısı adası) arasında mikro iklim kaynaklı 1–3 °C farklar görülebilir.
2. **Ani ve Yerel Yağışlar (Konvektif Olaylar):** Özellikle ani sağanaklar veya yerel gök gürültülü fırtınalar küçük ölçekli atmosfer hareketlerine bağlı olduğundan yağış saati 1–2 saat kayabilir.
3. **Model Güncelleme Periyotları:** Küresel ve bölgesel modeller genellikle 6 saatte bir güncellenir; iki güncelleme arasındaki ani değişimler bir sonraki çalıştırmaya kadar anlık verilere tam yansımayabilir.
4. **Hissedilen Sıcaklık:** Sıcaklık, nem, rüzgâr hızı ve güneş radyasyonunun birleşiminden hesaplanır; rüzgârdan korunaklı sokaklar ile açık alanlar arasında farklılık gösterebilir.
5. **1 Saatlik Tahmin Tercihi:** Türkiye üzerinde açık modellerde doğrudan 15–30 dakikalık yerel radar verisi üretilmediği için alt-saatlik değerler ara değer hesaplaması (interpolasyon) olur; bu nedenle modelin kendi gerçek çözünürlüğü olan **1 saatlik** veriler gösterilir.

---

## Lisans

Bu proje MIT Lisansı ile lisanslanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakabilirsiniz.
