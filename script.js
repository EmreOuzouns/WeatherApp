const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const favoriteBtn = document.getElementById('favoriteBtn');
const favoritesBar = document.getElementById('favoritesBar');
const searchSuggestions = document.getElementById('searchSuggestions');
const weatherContent = document.getElementById('weatherContent');
const hourlySection = document.getElementById('hourlySection');
const hourlyContainer = document.getElementById('hourlyContainer');
const forecastSection = document.getElementById('forecastSection');
const forecastContainer = document.getElementById('forecastContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const installAppBtn = document.getElementById('installAppBtn');

// WMO hava durumu kodlarını Türkçe karşılıklarıyla eşleştiriyorum
const weatherCodes = {
    0: 'Açık', 1: 'Çoğunlukla Açık', 2: 'Parçalı Bulutlu', 3: 'Kapalı',
    45: 'Sisli', 48: 'Kırağı', 51: 'Hafif Çiseleme', 53: 'Çiseleme', 55: 'Yoğun Çiseleme',
    56: 'Hafif Dondurucu Çiseleme', 57: 'Dondurucu Çiseleme',
    61: 'Hafif Yağmur', 63: 'Yağmur', 65: 'Şiddetli Yağmur',
    66: 'Hafif Dondurucu Yağmur', 67: 'Dondurucu Yağmur',
    71: 'Hafif Kar', 73: 'Kar Yağışlı', 75: 'Yoğun Kar', 77: 'Kar Taneleri',
    80: 'Hafif Sağanak Yağış', 81: 'Sağanak Yağış', 82: 'Şiddetli Sağanak Yağış',
    85: 'Hafif Kar Sağanağı', 86: 'Kar Sağanağı',
    95: 'Fırtına', 96: 'Hafif Dolu Fırtınası', 99: 'Şiddetli Dolu Fırtınası'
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
        if (code === 0) return '🌙';
        if (code === 1) return '🌙';
        if (code === 2) return '☁️';
    }
    return weatherIcons[code] || '❓';
}

const VALID_ADDRESS_TYPES = new Set([
    'city', 'town', 'village', 'hamlet', 'suburb', 'quarter', 'neighbourhood',
    'municipality', 'county', 'district', 'state', 'province', 'region',
    'country', 'island', 'administrative', 'borough', 'locality'
]);

let currentLocation = null; // { title, subtitle, lat, lon }
let currentCityTimeZone = '';
let clockInterval;
let deferredPrompt;
let suggestionDebounceTimer;
let activeSearchAbortController = null;

// Başlangıçta favori konumları yüklüyorum
loadFavorites();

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
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);
    deferredPrompt = null;
    installAppBtn.classList.add('hidden');
});

window.addEventListener('appinstalled', () => {
    installAppBtn.classList.add('hidden');
    showToast('Uygulama yüklendi');
});

