import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "0f5d95fe9642d0ecb701cfa79735e7f7";

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch {
      setError("Failed to fetch weather");
    }
  };

  // ONLY YOUR CLIMATE TYPES
  const getClimate = () => {
    if (!weather) return "clear";

    const condition = weather.weather[0].main.toLowerCase();

    if (condition.includes("cloud")) return "clouds";
    if (condition.includes("rain")) return "rain";
    if (condition.includes("thunder")) return "thunder";
    if (condition.includes("snow")) return "snow";

    return "clear";
  };

  const climate = getClimate();

  return (
    <div className="app">
      {/* VIDEO BACKGROUND */}
      <video key={climate} autoPlay loop muted className="bg-video">
        <source src={`/assets/${climate}.mp4`} type="video/mp4" />
      </video>

      {/* GLASS CARD */}
      <div className="glass-card">
        <h1>Weather</h1>

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Search</button>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-info">
            <h2>{weather.name}</h2>
            <p className="temp">{Math.round(weather.main.temp)}°C</p>
            <p className="desc">{weather.weather[0].description}</p>
            <p className="extra">💧 Humidity: {weather.main.humidity}%</p>
            <p className="extra">🌬 Wind: {weather.wind.speed} m/s</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
