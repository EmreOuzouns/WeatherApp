const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const favoriteBtn = document.getElementById('favoriteBtn');
const favoritesBar = document.getElementById('favoritesBar');
const searchSuggestions = document.getElementById('searchSuggestions');
const weatherContent = document.getElementById('weatherContent');
const hourlySection = document.getElementById('hourlySection');
const hourlyContainer = document.getElementById('hourlyContainer');
const hourlyTitle = document.getElementById('hourlyTitle');
const forecastSection = document.getElementById('forecastSection');
const forecastContainer = document.getElementById('forecastContainer');
const dailyTitle = document.getElementById('dailyTitle');
const loadingSpinner = document.getElementById('loadingSpinner');
const installAppBtn = document.getElementById('installAppBtn');
const installModal = document.getElementById('installModal');
const installModalTitle = document.getElementById('installModalTitle');
const installModalDesc = document.getElementById('installModalDesc');
const closeInstallModal = document.getElementById('closeInstallModal');
const langButtons = document.querySelectorAll('.lang-btn');

const I18N = {
    tr: {
        locale: 'tr-TR',
        pageTitle: 'WeatherApp - Hava Durumu',
        searchPlaceholder: 'İl, ilçe veya mahalle ara (Örn: İstanbul)...',
        searchTitle: 'Ara',
        locationTitle: 'Bulunduğum Konumu Kullan',
        favoriteTitle: 'Favorilere Ekle',
        installTitle: 'Uygulamayı Yükle',
        welcomeText: 'Hava durumunu görmek için il, ilçe veya mahalle arayın ya da konum butonuna dokunun.',
        hourlyTitle: 'Saatlik Tahmin (24 Saat)',
        dailyTitle: '7 Günlük Tahmin',
        localTimePrefix: 'Yerel Saat',
        feelsLike: 'Hissedilen',
        feelsShort: 'Hiss.',
        humidity: 'Nem',
        wind: 'Rüzgar',
        windGusts: 'Rüzgar Hamlesi',
        windUnit: 'km/s',
        precipProb: 'Yağış İhtimali',
        precipShort: 'Yağış',
        pressure: 'Basınç',
        uvIndex: 'UV İndeksi',
        dewPoint: 'Çiy Noktası',
        visibility: 'Görüş Mesafesi',
        cloudCover: 'Bulutluluk',
        airQuality: 'Hava Kalitesi',
        aqiGood: 'İyi',
        aqiFair: 'Orta',
        aqiModerate: 'Hassas',
        aqiPoor: 'Kötü',
        aqiVeryPoor: 'Çok Kötü',
        highLow: 'En Yüksek / Düşük',
        catAtmosphere: 'Atmosfer & Görüş',
        catSun: 'Güneş & UV',
        catWindFishing: 'Rüzgar & Balık',
        sunrise: 'Gün Doğumu',
        sunset: 'Gün Batımı',
        daylight: 'Gün Uzunluğu',
        uvLow: 'Düşük',
        uvModerate: 'Orta',
        uvHigh: 'Yüksek',
        uvVeryHigh: 'Çok Yüksek',
        uvExtreme: 'Aşırı',
        uvLowTip: 'Güneş koruması gerekmez',
        uvModTip: 'Güneş kremi ve gözlük önerilir',
        uvHighTip: 'Öğle saatlerinde gölgede kalın',
        uvVeryHighTip: 'Yüksek koruma (SPF 30+) şart',
        uvExtremeTip: 'Dışarıda uzun süre kalmayın',
        pressureLow: 'Düşük',
        pressureNormal: 'Normal',
        pressureHigh: 'Yüksek',
        pressureLowTip: 'Değişken veya yağışlı hava eğilimi',
        pressureNormalTip: 'Dengeli atmosfer basıncı',
        pressureHighTip: 'Sakin ve açık hava eğilimi',
        dewDry: 'Kuru',
        dewComfort: 'Konforlu',
        dewHumid: 'Nemli',
        dewMuggy: 'Bunaltıcı',
        dewDryTip: 'Hava ferah ve kuru',
        dewComfortTip: 'Dışarısı için ideal nem dengesi',
        dewHumidTip: 'Hafif yapışkanlık hissedilebilir',
        dewMuggyTip: 'Yüksek nem nedeniyle bunaltıcı',
        visClear: 'Net',
        visMod: 'Orta',
        visLow: 'Kısıtlı',
        visClearTip: 'Sürüş ve açık alan görüşü net',
        visModTip: 'Hafif pus veya yağış etkisi',
        visLowTip: 'Sis veya yoğun yağışa dikkat',
        cloudClear: 'Açık',
        cloudPartly: 'Parçalı',
        cloudOvercast: 'Yoğun',
        cloudClearTip: 'Gökyüzü büyük ölçüde açık',
        cloudPartlyTip: 'Güneş ve bulut geçişleri var',
        cloudOvercastTip: 'Gökyüzü bulutlarla kaplı',
        windCalm: 'Sakin',
        windBreeze: 'Hafif Esinti',
        windModerate: 'Orta Rüzgar',
        windStrong: 'Kuvvetli',
        gustMildTip: 'Ani rüzgar artışı düşük',
        gustModTip: 'Zaman zaman sert esebilir',
        gustStrongTip: 'Ani sert rüzgar hamlelerine dikkat',
        fishing: 'Balık Durumu',
        fishingExcellent: 'Mükemmel',
        fishingAverage: 'Ortalama',
        fishingBad: 'Kötü',
        fishingExcellentTip: 'Hava balık tutmak için mükemmel',
        fishingAverageTip: 'Hava balık tutmak için ortalama',
        fishingBadTip: 'Hava balık tutmak için kötü',
        now: 'Şimdi',
        today: 'Bugün',
        unknown: 'Bilinmiyor',
        yourLocation: 'Konumunuz',
        noSuggestionFound: 'Geçerli bir il, ilçe veya mahalle bulunamadı.',
        ambiguousPrompt: 'Tam eşleşme bulunamadı. Aradığınız konum bunlardan biri mi?',
        invalidQueryError: 'Lütfen en az 2 harfli geçerli bir il, ilçe veya mahalle adı girin.',
        notFoundError: 'Konum bulunamadı. Lütfen geçerli bir il, ilçe veya mahalle adı girin.',
        geoUnsupportedError: 'Tarayıcınız konum özelliğini desteklemiyor.',
        geoFailedError: 'Konum alınamadı',
        geoServiceError: 'Konum servisine şu an ulaşılamıyor. Lütfen tekrar deneyin.',
        weatherFetchError: 'Hava durumu verisi alınamadı.',
        favAdded: 'Favorilere eklendi',
        favRemoved: 'Favorilerden çıkarıldı',
        appInstalled: 'Uygulama yüklendi',
        installManual: 'Yüklemek için tarayıcı menüsünden "Uygulamayı Yükle" veya "Ana Ekrana Ekle"yi seçin.',
        installOk: 'Tamam',
        installIos: 'iPhone / iPad (Safari) için: Alttaki Paylaş simgesine dokunun ve "Ana Ekrana Ekle" seçeneğini seçin.',
        installAndroid: 'Android (Chrome) için: Sağ üstteki üç nokta (⋮) menüsüne dokunun ve "Ana ekrana ekle" veya "Uygulamayı yükle"yi seçin.',
        installDesktop: 'Bilgisayar (Chrome / Edge) için: Adres çubuğunun sağındaki Yükle simgesine tıklayın veya tarayıcı menüsünden "WeatherApp uygulamasını yükle"yi seçin.',
        installAlready: 'Uygulama zaten cihazınıza yüklenmiş veya tarayıcınız doğrudan yükleme penceresini henüz tetiklemedi. Menüden yükleyebilirsiniz.',
        loading: 'Yükleniyor...'
    },
    en: {
        locale: 'en-GB',
        pageTitle: 'WeatherApp - Forecast',
        searchPlaceholder: 'Search city, district or neighborhood (e.g. London)...',
        searchTitle: 'Search',
        locationTitle: 'Use My Location',
        favoriteTitle: 'Add to Favorites',
        installTitle: 'Install App',
        welcomeText: 'Search for a city, district, or neighborhood, or tap the location button to view the weather.',
        hourlyTitle: 'Hourly Forecast (24h)',
        dailyTitle: '7-Day Forecast',
        localTimePrefix: 'Local Time',
        feelsLike: 'Feels like',
        feelsShort: 'Feels',
        humidity: 'Humidity',
        wind: 'Wind',
        windGusts: 'Wind Gusts',
        windUnit: 'km/h',
        precipProb: 'Precipitation',
        precipShort: 'Rain',
        pressure: 'Pressure',
        uvIndex: 'UV Index',
        dewPoint: 'Dew Point',
        visibility: 'Visibility',
        cloudCover: 'Cloud Cover',
        airQuality: 'Air Quality',
        aqiGood: 'Good',
        aqiFair: 'Fair',
        aqiModerate: 'Moderate',
        aqiPoor: 'Poor',
        aqiVeryPoor: 'Very Poor',
        highLow: 'High / Low',
        catAtmosphere: 'Atmosphere & View',
        catSun: 'Sun & UV',
        catWindFishing: 'Wind & Fishing',
        sunrise: 'Sunrise',
        sunset: 'Sunset',
        daylight: 'Daylight',
        uvLow: 'Low',
        uvModerate: 'Moderate',
        uvHigh: 'High',
        uvVeryHigh: 'Very High',
        uvExtreme: 'Extreme',
        uvLowTip: 'No sun protection needed',
        uvModTip: 'Sunscreen & sunglasses advised',
        uvHighTip: 'Seek shade around midday',
        uvVeryHighTip: 'SPF 30+ protection essential',
        uvExtremeTip: 'Avoid prolonged sun exposure',
        pressureLow: 'Low',
        pressureNormal: 'Normal',
        pressureHigh: 'High',
        pressureLowTip: 'Unsettled or rainy trend',
        pressureNormalTip: 'Balanced atmospheric pressure',
        pressureHighTip: 'Calm & clear weather trend',
        dewDry: 'Dry',
        dewComfort: 'Comfortable',
        dewHumid: 'Humid',
        dewMuggy: 'Muggy',
        dewDryTip: 'Crisp and dry air',
        dewComfortTip: 'Ideal outdoor moisture comfort',
        dewHumidTip: 'Slightly sticky air feel',
        dewMuggyTip: 'Heavy moisture in the air',
        visClear: 'Clear',
        visMod: 'Moderate',
        visLow: 'Limited',
        visClearTip: 'Clear road & outdoor visibility',
        visModTip: 'Light haze or rain effect',
        visLowTip: 'Watch for fog or heavy rain',
        cloudClear: 'Clear',
        cloudPartly: 'Partly',
        cloudOvercast: 'Dense',
        cloudClearTip: 'Mostly clear sky',
        cloudPartlyTip: 'Mix of sun and clouds',
        cloudOvercastTip: 'Sky mostly covered by clouds',
        windCalm: 'Calm',
        windBreeze: 'Light Breeze',
        windModerate: 'Moderate',
        windStrong: 'Strong',
        gustMildTip: 'Low sudden wind spikes',
        gustModTip: 'Occasional brisk gusts',
        gustStrongTip: 'Watch for strong sudden gusts',
        fishing: 'Fishing',
        fishingExcellent: 'Excellent',
        fishingAverage: 'Average',
        fishingBad: 'Poor',
        fishingExcellentTip: 'Great weather conditions for fishing',
        fishingAverageTip: 'Average weather conditions for fishing',
        fishingBadTip: 'Poor weather conditions for fishing',
        now: 'Now',
        today: 'Today',
        unknown: 'Unknown',
        yourLocation: 'Your Location',
        noSuggestionFound: 'No valid city, district, or neighborhood found.',
        ambiguousPrompt: 'No exact match found. Did you mean one of these?',
        invalidQueryError: 'Please enter a valid location name with at least 2 letters.',
        notFoundError: 'Location not found. Please enter a valid city, district, or neighborhood.',
        geoUnsupportedError: 'Geolocation is not supported by your browser.',
        geoFailedError: 'Unable to retrieve location',
        geoServiceError: 'Location service is currently unavailable. Please try again.',
        weatherFetchError: 'Unable to fetch weather data.',
        favAdded: 'Added to favorites',
        favRemoved: 'Removed from favorites',
        appInstalled: 'App installed',
        installManual: 'To install, open your browser menu and tap "Install App" or "Add to Home Screen".',
        installOk: 'Got it',
        installIos: 'On iPhone / iPad (Safari): Tap the Share icon at the bottom and choose "Add to Home Screen".',
        installAndroid: 'On Android (Chrome): Tap the three-dot menu (⋮) in the top right and select "Add to Home screen" or "Install app".',
        installDesktop: 'On Desktop (Chrome / Edge): Click the Install icon on the right side of the address bar, or open the browser menu and select "Install WeatherApp".',
        installAlready: 'The app may already be installed, or your browser has not triggered the native prompt yet.',
        loading: 'Loading...'
    }
};