function isValidSearchText(text) {
    if (!text || text.length < 2) return false;
    // En az 2 harf içermeli (sadece sayı veya noktalama kabul edilmez)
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
        || 'Bilinmeyen Konum';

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

    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=jsonv2&addressdetails=1&accept-language=tr&limit=8`;
    const res = await fetch(url, {
        signal: activeSearchAbortController.signal,
        headers: {
            'Accept': 'application/json'
        }
    });

    if (!res.ok) {
        throw new Error('Konum servisine şu an ulaşılamıyor. Lütfen tekrar deneyin.');
    }

    const raw = await res.json();
    const valid = raw.filter(isValidPlaceResult).map(formatNominatimPlace);

    // Aynı başlık+altbaşlık tekrarlarını temizle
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
        empty.textContent = 'Geçerli bir il, ilçe veya mahalle bulunamadı.';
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
        sub.textContent = loc.subtitle || 'Konum';

        item.appendChild(main);
        item.appendChild(sub);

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
        showError('Lütfen en az 2 harfli geçerli bir il, ilçe veya mahalle adı girin.');
        return;
    }

    showLoading(true);
    try {
        const results = await searchLocations(query);

        if (results.length === 0) {
            throw new Error('Konum bulunamadı. Lütfen geçerli bir il, ilçe veya mahalle adı girin.');
        }

        const top = results[0];
        const queryWords = query.toLowerCase().split(/\s+/).filter(Boolean);
        const isMajorOrMultiWord =
            queryWords.length >= 2 ||
            ['city', 'town', 'province', 'state', 'country', 'suburb', 'quarter', 'neighbourhood', 'district', 'county', 'municipality'].includes(top.addresstype) ||
            top.importance >= 0.3;

        // Eğer tek kelimelik çok düşük öneme sahip (ör. küçük bir köy/mezra) bir eşleşme ise
        // kullanıcıyı yanıltmamak için doğrudan yüklemek yerine seçim listesi sunuyoruz.
        if (!isMajorOrMultiWord) {
            showLoading(false);
            renderSuggestions(results, 'Tam eşleşme bulunamadı. Aradığınız konum bunlardan biri mi?');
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
        showError('Tarayıcınız konum özelliğini desteklemiyor.');
        return;
    }

    showLoading(true);
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            try {
                let title = 'Konumunuz';
                let subtitle = '';

                try {
                    const revUrl = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=jsonv2&addressdetails=1&accept-language=tr`;
                    const revRes = await fetch(revUrl, { headers: { 'Accept': 'application/json' } });
                    if (revRes.ok) {
                        const revData = await revRes.json();
                        const addr = revData.address || {};
                        title = addr.neighbourhood || addr.suburb || addr.quarter || addr.village || addr.town || addr.city_district || addr.city || 'Konumunuz';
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
                    console.warn('Reverse geocoding failed, using coordinates:', revErr);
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
            showError('Konum alınamadı: ' + error.message);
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
        + `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,surface_pressure,precipitation,is_day`
        + `&hourly=temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,is_day`
        + `&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_probability_max,sunrise,sunset,uv_index_max`
        + `&models=best_match&timezone=auto&forecast_days=7`;

    const weatherRes = await fetch(weatherUrl);
    if (!weatherRes.ok) {
        throw new Error('Hava durumu verisi alınamadı.');
    }
    const weatherData = await weatherRes.json();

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

    // Open-Meteo current.time formatı "2026-12-07T23:45", hourly.time formatı "2026-12-07T23:00"
    const currentHourPrefix = currentTimeStr.slice(0, 13); // "YYYY-MM-DDTHH"
    const idx = hourly.time.findIndex(t => t.startsWith(currentHourPrefix));
    return idx >= 0 ? idx : 0;
}

function updateUI(title, subtitle, current, daily, hourly, currentHourIndex) {
    const timeZoneOpt = currentCityTimeZone ? { timeZone: currentCityTimeZone } : {};
    const date = new Date().toLocaleDateString('tr-TR', {
        ...timeZoneOpt,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const weatherCondition = weatherCodes[current.weather_code] || 'Bilinmiyor';

    let sunriseStr = 'Bilinmiyor';
    let sunsetStr = 'Bilinmiyor';
    if (daily && daily.sunrise && daily.sunset) {
        sunriseStr = daily.sunrise[0].slice(11, 16);
        sunsetStr = daily.sunset[0].slice(11, 16);
    }

    updateBackground(current.weather_code, current.wind_speed_10m, current.is_day);

    const pressure = current.surface_pressure || 1010;
    let fishingText = 'Hava balık tutmak için ortalama';
    let fishingQuality = 'Ortalama';
    if (pressure >= 1015) {
        fishingText = 'Hava balık tutmak için mükemmel';
        fishingQuality = 'Mükemmel';
    } else if (pressure < 1005) {
        fishingText = 'Hava balık tutmak için kötü';
        fishingQuality = 'Kötü';
    }

    const precipProb = (hourly && hourly.precipitation_probability && hourly.precipitation_probability[currentHourIndex] !== undefined)
        ? hourly.precipitation_probability[currentHourIndex]
        : 0;
    const uvMax = (daily && daily.uv_index_max && daily.uv_index_max[0] !== undefined)
        ? Math.round(daily.uv_index_max[0])
        : '-';
    const feelsLike = Math.round(current.apparent_temperature);

    weatherContent.innerHTML = `
        <div class="fade-in">
            <h2 class="city-name">${escapeHtml(title)}</h2>
            ${subtitle ? `<p class="location-subtitle">${escapeHtml(subtitle)}</p>` : ''}
            <p class="date">${date}</p>
            <p class="local-time" id="localTime">Yükleniyor...</p>

            <div class="temperature-container">
                <div class="temp">${Math.round(current.temperature_2m)}°</div>
                <div class="condition">${weatherCondition}</div>
                <div class="feels-like-pill">Hissedilen: <strong>${feelsLike}°</strong></div>
            </div>

            <div class="details-grid">
                <div class="detail-item">
                    <span class="detail-label">Hissedilen</span>
                    <span class="detail-value">${feelsLike}°</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Nem</span>
                    <span class="detail-value">%${current.relative_humidity_2m}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Rüzgar</span>
                    <span class="detail-value">${Math.round(current.wind_speed_10m)} km/s</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Yağış İhtimali</span>
                    <span class="detail-value">%${precipProb}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Basınç</span>
                    <span class="detail-value">${Math.round(pressure)} hPa</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">UV İndeksi</span>
                    <span class="detail-value">${uvMax}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Gün Doğumu 🌅</span>
                    <span class="detail-value">${sunriseStr}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Gün Batımı 🌇</span>
                    <span class="detail-value">${sunsetStr}</span>
                </div>
                <div class="detail-item tooltip-container" title="${fishingText}" style="grid-column: span 2;">
                    <span class="detail-label">Balık Durumu 🎣</span>
                    <span class="detail-value fishing-status ${fishingQuality === 'Mükemmel' ? 'excellent' : (fishingQuality === 'Kötü' ? 'bad' : 'average')}">${fishingQuality}</span>
                </div>
            </div>
        </div>
    `;
    hourlySection.classList.remove('hidden');
    forecastSection.classList.remove('hidden');
}

function updateHourlyForecast(hourly, startIndex) {
    hourlyContainer.innerHTML = '';
    if (!hourly || !hourly.time) return;

    const endIndex = Math.min(startIndex + 24, hourly.time.length);
    for (let i = startIndex; i < endIndex; i++) {
        const isNow = i === startIndex;
        const timeLabel = isNow ? 'Şimdi' : hourly.time[i].slice(11, 16);
        const temp = Math.round(hourly.temperature_2m[i]);
        const feels = Math.round(hourly.apparent_temperature[i]);
        const precipProb = hourly.precipitation_probability ? hourly.precipitation_probability[i] : 0;
        const code = hourly.weather_code[i];
        const isDay = hourly.is_day ? hourly.is_day[i] : 1;
        const icon = getWeatherIcon(code, isDay);

        const card = document.createElement('div');
        card.className = `hourly-card${isNow ? ' now' : ''}`;
        card.innerHTML = `
            <div class="hourly-time">${timeLabel}</div>
            <div class="hourly-icon">${icon}</div>
            <div class="hourly-temp">${temp}°</div>
            <div class="hourly-feels">Hiss. ${feels}°</div>
            <div class="hourly-precip">💧 %${precipProb ?? 0}</div>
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
            ? 'Bugün'
            : dateObj.toLocaleDateString('tr-TR', { weekday: 'short', timeZone: 'UTC' });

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
            <div class="forecast-precip">💧 %${precipMax}</div>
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

// Favori konum yönetimi (eski string kayıtlarla da uyumlu)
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

    let favorites = getFavoritesList();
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
        showToast('Favorilere eklendi');
    } else {
        favorites.splice(index, 1);
        showToast('Favorilerden çıkarıldı');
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
        const timeStr = new Date().toLocaleTimeString('tr-TR', {
            ...timeZoneOpt,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        timeEl.innerText = 'Yerel Saat: ' + timeStr;
    } catch (e) {
        console.error('Timezone error:', e);
        timeEl.innerText = 'Yerel Saat: ' + new Date().toLocaleTimeString('tr-TR');
    }
}

// Canvas animasyonları
let animationId;
let particlesArray = [];
let weatherType = 'clear';
let isWindy = false;
let isDayTime = 1;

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

    let weatherParticleCount = 1;
    if (weatherType === 'cloudy') weatherParticleCount = 20;
    else if (weatherType === 'rain') weatherParticleCount = 200;
    else if (weatherType === 'heavy_rain') weatherParticleCount = 350;
    else if (weatherType === 'snow') weatherParticleCount = 300;

    for (let i = 0; i < weatherParticleCount; i++) {
        particlesArray.push(new Particle(canvas, weatherType));
    }

    if (isDayTime === 0 && weatherType === 'clear') {
        for (let i = 0; i < 100; i++) {
            particlesArray.push(new Particle(canvas, 'star'));
        }
    }

    if (isWindy) {
        for (let i = 0; i < 40; i++) {
            particlesArray.push(new Particle(canvas, 'wind'));
        }
    }

    if (animationId) cancelAnimationFrame(animationId);
    animate(canvas, ctx);
}

class Particle {
    constructor(canvas, type) {
        this.canvas = canvas;
        this.type = type;
        this.reset();
    }

    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height;
        this.z = Math.random() * 0.8 + 0.2;

        if (this.type === 'rain' || this.type === 'heavy_rain') {
            const isHeavy = this.type === 'heavy_rain';
            const speedMult = isHeavy ? 2.5 : 1;
            const lengthMult = isHeavy ? 2.5 : 1.5;

            this.y = Math.random() * -this.canvas.height;
            this.speedY = (Math.random() * 10 + 10) * this.z * speedMult;
            this.speedX = (isHeavy ? 5 : 3) * this.z;
            this.length = (Math.random() * 20 + 10) * this.z * lengthMult;
            this.thickness = (Math.random() * 2 + 1) * this.z * (isHeavy ? 1.5 : 1);
            this.opacity = Math.random() * 0.5 + (isHeavy ? 0.3 : 0.2);
        } else if (this.type === 'snow') {
            this.y = Math.random() * -this.canvas.height;
            this.speedY = (Math.random() * 3 + 1) * this.z;
            this.speedX = (Math.random() * 2 - 1) * this.z;
            this.size = (Math.random() * 3 + 1) * this.z * 1.5;
            this.angle = Math.random() * Math.PI * 2;
            this.spin = (Math.random() * 0.05 - 0.02);
            this.opacity = this.z * 0.8 + 0.2;
        } else if (this.type === 'wind') {
            this.x = Math.random() * -this.canvas.width;
            this.speedX = (Math.random() * 20 + 15) * this.z;
            this.speedY = 0;
            this.length = (Math.random() * 200 + 50) * this.z;
            this.opacity = this.z * 0.3;
        } else if (this.type === 'cloudy') {
            this.size = (Math.random() * 200 + 100) * this.z;
            this.speedX = (Math.random() * 0.5 + 0.1) * this.z;
            this.speedY = 0;
            this.opacity = this.z * 0.15;
            this.y = Math.random() * (this.canvas.height / 2);
        } else if (this.type === 'clear') {
            this.x = this.canvas.width - 150;
            this.y = 150;
            this.size = isDayTime ? 80 : 60;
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

updateBackground(1, 0, 1);

function showError(message) {
    weatherContent.innerHTML = `
        <div class="fade-in" style="color: #fca5a5; margin-top: 16px; line-height: 1.5;">
            <p>😕 ${escapeHtml(message)}</p>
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
