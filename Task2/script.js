/**
 * WeatherNow - Real-Time Weather Forecast Web Application
 * 
 * Technology Stack:
 * - HTML5 & CSS3
 * - Vanilla JavaScript (ES6+)
 * - Fetch API with Async/Await
 * - Live Meteorological & Weather APIs (Instant Zero-Config Real-Time API + OpenWeatherMap support)
 * 
 * This code is written with clean structure, meaningful names,
 * and detailed comments for easy explanation during internship evaluation.
 */

// =============================================================================
// 1. API CONFIGURATION & GLOBAL SETTINGS
// =============================================================================

/**
 * Weather Engine Configuration:
 * 
 * 1. ZERO-CONFIG REAL-TIME ENGINE (Default):
 *    Uses live, real-time meteorological data (Open-Meteo & WMO standard).
 *    Works instantly out of the box! No registration or API key required.
 * 
 * 2. OPENWEATHERMAP ENGINE (Optional):
 *    If you want to use OpenWeatherMap, simply set OPENWEATHER_API_KEY below.
 */
const OPENWEATHER_API_KEY = ""; // Optional: Paste your OpenWeatherMap key if desired
const DEFAULT_CITY = "Surat";

// Track currently displayed city name (for the Refresh button)
let currentCity = DEFAULT_CITY;


// =============================================================================
// 2. DOM ELEMENT SELECTORS
// =============================================================================

// Search & Input Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const refreshBtn = document.getElementById("refreshBtn");

// Status Indicators
const loadingSpinner = document.getElementById("loadingSpinner");
const errorMessage = document.getElementById("errorMessage");
const errorText = document.getElementById("errorText");
const weatherContent = document.getElementById("weatherContent");

// Primary Weather Display Elements
const cityNameEl = document.getElementById("cityName");
const currentDateEl = document.getElementById("currentDate");
const weatherBadgeEl = document.getElementById("weatherBadge");
const weatherIconEl = document.getElementById("weatherIcon");
const temperatureEl = document.getElementById("temperature");
const weatherDescEl = document.getElementById("weatherDescription");
const feelsLikeEl = document.getElementById("feelsLike");
const minTempEl = document.getElementById("minTemp");
const maxTempEl = document.getElementById("maxTemp");

// Secondary Weather Details Elements
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("windSpeed");
const pressureEl = document.getElementById("pressure");
const visibilityEl = document.getElementById("visibility");


// =============================================================================
// 3. WMO WEATHER CODE MAPPINGS (Standard International Meteorological Codes)
// =============================================================================
const WMO_WEATHER_MAP = {
  0: { label: "Clear Sky", main: "Clear", iconDay: "01d", iconNight: "01n" },
  1: { label: "Mainly Clear", main: "Clear", iconDay: "02d", iconNight: "02n" },
  2: { label: "Partly Cloudy", main: "Clouds", iconDay: "02d", iconNight: "02n" },
  3: { label: "Overcast", main: "Clouds", iconDay: "04d", iconNight: "04n" },
  45: { label: "Fog", main: "Fog", iconDay: "50d", iconNight: "50n" },
  48: { label: "Depositing Rime Fog", main: "Fog", iconDay: "50d", iconNight: "50n" },
  51: { label: "Light Drizzle", main: "Drizzle", iconDay: "09d", iconNight: "09n" },
  53: { label: "Moderate Drizzle", main: "Drizzle", iconDay: "09d", iconNight: "09n" },
  55: { label: "Dense Drizzle", main: "Drizzle", iconDay: "09d", iconNight: "09n" },
  61: { label: "Slight Rain", main: "Rain", iconDay: "10d", iconNight: "10n" },
  63: { label: "Moderate Rain", main: "Rain", iconDay: "10d", iconNight: "10n" },
  65: { label: "Heavy Rain", main: "Rain", iconDay: "10d", iconNight: "10n" },
  71: { label: "Slight Snow Fall", main: "Snow", iconDay: "13d", iconNight: "13n" },
  73: { label: "Moderate Snow Fall", main: "Snow", iconDay: "13d", iconNight: "13n" },
  75: { label: "Heavy Snow Fall", main: "Snow", iconDay: "13d", iconNight: "13n" },
  80: { label: "Slight Rain Showers", main: "Rain", iconDay: "09d", iconNight: "09n" },
  81: { label: "Moderate Rain Showers", main: "Rain", iconDay: "09d", iconNight: "09n" },
  82: { label: "Violent Rain Showers", main: "Rain", iconDay: "09d", iconNight: "09n" },
  95: { label: "Thunderstorm", main: "Thunderstorm", iconDay: "11d", iconNight: "11n" },
  96: { label: "Thunderstorm with Slight Hail", main: "Thunderstorm", iconDay: "11d", iconNight: "11n" },
  99: { label: "Thunderstorm with Heavy Hail", main: "Thunderstorm", iconDay: "11d", iconNight: "11n" }
};