const weatherCodesI18n = {
    tr: {
        0: 'Açık', 1: 'Çoğunlukla Açık', 2: 'Parçalı Bulutlu', 3: 'Kapalı',
        45: 'Sisli', 48: 'Kırağı', 51: 'Hafif Çiseleme', 53: 'Çiseleme', 55: 'Yoğun Çiseleme',
        56: 'Hafif Dondurucu Çiseleme', 57: 'Dondurucu Çiseleme',
        61: 'Hafif Yağmur', 63: 'Yağmur', 65: 'Şiddetli Yağmur',
        66: 'Hafif Dondurucu Yağmur', 67: 'Dondurucu Yağmur',
        71: 'Hafif Kar', 73: 'Kar Yağışlı', 75: 'Yoğun Kar', 77: 'Kar Taneleri',
        80: 'Hafif Sağanak Yağış', 81: 'Sağanak Yağış', 82: 'Şiddetli Sağanak Yağış',
        85: 'Hafif Kar Sağanağı', 86: 'Kar Sağanağı',
        95: 'Fırtına', 96: 'Hafif Dolu Fırtınası', 99: 'Şiddetli Dolu Fırtınası'
    },
    en: {
        0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
        45: 'Foggy', 48: 'Depositing Rime Fog', 51: 'Light Drizzle', 53: 'Moderate Drizzle', 55: 'Dense Drizzle',
        56: 'Light Freezing Drizzle', 57: 'Dense Freezing Drizzle',
        61: 'Slight Rain', 63: 'Moderate Rain', 65: 'Heavy Rain',
        66: 'Light Freezing Rain', 67: 'Heavy Freezing Rain',
        71: 'Slight Snowfall', 73: 'Moderate Snowfall', 75: 'Heavy Snowfall', 77: 'Snow Grains',
        80: 'Slight Rain Showers', 81: 'Moderate Rain Showers', 82: 'Violent Rain Showers',
        85: 'Slight Snow Showers', 86: 'Heavy Snow Showers',
        95: 'Thunderstorm', 96: 'Thunderstorm with Slight Hail', 99: 'Thunderstorm with Heavy Hail'
    }
};

const weatherIcons = {
    0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️', 45: '🌫️', 48: '🌫️',
    51: '🌧️', 53: '🌧️', 55: '🌧️', 56: '🌧️', 57: '🌧️',
    61: '🌧️', 63: '🌧️', 65: '⛈️', 66: '🌧️', 67: '🌧️',
    71: '❄️', 73: '❄️', 75: '❄️', 77: '❄️',
    80: '🌧️', 81: '🌧️', 82: '⛈️',
    85: '❄️', 86: '❄️',
    95: '⛈️', 96: '⛈️', 99: '⛈️'
};

