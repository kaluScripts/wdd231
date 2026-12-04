const API_KEY = "f5848c951a9f225ccc3e9baeb8c9ea26";
const LAT = 6.4584;
const LON = 7.5464;

const BASE = "https://api.openweathermap.org/data/2.5";
const CURRENT_URL = `${BASE}/weather?lat=${LAT}&lon=${LON}&units=metric&appid=${API_KEY}`;
const FORECAST_URL = `${BASE}/forecast?lat=${LAT}&lon=${LON}&units=metric&appid=${API_KEY}`;

function localDayKey(seconds, offset) {
  return new Date((seconds + offset) * 1000).toISOString().slice(0, 10);
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function currentMarkup(data) {
  const kmh = Math.round(data.wind.speed * 3.6);
  return `
    <p class="weather-temp">${Math.round(data.main.temp)}&deg;C</p>
    <p>${capitalize(data.weather[0].description)}</p>
    <p>Wind: ${kmh} km/h</p>`;
}

function forecastMarkup(data) {
  const offset = data.city.timezone;
  const days = {};

  data.list.forEach((entry) => {
    const key = localDayKey(entry.dt, offset);
    if (!days[key]) days[key] = [];
    days[key].push(entry.main.temp);
  });

  const todayKey = localDayKey(Date.now() / 1000, offset);
  const nextDays = Object.keys(days).filter((key) => key > todayKey).slice(0, 3);

  const items = nextDays.map((key) => {
    const temps = days[key];
    const label = new Date(`${key}T12:00:00Z`).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC"
    });
    return `
      <li>
        <span>${label}</span>
        <span>${Math.round(Math.max(...temps))}&deg;C</span>
        <span class="weather-note">Low ${Math.round(Math.min(...temps))}&deg;C</span>
      </li>`;
  });

  return `<ul class="forecast-list" aria-label="Three day forecast">${items.join("")}</ul>`;
}

export async function showWeather(container) {
  try {
    const [currentResponse, forecastResponse] = await Promise.all([
      fetch(CURRENT_URL),
      fetch(FORECAST_URL)
    ]);

    if (!currentResponse.ok || !forecastResponse.ok) {
      throw new Error(`Weather request failed: ${currentResponse.status} / ${forecastResponse.status}`);
    }

    const current = await currentResponse.json();
    const forecast = await forecastResponse.json();

    container.innerHTML = currentMarkup(current) + forecastMarkup(forecast);
  } catch (error) {
    console.error("Could not load weather:", error);
    container.textContent = "The weather could not be loaded right now. Please try again later.";
  }
}