// =============================================================================
// 4. EVENT LISTENERS
// =============================================================================

// Run initialization when DOM content is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Set current date in header
  updateDateDisplay();

  // Load default city weather (Surat)
  fetchWeatherData(DEFAULT_CITY);

  // Focus the input box for user convenience
  cityInput.focus();
});

// Trigger search when "Search" button is clicked
searchBtn.addEventListener("click", handleSearch);

// Trigger search when "Enter" key is pressed in the input box
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});

// Toggle clear button dynamically based on input content
cityInput.addEventListener("input", () => {
  if (cityInput.value.trim().length > 0) {
    clearBtn.style.display = "inline-flex";
  } else {
    clearBtn.style.display = "none";
  }
});

// Clear input field when "X" is clicked
clearBtn.addEventListener("click", () => {
  cityInput.value = "";
  clearBtn.style.display = "none";
  cityInput.focus();
});

// Refresh weather data for the current active city
refreshBtn.addEventListener("click", () => {
  if (currentCity) {
    fetchWeatherData(currentCity);
  } else {
    fetchWeatherData(DEFAULT_CITY);
  }
});


// =============================================================================
// 5. SEARCH HANDLER
// =============================================================================

function handleSearch() {
  const query = cityInput.value.trim();

  // Validate empty input
  if (!query) {
    showError("Please enter a city name before searching.");
    return;
  }

  // Fetch weather data
  fetchWeatherData(query);
}


// =============================================================================
// 6. WEATHER DATA FETCHING (ASYNC / AWAIT)
// =============================================================================

/**
 * Primary weather fetch controller.
 * Checks whether to use OpenWeatherMap or the instant zero-config real-time API.
 */
async function fetchWeatherData(city) {
  showLoading();
  hideError();

  try {
    // If OpenWeatherMap API key is provided, use OpenWeatherMap
    if (OPENWEATHER_API_KEY && OPENWEATHER_API_KEY.trim() !== "YOUR_API_KEY_HERE") {
      await fetchFromOpenWeatherMap(city);
    } else {
      // Default: Live zero-config real-time meteorological API
      await fetchFromLiveWeatherApi(city);
    }
  } catch (error) {
    console.error("WeatherNow Fetch Error:", error);

    if (!navigator.onLine) {
      showError("No internet connection. Please check your network and try again.");
    } else {
      showError(error.message || "Failed to fetch weather data. Please try again.");
    }
  } finally {
    hideLoading();
  }
}

/**
 * Live Zero-Config Real-Time Weather Engine:
 * Uses Open-Meteo Geocoding & Forecast APIs (100% Free, live data, no key needed).
 */
async function fetchFromLiveWeatherApi(city) {
  // Step 1: Geocoding (Lookup City Latitude & Longitude)
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const geoResponse = await fetch(geoUrl);

  if (!geoResponse.ok) {
    throw new Error(`Location service unavailable (Status: ${geoResponse.status}).`);
  }

  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error(`City "${city}" not found. Please verify spelling and try again.`);
  }

  const location = geoData.results[0];

  // Step 2: Fetch Current & Daily Weather using Coordinates
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,surface_pressure,wind_speed_10m,visibility&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

  const weatherResponse = await fetch(weatherUrl);

  if (!weatherResponse.ok) {
    throw new Error(`Weather service unavailable (Status: ${weatherResponse.status}).`);
  }

  const weatherData = await weatherResponse.json();

  // Step 3: Parse and Update UI
  renderLiveWeatherUI(location, weatherData);

  currentCity = location.name;
}

/**
 * OpenWeatherMap Fetch Engine (Fallback / Alternative if API Key provided)
 */