function getWeatherIcon(code, isDay = 1) {
    if (isDay === 0) {
        if (code === 0 || code === 1) return '🌙';
        if (code === 2) return '☁️';
    }
    return weatherIcons[code] || '?';
}

const VALID_ADDRESS_TYPES = new Set([
    'city', 'town', 'village', 'hamlet', 'suburb', 'quarter', 'neighbourhood',
    'municipality', 'county', 'district', 'state', 'province', 'region',
    'country', 'island', 'administrative', 'borough', 'locality'
]);

const urlParams = new URLSearchParams(window.location.search);
let currentLang = (urlParams.get('lang') === 'en' || urlParams.get('lang') === 'tr')
    ? urlParams.get('lang')
    : (localStorage.getItem('weatherLang') || 'tr');

let currentLocation = null; // { title, subtitle, lat, lon }
let lastWeatherPayload = null;
let currentCityTimeZone = '';
let clockInterval;
let deferredPrompt;
let suggestionDebounceTimer;
let activeSearchAbortController = null;

function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.tr[key] || key;
}

function setLanguage(lang) {
    if (lang !== 'tr' && lang !== 'en') return;
    currentLang = lang;
    localStorage.setItem('weatherLang', lang);
    applyLanguageUI();

    if (lastWeatherPayload && currentLocation) {
        const currentHourIndex = findCurrentHourIndex(lastWeatherPayload.hourly, lastWeatherPayload.current.time);
        updateUI(
            currentLocation.title,
            currentLocation.subtitle,
            lastWeatherPayload.current,
            lastWeatherPayload.daily,
            lastWeatherPayload.hourly,
            currentHourIndex
        );
        updateHourlyForecast(lastWeatherPayload.hourly, currentHourIndex);
        updateForecast(lastWeatherPayload.daily);
        updateClockDisplay();
    } else {
        renderWelcomeState();
    }
}

function applyLanguageUI() {
    document.documentElement.lang = currentLang;
    document.title = t('pageTitle');
    cityInput.placeholder = t('searchPlaceholder');
    searchBtn.title = t('searchTitle');
    locationBtn.title = t('locationTitle');
    favoriteBtn.title = t('favoriteTitle');
    installAppBtn.title = t('installTitle');
    hourlyTitle.textContent = t('hourlyTitle');
    dailyTitle.textContent = t('dailyTitle');

    langButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
}

function renderWelcomeState() {
    weatherContent.innerHTML = `
        <div class="initial-message fade-in">
            <p>${escapeHtml(t('welcomeText'))}</p>
        </div>
    `;
}

langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// Başlangıç ayarları
function updateMobileModeClass() {
    const ua = navigator.userAgent || '';
    const isMobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const isCoarseTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches && window.innerWidth <= 1024;
    const isStandaloneMobile = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches && window.innerWidth <= 1024;
    document.body.classList.toggle('is-mobile', Boolean(isMobileUa || isCoarseTouch || isStandaloneMobile || window.innerWidth <= 600));
}

updateMobileModeClass();
window.addEventListener('resize', updateMobileModeClass);

applyLanguageUI();
loadFavorites();
renderWelcomeState();

searchBtn.addEventListener('click', () => handleSearch(cityInput.value.trim()));
locationBtn.addEventListener('click', handleLocationSearch);
favoriteBtn.addEventListener('click', toggleFavorite);

cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        hideSuggestions();
        handleSearch(cityInput.value.trim());
    } else if (e.key === 'Escape') {
        hideSuggestions();
    }
});

cityInput.addEventListener('input', () => {
    const query = cityInput.value.trim();
    clearTimeout(suggestionDebounceTimer);

    if (!isValidSearchText(query)) {
        hideSuggestions();
        return;
    }

    suggestionDebounceTimer = setTimeout(() => {
        fetchAndShowSuggestions(query);
    }, 350);
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-input-wrapper')) {
        hideSuggestions();
    }
});

// PWA kurulum eventleri
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installAppBtn.classList.remove('hidden');
});

installAppBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);
        deferredPrompt = null;
        return;
    }
    showInstallGuideModal();
});

function showInstallGuideModal() {
    if (!installModal) {
        showToast(t('installManual'));
        return;
    }
    const ua = navigator.userAgent || '';
    const isIos = /iPad|iPhone|iPod/.test(ua);
    const isAndroid = /Android/.test(ua);
    installModalTitle.textContent = t('installTitle');
    installModalDesc.textContent = isIos ? t('installIos') : (isAndroid ? t('installAndroid') : t('installDesktop'));
    closeInstallModal.textContent = t('installOk');
    installModal.classList.remove('hidden');
}

if (closeInstallModal) {
    closeInstallModal.addEventListener('click', () => installModal.classList.add('hidden'));
}
if (installModal) {
    installModal.addEventListener('click', (e) => {
        if (e.target === installModal) installModal.classList.add('hidden');
    });
}

window.addEventListener('appinstalled', () => {
    showToast(t('appInstalled'));
});

function isValidSearchText(text) {
    if (!text || text.length < 2) return false;
    const letters = text.match(/\p{L}/gu);
    return Boolean(letters && letters.length >= 2);
}

function isValidPlaceResult(item) {
    if (!item) return false;
    if (VALID_ADDRESS_TYPES.has(item.addresstype)) return true;
    if (item.category === 'place' || item.category === 'boundary') return true;
    return false;
}

function formatNominatimPlace(item) {
    const addr = item.address || {};
    const primary = item.name
        || addr.neighbourhood
        || addr.suburb
        || addr.quarter
        || addr.village
        || addr.town
        || addr.city
        || addr.province
        || addr.state
        || addr.country
        || t('unknown');

    const parts = [];
    const district = addr.town || addr.city_district || addr.county || addr.district;
    const city = addr.province || addr.state || addr.city;
    const country = addr.country;

    [district, city, country].forEach((part) => {
        if (part && part.toLowerCase() !== primary.toLowerCase() && !parts.some(p => p.toLowerCase() === part.toLowerCase())) {
            parts.push(part);
        }
    });

    return {
        title: primary,
        subtitle: parts.join(', '),
        lat: parseFloat(item.lat),
        lon: parseFloat(item.lon),
        addresstype: item.addresstype || '',
        importance: Number(item.importance || 0)
    };
}

