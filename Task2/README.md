# ⛅ WeatherNow - Real-Time Weather Forecast Web Application

A clean, modern, and responsive Weather Application built using pure **HTML5, CSS3, and Vanilla JavaScript**.

Designed specifically for college coursework, frontend internships, and beginner portfolio evaluations.

---

## 📌 Project Overview
- **Application Name:** WeatherNow
- **Default City:** Surat, India
- **Tech Stack:** HTML5, CSS3, Vanilla JavaScript (ES6+), Fetch API, Async/Await
- **Weather APIs Supported:**
  1. **Instant Real-Time Weather Engine:** 100% Free, live meteorological data, **Zero API Key required** (works straight out of the box).
  2. **OpenWeatherMap API Engine:** Full built-in support if an OpenWeatherMap API key is provided.
- **Frameworks Used:** **None** (100% Pure Vanilla Web Technologies)

---

## 🚀 Key Features
1. **Zero-Setup Real-Time Weather Lookup:** Search current weather for any global city immediately without registration delays or expired keys.
2. **Instant Feedback:** Search on button click or by pressing the `Enter` key.
3. **Quick Clear & Refresh:**
   - `×` Clear button to empty the search field instantly.
   - `🔄 Refresh` button to re-fetch the latest data for the currently active city.
4. **Primary Weather Display:**
   - City and Country Badge
   - Live Date and Day formatting
   - Dynamic high-resolution condition icon
   - Current Temperature in Celsius (°C)
   - Weather condition badge & description
   - Feels Like, Min Temperature, and Max Temperature summary
5. **Weather Metric Cards:**
   - 💧 **Humidity (%)**
   - 💨 **Wind Speed (km/h)**
   - 🌡️ **Atmospheric Pressure (hPa)**
   - 👁️ **Visibility (km)**
6. **Robust Error & State Handling:**
   - Smooth CSS loading spinner during network requests
   - Friendly error alerts for invalid city names, offline status, or empty queries
   - Zero console crashes using structured `try...catch...finally`

---

## 📁 File Structure
```text
Task2/
├── index.html     # Semantic HTML5 markup
├── style.css      # Custom styling, responsive CSS Grid/Flexbox & glassmorphism
├── script.js      # Vanilla JS with Fetch API, Async/Await, and DOM manipulation
└── README.md      # Project documentation & presentation guide
```

---

## 🎯 How to Run
Simply double-click `index.html` or open it with **VS Code Live Server**. It will immediately fetch and display live weather for Surat!