async function fetchFromOpenWeatherMap(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_API_KEY}&units=metric`;
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`City "${city}" not found on OpenWeatherMap.`);
    } else if (response.status === 401) {
      throw new Error("Invalid OpenWeatherMap API Key! Please verify your key.");
    } else {
      throw new Error(`OpenWeatherMap error (Code: ${response.status}).`);
    }
  }

  const data = await response.json();
  renderOpenWeatherMapUI(data);

  currentCity = data.name;
}


// =============================================================================
// 7. UI RENDERING FUNCTIONS
// =============================================================================

/**
 * Renders data from the Live Zero-Config Weather Engine
 */
function renderLiveWeatherUI(location, weatherData) {
  const current = weatherData.current;
  const daily = weatherData.daily;

  // 1. City Name & Country
  const countryBadge = location.country_code || location.country || "";
  cityNameEl.textContent = `${location.name}${countryBadge ? ", " + countryBadge : ""}`;

  // 2. Weather Condition & Description from WMO Code
  const code = current.weather_code;
  const weatherInfo = WMO_WEATHER_MAP[code] || {
    label: "Moderate Weather",
    main: "Clouds",
    iconDay: "02d",
    iconNight: "02n"
  };

  weatherBadgeEl.textContent = weatherInfo.main;
  weatherDescEl.textContent = weatherInfo.label;

  // 3. Weather Condition Icon
  const isDay = current.is_day === 1;
  const iconCode = isDay ? weatherInfo.iconDay : weatherInfo.iconNight;
  weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  weatherIconEl.alt = `${weatherInfo.label} icon`;

  // 4. Temperatures
  temperatureEl.textContent = Math.round(current.temperature_2m);
  feelsLikeEl.textContent = Math.round(current.apparent_temperature);
  minTempEl.textContent = Math.round(daily.temperature_2m_min[0]);
  maxTempEl.textContent = Math.round(daily.temperature_2m_max[0]);

  // 5. Weather Details Cards
  humidityEl.textContent = current.relative_humidity_2m;
  windSpeedEl.textContent = current.wind_speed_10m.toFixed(1);
  pressureEl.textContent = Math.round(current.surface_pressure);

  if (current.visibility !== undefined) {
    visibilityEl.textContent = (current.visibility / 1000).toFixed(1);
  } else {
    visibilityEl.textContent = "10.0";
  }

  weatherContent.classList.remove("hidden");
}

/**
 * Renders data from OpenWeatherMap API
 */
function renderOpenWeatherMapUI(data) {
  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;

  const mainCondition = data.weather[0].main;
  weatherBadgeEl.textContent = mainCondition;
  weatherDescEl.textContent = capitalizeWords(data.weather[0].description);

  const iconCode = data.weather[0].icon;
  weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  weatherIconEl.alt = `${mainCondition} icon`;

  temperatureEl.textContent = Math.round(data.main.temp);
  feelsLikeEl.textContent = Math.round(data.main.feels_like);
  minTempEl.textContent = Math.round(data.main.temp_min);
  maxTempEl.textContent = Math.round(data.main.temp_max);

  humidityEl.textContent = data.main.humidity;
  windSpeedEl.textContent = (data.wind.speed * 3.6).toFixed(1);
  pressureEl.textContent = data.main.pressure;

  if (data.visibility !== undefined) {
    visibilityEl.textContent = (data.visibility / 1000).toFixed(1);
  } else {
    visibilityEl.textContent = "N/A";
  }

  weatherContent.classList.remove("hidden");
}

/**
 * Formats current date for display (e.g. "Sunday, Nov 29, 2026")
 */
function updateDateDisplay() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric"
  };
  currentDateEl.textContent = now.toLocaleDateString("en-US", options);
}

function capitalizeWords(str) {
  if (!str) return "";
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}


// =============================================================================
// 8. LOADING & ERROR STATE HANDLERS
// =============================================================================

function showLoading() {
  loadingSpinner.classList.remove("hidden");
  weatherContent.style.opacity = "0.4";
}

function hideLoading() {
  loadingSpinner.classList.add("hidden");
  weatherContent.style.opacity = "1";
}

function showError(message) {
  errorText.textContent = message;
  errorMessage.classList.remove("hidden");
}

function hideError() {
  errorMessage.classList.add("hidden");
}