async function searchLocations(query) {
    if (activeSearchAbortController) {
        activeSearchAbortController.abort();
    }
    activeSearchAbortController = new AbortController();

    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=jsonv2&addressdetails=1&accept-language=${currentLang}&limit=8`;
    const res = await fetch(url, {
        signal: activeSearchAbortController.signal,
        headers: { 'Accept': 'application/json' }
    });

    if (!res.ok) {
        throw new Error(t('geoServiceError'));
    }

    const raw = await res.json();
    const valid = raw.filter(isValidPlaceResult).map(formatNominatimPlace);

    const unique = [];
    const seen = new Set();
    for (const loc of valid) {
        const key = `${loc.title}|${loc.subtitle}`.toLowerCase();
        if (!seen.has(key)) {
            seen.add(key);
            unique.push(loc);
        }
    }
    return unique;
}

async function fetchAndShowSuggestions(query) {
    try {
        const results = await searchLocations(query);
        renderSuggestions(results);
    } catch (err) {
        if (err.name !== 'AbortError') {
            hideSuggestions();
        }
    }
}

function renderSuggestions(results, headerText = '') {
    searchSuggestions.innerHTML = '';

    if (!results || results.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'suggestion-empty';
        empty.textContent = t('noSuggestionFound');
        searchSuggestions.appendChild(empty);
        searchSuggestions.classList.remove('hidden');
        return;
    }

    if (headerText) {
        const header = document.createElement('div');
        header.className = 'suggestion-empty';
        header.style.color = '#93c5fd';
        header.textContent = headerText;
        searchSuggestions.appendChild(header);
    }

    results.slice(0, 6).forEach((loc) => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.setAttribute('role', 'option');

        const main = document.createElement('div');
        main.className = 'suggestion-main';
        main.textContent = loc.title;

        const sub = document.createElement('div');
        sub.className = 'suggestion-sub';
        sub.textContent = loc.subtitle || '';

        item.appendChild(main);
        if (loc.subtitle) item.appendChild(sub);

        item.addEventListener('click', () => {
            cityInput.value = loc.subtitle ? `${loc.title}, ${loc.subtitle.split(',')[0]}` : loc.title;
            hideSuggestions();
            selectLocation(loc);
        });

        searchSuggestions.appendChild(item);
    });

    searchSuggestions.classList.remove('hidden');
}

function hideSuggestions() {
    searchSuggestions.classList.add('hidden');
}

async function selectLocation(loc) {
    showLoading(true);
    try {
        await fetchWeatherData(loc.lat, loc.lon, loc.title, loc.subtitle);
    } catch (error) {
        showError(error.message);
    } finally {
        showLoading(false);
    }
}

async function handleSearch(query) {
    if (!isValidSearchText(query)) {
        showError(t('invalidQueryError'));
        return;
    }

    showLoading(true);
    try {
        const results = await searchLocations(query);

        if (results.length === 0) {
            throw new Error(t('notFoundError'));
        }

        const top = results[0];
        const queryWords = query.toLowerCase().split(/\s+/).filter(Boolean);
        const isMajorOrMultiWord =
            queryWords.length >= 2 ||
            ['city', 'town', 'province', 'state', 'country', 'suburb', 'quarter', 'neighbourhood', 'district', 'county', 'municipality'].includes(top.addresstype) ||
            top.importance >= 0.3;

        if (!isMajorOrMultiWord) {
            showLoading(false);
            renderSuggestions(results, t('ambiguousPrompt'));
            return;
        }

        await fetchWeatherData(top.lat, top.lon, top.title, top.subtitle);
    } catch (error) {
        if (error.name !== 'AbortError') {
            showError(error.message);
        }
    } finally {
        showLoading(false);
    }
}

async function handleLocationSearch() {
    if (!navigator.geolocation) {
        showError(t('geoUnsupportedError'));
        return;
    }

    showLoading(true);
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            try {
                let title = t('yourLocation');
                let subtitle = '';

                try {
                    const revUrl = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=jsonv2&addressdetails=1&accept-language=${currentLang}`;
                    const revRes = await fetch(revUrl, { headers: { 'Accept': 'application/json' } });
                    if (revRes.ok) {
                        const revData = await revRes.json();
                        const addr = revData.address || {};
                        title = addr.neighbourhood || addr.suburb || addr.quarter || addr.village || addr.town || addr.city_district || addr.city || t('yourLocation');
                        const district = addr.town || addr.city_district || addr.county || addr.district;
                        const city = addr.province || addr.state || addr.city;
                        const country = addr.country;
                        const parts = [];
                        [district, city, country].forEach((p) => {
                            if (p && p.toLowerCase() !== title.toLowerCase() && !parts.some(x => x.toLowerCase() === p.toLowerCase())) {
                                parts.push(p);
                            }
                        });
                        subtitle = parts.join(', ');
                    }
                } catch (revErr) {
                    console.warn('Reverse geocoding failed:', revErr);
                }

                await fetchWeatherData(latitude, longitude, title, subtitle);
            } catch (error) {
                showError(error.message);
            } finally {
                showLoading(false);
            }
        },
        (error) => {
            showLoading(false);
            showError(`${t('geoFailedError')}: ${error.message}`);
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 60000
        }
    );
}

async function fetchWeatherData(lat, lon, title, subtitle) {
    currentLocation = { title, subtitle, lat, lon };

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}`
        + `&current=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,cloud_cover,visibility,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure,precipitation,is_day`
        + `&hourly=temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,is_day`
        + `&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_probability_max,sunrise,sunset,uv_index_max`
        + `&models=best_match&timezone=auto&forecast_days=7`;

    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi`;

    const [weatherRes, aqiRes] = await Promise.all([
        fetch(weatherUrl),
        fetch(aqiUrl).catch(() => null)
    ]);

    if (!weatherRes.ok) {
        throw new Error(t('weatherFetchError'));
    }
    const weatherData = await weatherRes.json();
    let aqiData = null;
    if (aqiRes && aqiRes.ok) {
        try {
            aqiData = await aqiRes.json();
        } catch {
            aqiData = null;
        }
    }
    weatherData._aqi = aqiData && aqiData.current ? aqiData.current.european_aqi : null;
    lastWeatherPayload = weatherData;

    currentCityTimeZone = weatherData.timezone;
    const currentHourIndex = findCurrentHourIndex(weatherData.hourly, weatherData.current.time);

    updateUI(title, subtitle, weatherData.current, weatherData.daily, weatherData.hourly, currentHourIndex);
    updateHourlyForecast(weatherData.hourly, currentHourIndex);
    updateForecast(weatherData.daily);
    updateFavoriteBtnState();
    startLiveClock();
}

function findCurrentHourIndex(hourly, currentTimeStr) {
    if (!hourly || !hourly.time || hourly.time.length === 0) return 0;
    if (!currentTimeStr) return 0;
    const currentHourPrefix = currentTimeStr.slice(0, 13);
    const idx = hourly.time.findIndex(tStr => tStr.startsWith(currentHourPrefix));
    return idx >= 0 ? idx : 0;
}

function getWindDirectionLabel(deg) {
    if (deg === undefined || deg === null) return '';
    const dirsTr = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
    const dirsEn = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const idx = Math.round(((deg % 360) / 45)) % 8;
    return currentLang === 'en' ? dirsEn[idx] : dirsTr[idx];
}

function getAqiInfo(aqi) {
    if (aqi === null || aqi === undefined) return { label: '-', cls: '' };
    if (aqi <= 20) return { label: `${aqi} (${t('aqiGood')})`, cls: 'excellent' };
    if (aqi <= 40) return { label: `${aqi} (${t('aqiFair')})`, cls: 'excellent' };
    if (aqi <= 60) return { label: `${aqi} (${t('aqiModerate')})`, cls: 'average' };
    if (aqi <= 80) return { label: `${aqi} (${t('aqiPoor')})`, cls: 'bad' };
    return { label: `${aqi} (${t('aqiVeryPoor')})`, cls: 'bad' };
}

function getUvInfo(uv) {
    const val = Number(uv);
    if (Number.isNaN(val)) return { level: '-', tip: '', color: '#94a3b8', pct: 0 };
    const pct = Math.min(100, Math.max(8, Math.round((val / 11) * 100)));
    if (val <= 2) return { level: t('uvLow'), tip: t('uvLowTip'), color: '#4ade80', pct };
    if (val <= 5) return { level: t('uvModerate'), tip: t('uvModTip'), color: '#facc15', pct };
    if (val <= 7) return { level: t('uvHigh'), tip: t('uvHighTip'), color: '#fb923c', pct };
    if (val <= 10) return { level: t('uvVeryHigh'), tip: t('uvVeryHighTip'), color: '#f87171', pct };
    return { level: t('uvExtreme'), tip: t('uvExtremeTip'), color: '#c084fc', pct: 100 };
}

function getPressureInfo(p) {
    if (p < 1005) return { level: t('pressureLow'), tip: t('pressureLowTip'), color: '#fb923c' };
    if (p <= 1020) return { level: t('pressureNormal'), tip: t('pressureNormalTip'), color: '#4ade80' };
    return { level: t('pressureHigh'), tip: t('pressureHighTip'), color: '#38bdf8' };
}

function getDewPointInfo(dp) {
    if (dp === undefined || dp === null) return { level: '-', tip: '', color: '#94a3b8' };
    if (dp < 10) return { level: t('dewDry'), tip: t('dewDryTip'), color: '#38bdf8' };
    if (dp <= 15) return { level: t('dewComfort'), tip: t('dewComfortTip'), color: '#4ade80' };
    if (dp <= 20) return { level: t('dewHumid'), tip: t('dewHumidTip'), color: '#facc15' };
    return { level: t('dewMuggy'), tip: t('dewMuggyTip'), color: '#f87171' };
}

