# WeatherApp

WeatherApp is a minimalist Progressive Web App (PWA) designed to present real-time meteorological data with dynamic, physics-inspired visuals instead of static weather icons. Built with vanilla HTML5, CSS3, and JavaScript, it connects directly to the Open-Meteo API for current conditions, hourly breakdowns, and 7-day forecasts without needing any API keys or backend servers. The goal was to create a fast, lightweight weather tool that feels responsive on both desktop and mobile devices while adapting its entire visual atmosphere to the actual weather outside.

Under the hood, the application maps WMO weather codes into custom HTML5 Canvas particle simulations—rendering falling rain, fluttering snow, drifting fog layers, and wind vectors—layered behind a translucent glassmorphism interface. It also supports city search, browser GPS geolocation, localStorage-backed favorite cities, and offline asset caching through a Service Worker (`sw.js`) and Web App Manifest (`manifest.json`).

Live Demo: https://havadurumuemre.netlify.app/

---

## Technical Overview

- **Data Source & Mapping (`script.js`):** Queries the Open-Meteo REST API, translates WMO weather codes into Turkish weather descriptions, and drives both the forecast cards and the background Canvas animation engine.
- **Rendering & Styling (`index.html`, `style.css`):** Uses a responsive glassmorphism layout layered over a full-viewport `<canvas>` element.
- **PWA Support (`manifest.json`, `sw.js`):** Enables installation on mobile and desktop browsers with cached static assets for quick startup.
- **How to Run:** Clone `https://github.com/EmreOuzouns/WeatherApp.git` and open `index.html` in any modern browser or serve it via a static host.

---

## Interface & Previews

The interface displays the current temperature and condition summary over a live animated sky canvas, followed by hourly and 7-day forecast panels and quick-access favorite cities.

<img width="1918" height="1001" alt="WeatherApp Preview 1" src="https://github.com/user-attachments/assets/0306837b-ae7c-4c85-a989-bd1769ef6969" />
<img width="1901" height="1002" alt="WeatherApp Preview 2" src="https://github.com/user-attachments/assets/22caca35-2e6f-40fd-a605-0870b35f589a" />
<img width="1905" height="1008" alt="WeatherApp Preview 3" src="https://github.com/user-attachments/assets/f6b6fba7-4e1d-48a3-b6af-d6deeb671411" />

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
