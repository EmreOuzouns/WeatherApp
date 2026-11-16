# WeatherApp

A minimalist weather Progressive Web App (PWA) built with HTML5 Canvas graphics and real-time data from the Open-Meteo API.

Live Demo: https://havadurumuemre.netlify.app/

## Preview

<img width="1918" height="1001" alt="WeatherApp Preview 1" src="https://github.com/user-attachments/assets/0306837b-ae7c-4c85-a989-bd1769ef6969" />
<img width="1901" height="1002" alt="WeatherApp Preview 2" src="https://github.com/user-attachments/assets/22caca35-2e6f-40fd-a605-0870b35f589a" />
<img width="1905" height="1008" alt="WeatherApp Preview 3" src="https://github.com/user-attachments/assets/f6b6fba7-4e1d-48a3-b6af-d6deeb671411" />

## What It Does

- Draws weather conditions (rain, snow, fog, wind) dynamically using HTML5 Canvas instead of static icons.
- Fetches current weather, hourly forecasts, and 7-day forecasts from the Open-Meteo API without requiring an API key.
- Supports city search, GPS geolocation, and saving favorite cities locally.
- Works as an installable PWA via `manifest.json` and `sw.js`.

## Project Files

- `index.html` - App layout and forecast containers
- `style.css` - Glassmorphism styling and responsive layout
- `script.js` - Open-Meteo API integration, WMO weather code mapping, and Canvas animations
- `manifest.json` & `sw.js` - PWA manifest and service worker for offline caching

## How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/EmreOuzouns/WeatherApp.git
   ```
2. Open `index.html` in a browser (or serve it with any static server).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