function getVisibilityInfo(visMeters) {
    if (visMeters === undefined || visMeters === null) return { level: '-', tip: '', color: '#94a3b8' };
    const km = visMeters / 1000;
    if (km >= 10) return { level: t('visClear'), tip: t('visClearTip'), color: '#4ade80' };
    if (km >= 4) return { level: t('visMod'), tip: t('visModTip'), color: '#facc15' };
    return { level: t('visLow'), tip: t('visLowTip'), color: '#f87171' };
}

function getCloudInfo(pct) {
    if (pct === undefined || pct === null) return { level: '-', tip: '', color: '#94a3b8', pct: 0 };
    if (pct <= 25) return { level: t('cloudClear'), tip: t('cloudClearTip'), color: '#38bdf8', pct };
    if (pct <= 70) return { level: t('cloudPartly'), tip: t('cloudPartlyTip'), color: '#93c5fd', pct };
    return { level: t('cloudOvercast'), tip: t('cloudOvercastTip'), color: '#cbd5e1', pct };
}

function getWindExplain(speed, gusts) {
    let level = t('windCalm');
    if (speed >= 35) level = t('windStrong');
    else if (speed >= 20) level = t('windModerate');
    else if (speed >= 8) level = t('windBreeze');

    let gustTip = t('gustMildTip');
    let gustColor = '#4ade80';
    if (gusts >= 45) {
        gustTip = t('gustStrongTip');
        gustColor = '#f87171';
    } else if (gusts >= 25) {
        gustTip = t('gustModTip');
        gustColor = '#facc15';
    }
    return { level, gustTip, gustColor };
}

function getDaylightDuration(sunriseStr, sunsetStr) {
    if (!sunriseStr || !sunsetStr || !sunriseStr.includes(':') || !sunsetStr.includes(':')) return '-';
    const [sh, sm] = sunriseStr.split(':').map(Number);
    const [eh, em] = sunsetStr.split(':').map(Number);
    const mins = (eh * 60 + em) - (sh * 60 + sm);
    if (mins <= 0) return '-';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return currentLang === 'en' ? `${h}h ${m}m` : `${h}s ${m}dk`;
}

