# WeatherApp

**WeatherApp**, anlık hava durumu, saatlik tahminler ve 7 günlük öngörüleri dinamik HTML5 Canvas animasyonlarıyla sunan hafif bir Progressive Web App (PWA) uygulamasıdır. Vanilla HTML5, CSS3 ve JavaScript ile geliştirilmiştir; herhangi bir API anahtarı veya backend sunucusu gerektirmez.

Canlı Demo: https://havadurumuemre.netlify.app/

---

## Son Güncellemeler

- **Marka ve Arayüz:** Uygulama adı `WeatherApp` olarak güncellendi ve üst bilgi çubuğuna aktif tahmin modeli rozeti (`ECMWF / ICON`) eklendi.
- **Mobil Uyumluluk:** Telefon ekranları (`<= 480px`) için duyarlı (responsive) düzen eklendi; arama kutusu, dokunmatik butonlar, yatay kaydırmalı kartlar ve `100dvh` görünüm optimize edildi.
- **Akıllı Konum Doğrulama ve Mahalle Bazlı Arama:**
  - OpenStreetMap **Nominatim** altyapısı ile il, ilçe ve mahalle düzeyinde arama (ör. *İzmit Hacıhızır Mahallesi*) ve canlı otomatik tamamlama önerileri eklendi.
  - Geçersiz veya belirsiz aramalarda (ör. yalnızca 1-2 karakter, alakasız metin veya düşük öneme sahip köy eşleşmeleri) rastgele konum açmak yerine doğrulama/seçim listesi sunulur.
  - **Konumumu Bul** özelliği yüksek doğruluklu GPS (`enableHighAccuracy`) ve ters konum çözümleme (reverse geocoding) ile bulunduğunuz mahalleyi otomatik algılar.
- **Saatlik Tahmin ve Detaylı Veriler:**
  - Önümüzdeki **24 saatlik** dönem için 1 saatlik aralıklarla sıcaklık, **hissedilen sıcaklık**, yağış ihtimali ve gece/gündüz ikonları eklendi.
  - Güncel görünümde hissedilen sıcaklık, yağış ihtimali ve UV indeksi gösterilir.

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

## Teknik Yapı

- **Veri ve Konum (`script.js`):** Konum arama ve ters konum çözümleme için OpenStreetMap Nominatim API; anlık, saatlik ve 7 günlük meteorolojik veriler için Open-Meteo Forecast API (`best_match`) kullanılır.
- **Arayüz ve Stil (`index.html`, `style.css`):** Tam ekran `<canvas>` hava durumu partikül motoru üzerine kurulu mobil uyumlu glassmorphism arayüz.
- **PWA Desteği (`manifest.json`, `sw.js`):** Çevrimdışı önbellekleme ve mobil/masaüstü cihazlara uygulama olarak yüklenebilme desteği.

---

## Lisans

Bu proje MIT Lisansı ile lisanslanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakabilirsiniz.
