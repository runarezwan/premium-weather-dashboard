const LAT = 23.8103;
const LON = 90.4125;
const API_URL = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,apparent_temperature,windspeed_10m&timezone=auto`;

const weatherCodeMap = {
    0: { desc: "Clear sky", icon: "☀️" },
    1: { desc: "Mainly clear", icon: "🌤️" },
    2: { desc: "Partly cloudy", icon: "⛅" },
    3: { desc: "Overcast", icon: "☁️" },
    45: { desc: "Fog", icon: "🌫️" },
    48: { desc: "Depositing rime fog", icon: "🌫️" },
    51: { desc: "Light drizzle", icon: "🌦️" },
    53: { desc: "Moderate drizzle", icon: "🌦️" },
    55: { desc: "Dense drizzle", icon: "🌦️" },
    61: { desc: "Slight rain", icon: "🌧️" },
    63: { desc: "Moderate rain", icon: "🌧️" },
    65: { desc: "Heavy rain", icon: "🌧️" },
    71: { desc: "Slight snow", icon: "❄️" },
    73: { desc: "Moderate snow", icon: "❄️" },
    75: { desc: "Heavy snow", icon: "❄️" },
    77: { desc: "Snow grains", icon: "❄️" },
    80: { desc: "Slight rain showers", icon: "🌦️" },
    81: { desc: "Moderate rain showers", icon: "🌦️" },
    82: { desc: "Violent rain showers", icon: "🌧️" },
    85: { desc: "Slight snow showers", icon: "❄️" },
    86: { desc: "Heavy snow showers", icon: "❄️" },
    95: { desc: "Thunderstorm", icon: "⛈️" },
    96: { desc: "Thunderstorm with slight hail", icon: "⛈️" },
    99: { desc: "Thunderstorm with heavy hail", icon: "⛈️" },
};

async function fetchWeather() {
    const btn = document.getElementById('refresh-btn');
    btn.disabled = true;
    btn.innerText = "Refreshing...";

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        updateUI(data);
    } catch (error) {
        console.error('Fetch error:', error);
        document.getElementById('weather-description').innerText = "Failed to load data";
    } finally {
        btn.disabled = false;
        btn.innerText = "Refresh Data";
    }
}

function updateUI(data) {
    const current = data.current_weather;
    const hourly = data.hourly;
    
    // Elements
    const tempEl = document.getElementById('temperature');
    const descEl = document.getElementById('weather-description');
    const iconEl = document.getElementById('weather-icon');
    const windEl = document.getElementById('wind-speed');
    const humidityEl = document.getElementById('humidity');
    const apparentEl = document.getElementById('apparent-temp');
    const dateEl = document.getElementById('current-date');

    // Mapped data
    const weatherInfo = weatherCodeMap[current.weathercode] || { desc: "Unknown", icon: "❓" };
    
    // Find current index in hourly data for humidity/apparent temp
    // Usually, the first index is the current hour if fetched correctly
    const hourIdx = 0; 

    // Animate updates
    tempEl.innerText = Math.round(current.temperature);
    descEl.innerText = weatherInfo.desc;
    iconEl.innerText = weatherInfo.icon;
    windEl.innerText = `${current.windspeed} km/h`;
    humidityEl.innerText = `${hourly.relativehumidity_2m[hourIdx]}%`;
    apparentEl.innerText = `${Math.round(hourly.apparent_temperature[hourIdx])}°C`;

    // Date
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateEl.innerText = now.toLocaleDateString('en-US', options);
}

// Event Listeners
document.getElementById('refresh-btn').addEventListener('click', fetchWeather);

// Initial Fetch
document.addEventListener('DOMContentLoaded', fetchWeather);