function updateUI(title, subtitle, current, daily, hourly, currentHourIndex) {
    const timeZoneOpt = currentCityTimeZone ? { timeZone: currentCityTimeZone } : {};
    const date = new Date().toLocaleDateString(t('locale'), {
        ...timeZoneOpt,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const codeDict = weatherCodesI18n[currentLang] || weatherCodesI18n.tr;
    const weatherCondition = codeDict[current.weather_code] || t('unknown');

    let sunriseStr = t('unknown');
    let sunsetStr = t('unknown');
    if (daily && daily.sunrise && daily.sunset) {
        sunriseStr = daily.sunrise[0].slice(11, 16);
        sunsetStr = daily.sunset[0].slice(11, 16);
    }

    updateBackground(current.weather_code, current.wind_speed_10m, current.is_day);

    const pressure = current.surface_pressure || 1010;
    let fishingText = t('fishingAverageTip');
    let fishingQuality = t('fishingAverage');
    let fishingClass = 'average';
    if (pressure >= 1015) {
        fishingText = t('fishingExcellentTip');
        fishingQuality = t('fishingExcellent');
        fishingClass = 'excellent';
    } else if (pressure < 1005) {
        fishingText = t('fishingBadTip');
        fishingQuality = t('fishingBad');
        fishingClass = 'bad';
    }

    const precipProb = (hourly && hourly.precipitation_probability && hourly.precipitation_probability[currentHourIndex] !== undefined)
        ? hourly.precipitation_probability[currentHourIndex]
        : 0;
    const uvMax = (daily && daily.uv_index_max && daily.uv_index_max[0] !== undefined)
        ? Math.round(daily.uv_index_max[0])
        : '-';
    const feelsLike = Math.round(current.apparent_temperature);
    const windDir = getWindDirectionLabel(current.wind_direction_10m);
    const windText = `${Math.round(current.wind_speed_10m)} ${t('windUnit')}${windDir ? ' ' + windDir : ''}`;
    const gustsText = current.wind_gusts_10m !== undefined ? `${Math.round(current.wind_gusts_10m)} ${t('windUnit')}` : '-';
    const dewPointText = current.dew_point_2m !== undefined ? `${Math.round(current.dew_point_2m)}°` : '-';
    const visibilityText = current.visibility !== undefined ? `${(current.visibility / 1000).toFixed(1)} km` : '-';
    const cloudCoverText = current.cloud_cover !== undefined ? `%${Math.round(current.cloud_cover)}` : '-';
    const aqiInfo = getAqiInfo(lastWeatherPayload ? lastWeatherPayload._aqi : null);
    const uvInfo = getUvInfo(uvMax);
    const pressureInfo = getPressureInfo(pressure);
    const dewInfo = getDewPointInfo(current.dew_point_2m);
    const visInfo = getVisibilityInfo(current.visibility);
    const cloudInfo = getCloudInfo(current.cloud_cover);
    const windExplain = getWindExplain(current.wind_speed_10m, current.wind_gusts_10m || 0);
    const daylightStr = getDaylightDuration(sunriseStr, sunsetStr);
    const highLowText = (daily && daily.temperature_2m_max && daily.temperature_2m_min)
        ? `${Math.round(daily.temperature_2m_max[0])}° / ${Math.round(daily.temperature_2m_min[0])}°`
        : '-';

    weatherContent.innerHTML = `
        <div class="fade-in">
            <h2 class="city-name">${escapeHtml(title)}</h2>
            ${subtitle ? `<p class="location-subtitle">${escapeHtml(subtitle)}</p>` : ''}
            <p class="date">${date}</p>
            <p class="local-time" id="localTime">${t('loading')}</p>

            <div class="temperature-container">
                <div class="temp">${Math.round(current.temperature_2m)}°</div>
                <div class="condition">${weatherCondition}</div>
                <div class="feels-like-pill">${t('feelsLike')}: <strong>${feelsLike}°</strong> &bull; ${highLowText}</div>
            </div>

            <div class="details-grid">
                <div class="detail-item">
                    <span class="detail-label">${t('humidity')}</span>
                    <span class="detail-value">%${current.relative_humidity_2m}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">${t('wind')}</span>
                    <span class="detail-value">${windText}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">${t('precipProb')}</span>
                    <span class="detail-value">%${precipProb}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">${t('airQuality')}</span>
                    <span class="detail-value fishing-status ${aqiInfo.cls}">${aqiInfo.label}</span>
                </div>
            </div>

            <div class="detail-categories" role="tablist">
                <button type="button" class="category-tab" data-cat="atmosphere">${t('catAtmosphere')}</button>
                <button type="button" class="category-tab" data-cat="sun">${t('catSun')}</button>
                <button type="button" class="category-tab" data-cat="wind">${t('catWindFishing')}</button>
            </div>

            <div class="category-panel hidden" id="cat-atmosphere">
                <div class="details-grid compact-grid">
                    <div class="detail-item">
                        <span class="detail-label">${t('pressure')}</span>
                        <span class="detail-value">${Math.round(pressure)} hPa</span>
                        <span class="detail-badge" style="color: ${pressureInfo.color}">${pressureInfo.level}</span>
                        <span class="detail-tip">${pressureInfo.tip}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">${t('dewPoint')}</span>
                        <span class="detail-value">${dewPointText}</span>
                        <span class="detail-badge" style="color: ${dewInfo.color}">${dewInfo.level}</span>
                        <span class="detail-tip">${dewInfo.tip}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">${t('visibility')}</span>
                        <span class="detail-value">${visibilityText}</span>
                        <span class="detail-badge" style="color: ${visInfo.color}">${visInfo.level}</span>
                        <span class="detail-tip">${visInfo.tip}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">${t('cloudCover')}</span>
                        <span class="detail-value">${cloudCoverText}</span>
                        <div class="mini-meter"><div class="mini-meter-fill" style="width: ${cloudInfo.pct}%; background: ${cloudInfo.color};"></div></div>
                        <span class="detail-tip">${cloudInfo.tip}</span>
                    </div>
                </div>
            </div>

            <div class="category-panel hidden" id="cat-sun">
                <div class="details-grid compact-grid">
                    <div class="detail-item" style="grid-column: span 2;">
                        <span class="detail-label">${t('uvIndex')}</span>
                        <span class="detail-value">${uvMax} &bull; <span style="color: ${uvInfo.color}">${uvInfo.level}</span></span>
                        <div class="mini-meter uv-meter"><div class="mini-meter-fill" style="width: ${uvInfo.pct}%; background: ${uvInfo.color};"></div></div>
                        <span class="detail-tip">${uvInfo.tip}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">${t('sunrise')}</span>
                        <span class="detail-value">${sunriseStr}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">${t('sunset')}</span>
                        <span class="detail-value">${sunsetStr}</span>
                    </div>
                    <div class="detail-item" style="grid-column: span 2;">
                        <span class="detail-label">${t('daylight')}</span>
                        <span class="detail-value">${daylightStr}</span>
                    </div>
                </div>
            </div>

            <div class="category-panel hidden" id="cat-wind">
                <div class="details-grid compact-grid">
                    <div class="detail-item">
                        <span class="detail-label">${t('wind')}</span>
                        <span class="detail-value">${windText}</span>
                        <span class="detail-tip">${windExplain.level}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">${t('windGusts')}</span>
                        <span class="detail-value">${gustsText}</span>
                        <span class="detail-tip" style="color: ${windExplain.gustColor}">${windExplain.gustTip}</span>
                    </div>
                    <div class="detail-item" style="grid-column: span 2;">
                        <span class="detail-label">${t('fishing')}</span>
                        <span class="detail-value fishing-status ${fishingClass}">${fishingQuality}</span>
                        <span class="detail-tip">${fishingText}</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    weatherContent.querySelectorAll('.category-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
            const cat = tab.dataset.cat;
            const targetPanel = document.getElementById(`cat-${cat}`);
            const isAlreadyOpen = tab.classList.contains('active');

            weatherContent.querySelectorAll('.category-tab').forEach(b => b.classList.remove('active'));
            weatherContent.querySelectorAll('.category-panel').forEach(p => p.classList.add('hidden'));

            if (!isAlreadyOpen && targetPanel) {
                tab.classList.add('active');
                targetPanel.classList.remove('hidden');
            }
        });
    });

    hourlySection.classList.remove('hidden');
    forecastSection.classList.remove('hidden');
}

function updateHourlyForecast(hourly, startIndex) {
    hourlyContainer.innerHTML = '';
    if (!hourly || !hourly.time) return;

    const endIndex = Math.min(startIndex + 24, hourly.time.length);
    for (let i = startIndex; i < endIndex; i++) {
        const isNow = i === startIndex;
        const timeLabel = isNow ? t('now') : hourly.time[i].slice(11, 16);
        const temp = Math.round(hourly.temperature_2m[i]);
        const feels = Math.round(hourly.apparent_temperature[i]);
        const precipProb = hourly.precipitation_probability ? (hourly.precipitation_probability[i] ?? 0) : 0;
        const code = hourly.weather_code[i];
        const isDay = hourly.is_day ? hourly.is_day[i] : 1;
        const icon = getWeatherIcon(code, isDay);

        const card = document.createElement('div');
        card.className = `hourly-card${isNow ? ' now' : ''}`;
        card.innerHTML = `
            <div class="hourly-time">${timeLabel}</div>
            <div class="hourly-icon">${icon}</div>
            <div class="hourly-temp">${temp}°</div>
            <div class="hourly-feels">${t('feelsShort')} ${feels}°</div>
            <div class="hourly-precip">${t('precipShort')} %${precipProb}</div>
        `;
        hourlyContainer.appendChild(card);
    }
}

function updateForecast(daily) {
    forecastContainer.innerHTML = '';
    if (!daily || !daily.time) return;

    for (let i = 0; i < daily.time.length; i++) {
        const [y, m, d] = daily.time[i].split('-').map(Number);
        const dateObj = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
        const dateStr = i === 0
            ? t('today')
            : dateObj.toLocaleDateString(t('locale'), { weekday: 'short', timeZone: 'UTC' });

        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);
        const precipMax = daily.precipitation_probability_max ? (daily.precipitation_probability_max[i] ?? 0) : 0;
        const code = daily.weather_code[i];
        const icon = getWeatherIcon(code, 1);

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-day">${dateStr}</div>
            <div class="forecast-icon">${icon}</div>
            <div class="forecast-temp">${maxTemp}° <span>${minTemp}°</span></div>
            <div class="forecast-precip">${t('precipShort')} %${precipMax}</div>
        `;
        forecastContainer.appendChild(card);
    }
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Favori konum yönetimi
function getFavoritesList() {
    try {
        return JSON.parse(localStorage.getItem('weatherFavorites')) || [];
    } catch {
        return [];
    }
}

function getLocationKey(loc) {
    if (!loc) return '';
    return `${loc.title}|${loc.lat.toFixed(3)},${loc.lon.toFixed(3)}`;
}

function toggleFavorite() {
    if (!currentLocation) return;

    const favorites = getFavoritesList();
    const key = getLocationKey(currentLocation);
    const index = favorites.findIndex(fav =>
        typeof fav === 'string'
            ? fav.toLowerCase() === currentLocation.title.toLowerCase()
            : fav.key === key
    );

    if (index === -1) {
        favorites.push({
            key,
            title: currentLocation.title,
            subtitle: currentLocation.subtitle,
            lat: currentLocation.lat,
            lon: currentLocation.lon
        });
        showToast(t('favAdded'));
    } else {
        favorites.splice(index, 1);
        showToast(t('favRemoved'));
    }

    localStorage.setItem('weatherFavorites', JSON.stringify(favorites));
    loadFavorites();
    updateFavoriteBtnState();
}

function loadFavorites() {
    const favorites = getFavoritesList();
    favoritesBar.innerHTML = '';

    if (favorites.length > 0) {
        favoritesBar.classList.remove('hidden');
        favorites.forEach(fav => {
            const chip = document.createElement('div');
            chip.className = 'favorite-chip';
            if (typeof fav === 'string') {
                chip.textContent = fav;
                chip.onclick = () => handleSearch(fav);
            } else {
                chip.textContent = fav.title;
                chip.title = fav.subtitle || fav.title;
                chip.onclick = () => selectLocation(fav);
            }
            favoritesBar.appendChild(chip);
        });
    } else {
        favoritesBar.classList.add('hidden');
    }
}

function updateFavoriteBtnState() {
    if (!currentLocation) return;
    const favorites = getFavoritesList();
    const key = getLocationKey(currentLocation);
    const isFav = favorites.some(fav =>
        typeof fav === 'string'
            ? fav.toLowerCase() === currentLocation.title.toLowerCase()
            : fav.key === key
    );
    favoriteBtn.querySelector('svg').setAttribute('fill', isFav ? 'currentColor' : 'none');
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = msg;
    toast.classList.remove('hidden');
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, 3000);
}

function startLiveClock() {
    if (clockInterval) clearInterval(clockInterval);
    updateClockDisplay();
    clockInterval = setInterval(updateClockDisplay, 1000);
}

function updateClockDisplay() {
    const timeEl = document.getElementById('localTime');
    if (!timeEl) return;

    try {
        const timeZoneOpt = currentCityTimeZone ? { timeZone: currentCityTimeZone } : {};
        const timeStr = new Date().toLocaleTimeString(t('locale'), {
            ...timeZoneOpt,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        timeEl.innerText = `${t('localTimePrefix')}: ${timeStr}`;
    } catch (e) {
        console.error('Timezone error:', e);
        timeEl.innerText = `${t('localTimePrefix')}: ${new Date().toLocaleTimeString(t('locale'))}`;
    }
}

// Canvas animasyonları
let animationId;
let particlesArray = [];
let weatherType = 'clear';
let isWindy = false;
let isDayTime = 1;

function setWelcomeBackground() {
    const bgContainer = document.getElementById('bgContainer');
    bgContainer.className = 'background-container weather-bg welcome';
    weatherType = 'welcome';
    isWindy = false;
    isDayTime = 0;
    initCanvas();
}

function updateBackground(code, windSpeed, isDay) {
    const bgContainer = document.getElementById('bgContainer');
    bgContainer.className = 'background-container';

    isDayTime = (isDay === undefined) ? 1 : isDay;

    let type = 'clear';
    if (code >= 0 && code <= 1) type = 'clear';
    else if (code >= 2 && code <= 3) type = 'cloudy';
    else if ([45, 48].includes(code)) type = 'cloudy';
    else if ([51, 53, 56, 61, 63, 66, 80].includes(code)) type = 'rain';
    else if ([55, 57, 65, 67, 81, 82, 95, 96, 99].includes(code)) type = 'heavy_rain';
    else if ([71, 73, 75, 77, 85, 86].includes(code)) type = 'snow';

    bgContainer.classList.add('weather-bg', type);
    if (isDayTime === 0) {
        bgContainer.classList.add('night');
    }

    weatherType = type;
    isWindy = windSpeed > 20;

    initCanvas();
}

function initCanvas() {
    const canvas = document.getElementById('weatherCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    particlesArray = [];

    let weatherParticleCount = 0;
    if (weatherType === 'cloudy') weatherParticleCount = 20;
    else if (weatherType === 'rain') weatherParticleCount = 200;
    else if (weatherType === 'heavy_rain') weatherParticleCount = 350;
    else if (weatherType === 'snow') weatherParticleCount = 300;
    else if (weatherType === 'clear') weatherParticleCount = 1;

    for (let i = 0; i < weatherParticleCount; i++) {
        particlesArray.push(new Particle(canvas, weatherType, true));
    }

    if (weatherType === 'welcome' || (isDayTime === 0 && weatherType === 'clear')) {
        for (let i = 0; i < 80; i++) {
            particlesArray.push(new Particle(canvas, 'star', true));
        }
    }

    if (isWindy) {
        for (let i = 0; i < 40; i++) {
            particlesArray.push(new Particle(canvas, 'wind', true));
        }
    }

    if (animationId) cancelAnimationFrame(animationId);
    animate(canvas, ctx);
}

class Particle {
    constructor(canvas, type, initial = false) {
        this.canvas = canvas;
        this.type = type;
        this.reset(initial);
    }

    reset(initial = false) {
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height;
        this.z = Math.random() * 0.8 + 0.2;

        if (this.type === 'rain' || this.type === 'heavy_rain') {
            const isHeavy = this.type === 'heavy_rain';
            const speedMult = isHeavy ? 2.5 : 1;
            const lengthMult = isHeavy ? 2.5 : 1.5;

            this.y = initial ? Math.random() * this.canvas.height : Math.random() * -this.canvas.height;
            this.speedY = (Math.random() * 10 + 10) * this.z * speedMult;
            this.speedX = (isHeavy ? 5 : 3) * this.z;
            this.length = (Math.random() * 20 + 12) * this.z * lengthMult;
            this.thickness = (Math.random() * 2 + 1.2) * this.z * (isHeavy ? 1.6 : 1);
            this.opacity = Math.random() * 0.45 + (isHeavy ? 0.4 : 0.3);
        } else if (this.type === 'snow') {
            this.y = initial ? Math.random() * this.canvas.height : Math.random() * -this.canvas.height;
            this.speedY = (Math.random() * 3 + 1) * this.z;
            this.speedX = (Math.random() * 2 - 1) * this.z;
            this.size = (Math.random() * 3.2 + 1.5) * this.z * 1.6;
            this.angle = Math.random() * Math.PI * 2;
            this.spin = (Math.random() * 0.05 - 0.02);
            this.opacity = this.z * 0.75 + 0.25;
        } else if (this.type === 'wind') {
            this.x = initial ? Math.random() * this.canvas.width : Math.random() * -this.canvas.width;
            this.speedX = (Math.random() * 20 + 15) * this.z;
            this.speedY = 0;
            this.length = (Math.random() * 200 + 50) * this.z;
            this.opacity = this.z * 0.35;
        } else if (this.type === 'cloudy') {
            this.size = (Math.random() * 200 + 110) * this.z;
            this.speedX = (Math.random() * 0.5 + 0.1) * this.z;
            this.speedY = 0;
            this.opacity = this.z * 0.25;
            this.y = Math.random() * (this.canvas.height * 0.65);
        } else if (this.type === 'clear') {
            this.baseX = this.canvas.width < 600 ? this.canvas.width * 0.68 : this.canvas.width - 220;
            this.baseY = this.canvas.width < 600 ? 90 : 120;
            this.x = this.baseX;
            this.y = this.baseY;
            this.size = isDayTime ? (this.canvas.width < 600 ? 58 : 80) : (this.canvas.width < 600 ? 46 : 60);
            this.angle = 0;
        } else if (this.type === 'star') {
            this.x = Math.random() * this.canvas.width;
            this.y = Math.random() * this.canvas.height;
            this.size = Math.random() * 1.5;
            this.opacity = Math.random();
            this.speedX = (Math.random() * 0.02) - 0.01;
        }
    }

    update() {
        if (this.type === 'rain' || this.type === 'heavy_rain') {
            this.y += this.speedY;
            this.x += this.speedX;
            if (this.y > this.canvas.height) {
                this.x = Math.random() * this.canvas.width - (this.speedX * 50);
                this.y = -50;
            }
        } else if (this.type === 'snow') {
            this.y += this.speedY;
            this.angle += this.spin;
            this.x += Math.sin(this.angle) * this.z * 2;
            if (this.y > this.canvas.height) {
                this.x = Math.random() * this.canvas.width;
                this.y = -50;
            }
        } else if (this.type === 'wind') {
            this.x += this.speedX;
            if (this.x > this.canvas.width + this.length) {
                this.x = -this.length * 2;
            }
        } else if (this.type === 'cloudy') {
            this.x += this.speedX;
            if (this.x > this.canvas.width + this.size) {
                this.x = -this.size;
            }
        } else if (this.type === 'clear') {
            this.angle += 0.002;
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
            const targetX = this.baseX + scrollProgress * (this.canvas.width < 600 ? 75 : 140);
            const targetY = this.baseY + scrollProgress * (this.canvas.height * 0.52);
            this.x += (targetX - this.x) * 0.12;
            this.y += (targetY - this.y) * 0.12;
        } else if (this.type === 'star') {
            this.opacity += this.speedX;
            if (this.opacity > 1 || this.opacity < 0.1) {
                this.speedX = -this.speedX;
            }
        }
    }

    draw(ctx) {
        if (this.type === 'rain' || this.type === 'heavy_rain') {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.speedX, this.y + this.length);
            ctx.strokeStyle = `rgba(180, 220, 255, ${this.opacity})`;
            ctx.lineWidth = this.thickness;
            ctx.lineCap = 'round';
            ctx.shadowBlur = 4 * this.z;
            ctx.shadowColor = 'rgba(180, 220, 255, 0.8)';
            ctx.stroke();
            ctx.shadowBlur = 0;
        } else if (this.type === 'snow') {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;
            ctx.shadowBlur = 5;
            ctx.shadowColor = 'white';
            ctx.fill();
            ctx.shadowBlur = 0;
        } else if (this.type === 'wind') {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.length, this.y);
            ctx.strokeStyle = `rgba(255,255,255,${this.opacity})`;
            ctx.lineWidth = this.z * 2;
            ctx.stroke();
        } else if (this.type === 'cloudy') {
            const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
            gradient.addColorStop(0, `rgba(255,255,255,${this.opacity})`);
            gradient.addColorStop(1, `rgba(255,255,255,0)`);

            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
        } else if (this.type === 'clear') {
            if (isDayTime) {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.angle);
                ctx.fillStyle = 'rgba(255, 230, 100, 0.15)';
                for (let i = 0; i < 8; i++) {
                    ctx.rotate(Math.PI / 4);
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(30, -500);
                    ctx.lineTo(-30, -500);
                    ctx.fill();
                }
                ctx.restore();

                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = '#ffbb00';
                ctx.shadowBlur = 80;
                ctx.shadowColor = '#ffbb00';
                ctx.fill();
                ctx.shadowBlur = 0;
            } else {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.beginPath();
                ctx.arc(0, 0, this.size, 0, Math.PI * 2);
                ctx.fillStyle = '#f6f1d5';
                ctx.shadowBlur = 30;
                ctx.shadowColor = '#f6f1d5';
                ctx.fill();

                ctx.beginPath();
                ctx.arc(-this.size * 0.3, -this.size * 0.3, this.size * 1.1, 0, Math.PI * 2);
                ctx.fillStyle = '#050a24';
                ctx.shadowBlur = 0;
                ctx.fill();
                ctx.restore();
            }
        } else if (this.type === 'star') {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.fill();
        }
    }
}

let flashOpacity = 0;
let lastFlashTime = Date.now();

function animate(canvas, ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw(ctx);
    }

    if (weatherType === 'heavy_rain') {
        const now = Date.now();
        if (now - lastFlashTime > Math.random() * 5000 + 3000) {
            flashOpacity = 0.8;
            lastFlashTime = now + (Math.random() * 2000);
        }

        if (flashOpacity > 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${flashOpacity})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            flashOpacity -= 0.05;

            if (flashOpacity < 0.3 && flashOpacity > 0.25 && Math.random() > 0.4) {
                flashOpacity += 0.4;
            }
        }
    }

    animationId = requestAnimationFrame(() => animate(canvas, ctx));
}

