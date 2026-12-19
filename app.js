// Weather App — demo data by default, live data with your own API key.
// Never commit a real private API key to a public repository.
const OPENWEATHER_API_KEY = ""; // <-- optional: paste your OpenWeather key here locally
const DEMO = {
  delhi: { name: "Delhi", temp: 32, feels: 34, humidity: 45, wind: 12, condition: "Sunny", icon: "☀️" },
  mumbai: { name: "Mumbai", temp: 30, feels: 35, humidity: 78, wind: 18, condition: "Humid", icon: "🌤️" },
  bengaluru: { name: "Bengaluru", temp: 26, feels: 26, humidity: 60, wind: 14, condition: "Pleasant", icon: "⛅" },
  london: { name: "London", temp: 14, feels: 12, humidity: 72, wind: 20, condition: "Cloudy", icon: "☁️" },
  tokyo: { name: "Tokyo", temp: 21, feels: 21, humidity: 55, wind: 10, condition: "Clear", icon: "🌤️" }
};
const $ = (id) => document.getElementById(id);
function show(data, isDemo) {
  $("place").textContent = data.name;
  $("temp").textContent = Math.round(data.temp) + "°C";
  $("feels").textContent = Math.round(data.feels) + "°C";
  $("humidity").textContent = data.humidity + "%";
  $("wind").textContent = Math.round(data.wind) + " km/h";
  $("condition").textContent = data.condition + (isDemo ? " (demo data)" : "");
  $("icon").textContent = data.icon || "🌦️";
  $("note").textContent = isDemo ? "Showing demo data. Add an OpenWeather API key in app.js for live weather." : "Live data from OpenWeather.";
}
async function search(city) {
  const key = city.trim().toLowerCase();
  if (!key) return;
  if (OPENWEATHER_API_KEY) {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${OPENWEATHER_API_KEY}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("City not found");
      const d = await res.json();
      show({ name: d.name, temp: d.main.temp, feels: d.main.feels_like, humidity: d.main.humidity, wind: d.wind.speed * 3.6, condition: d.weather[0].description, icon: "🌦️" }, false);
      return;
    } catch (err) { console.warn("Live fetch failed, using demo data", err); }
  }
  if (DEMO[key]) show(DEMO[key], true);
  else $("note").textContent = `No demo data for "${city}". Try Delhi, Mumbai, Bengaluru, London or Tokyo — or add an API key.`;
}
document.getElementById("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  search(document.getElementById("city").value);
});