window.addEventListener('resize', () => {
    initCanvas();
});

setWelcomeBackground();

// Kısayol (App Shortcut) parametrelerini işle
(function handleShortcutActions() {
    if (urlParams.get('preview')) return;
    const action = urlParams.get('action');
    const cityParam = urlParams.get('city');
    if (action === 'locate') {
        handleLocationSearch();
    } else if (action === 'search') {
        cityInput.focus();
    } else if (action === 'favorite') {
        const favs = getFavoritesList();
        if (favs.length > 0) {
            const first = favs[0];
            if (typeof first === 'string') handleSearch(first);
            else selectLocation(first);
        } else {
            cityInput.focus();
        }
    } else if (cityParam) {
        cityInput.value = cityParam;
        handleSearch(cityParam);
    }
})();

function showError(message) {
    weatherContent.innerHTML = `
        <div class="fade-in" style="color: #fca5a5; margin-top: 16px; line-height: 1.5; font-weight: 700;">
            <p>${escapeHtml(message)}</p>
        </div>
    `;
    hourlySection.classList.add('hidden');
    forecastSection.classList.add('hidden');
}

function showLoading(isLoading) {
    if (isLoading) {
        weatherContent.classList.add('hidden');
        hourlySection.classList.add('hidden');
        forecastSection.classList.add('hidden');
        loadingSpinner.classList.remove('hidden');
    } else {
        weatherContent.classList.remove('hidden');
        loadingSpinner.classList.add('hidden');
    }
}

// Önizleme / ekran görüntüsü modu (?preview=clear_day|clear_night|cloudy|rain|heavy_rain|snow&lang=en)
(function initPreviewMode() {
    const preview = urlParams.get('preview');
    if (!preview) return;

    const presets = {
        clear_day: { code: 0, isDay: 1, temp: 22, feels: 21, humidity: 48, wind: 11, pressure: 1020, precip: 0, uv: 6 },
        clear_night: { code: 0, isDay: 0, temp: 13, feels: 12, humidity: 64, wind: 9, pressure: 1018, precip: 0, uv: 0 },
        cloudy: { code: 3, isDay: 1, temp: 15, feels: 14, humidity: 72, wind: 16, pressure: 1012, precip: 15, uv: 2 },
        rain: { code: 63, isDay: 1, temp: 11, feels: 9, humidity: 86, wind: 22, pressure: 1004, precip: 80, uv: 1 },
        heavy_rain: { code: 95, isDay: 1, temp: 10, feels: 7, humidity: 93, wind: 34, pressure: 996, precip: 95, uv: 1 },
        snow: { code: 73, isDay: 1, temp: -1, feels: -5, humidity: 88, wind: 14, pressure: 1009, precip: 85, uv: 1 }
    };

    const p = presets[preview];
    if (!p) return;

    currentLocation = { title: 'London', subtitle: 'Greater London, England, United Kingdom', lat: 51.5074, lon: -0.1278 };
    currentCityTimeZone = 'Europe/London';
    cityInput.value = 'London';

    const hours = [];
    const hTemps = [];
    const hFeels = [];
    const hPrecip = [];
    const hCodes = [];
    const hWind = [];
    const hDay = [];
    for (let i = 0; i < 24; i++) {
        const hh = String((12 + i) % 24).padStart(2, '0');
        hours.push(`2026-12-08T${hh}:00`);
        hTemps.push(p.temp + Math.round(Math.sin(i / 4) * 2));
        hFeels.push(p.feels + Math.round(Math.sin(i / 4) * 2));
        hPrecip.push(p.precip);
        hCodes.push(p.code);
        hWind.push(p.wind);
        hDay.push(p.isDay);
    }

    const dailyTimes = ['2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14'];
    const payload = {
        _aqi: 28,
        timezone: 'Europe/London',
        current: {
            time: '2026-12-08T12:00',
            temperature_2m: p.temp,
            apparent_temperature: p.feels,
            relative_humidity_2m: p.humidity,
            dew_point_2m: p.temp - 3,
            cloud_cover: preview === 'clear_day' || preview === 'clear_night' ? 8 : 88,
            visibility: preview === 'rain' || preview === 'heavy_rain' ? 7500 : 18000,
            weather_code: p.code,
            wind_speed_10m: p.wind,
            wind_gusts_10m: p.wind + 9,
            wind_direction_10m: 225,
            surface_pressure: p.pressure,
            is_day: p.isDay
        },
        hourly: {
            time: hours,
            temperature_2m: hTemps,
            apparent_temperature: hFeels,
            precipitation_probability: hPrecip,
            weather_code: hCodes,
            wind_speed_10m: hWind,
            is_day: hDay
        },
        daily: {
            time: dailyTimes,
            weather_code: [p.code, 2, 61, 3, 1, 0, 63],
            temperature_2m_max: [p.temp + 2, p.temp + 1, p.temp, p.temp + 2, p.temp + 3, p.temp + 4, p.temp + 1],
            temperature_2m_min: [p.temp - 3, p.temp - 4, p.temp - 2, p.temp - 3, p.temp - 2, p.temp - 1, p.temp - 3],
            precipitation_probability_max: [p.precip, 25, 70, 30, 10, 5, 65],
            sunrise: ['2026-12-08T07:53'],
            sunset: ['2026-12-08T15:52'],
            uv_index_max: [p.uv]
        }
    };

    lastWeatherPayload = payload;
    updateUI(currentLocation.title, currentLocation.subtitle, payload.current, payload.daily, payload.hourly, 0);
    updateHourlyForecast(payload.hourly, 0);
    updateForecast(payload.daily);
    startLiveClock();
})();
