import { useState } from "react";
import "./App.css";

const API_KEY = "f17b7f5191958a81ea62bee44640a52a"; // do NOT commit real key to GitHub later

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = city.trim();
    if (!trimmed) return;

    try {
      setStatus("loading");
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          trimmed
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
      setStatus("idle");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="page">
      <div className="weather-card">
        <header className="card-header">
          <p className="eyebrow">Weatherly</p>
          <h1 className="card-title">City Weather App</h1>
          <p className="card-subtitle">
            Check current temperature and conditions for any city using
            OpenWeatherMap.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="form-row">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search a city (e.g., Coimbatore)"
            className="input"
          />
          <button type="submit" className="button-primary">
            Search
          </button>
        </form>

        {status === "loading" && (
          <p className="helper-text">Looking up weather…</p>
        )}
        {status === "error" && (
          <p className="helper-text helper-text--error">
            Couldn&apos;t find that city. Try another name.
          </p>
        )}

        {weather && (
          <section className="weather-panel">
            <h2 className="weather-city">
              {weather.name}, {weather.sys?.country}
            </h2>
            <p className="weather-temp">
              {Math.round(weather.main?.temp)}°C
            </p>
            <p className="weather-main">
              {weather.weather?.[0]?.main}
            </p>
            <p className="weather-extra">
              Feels like {Math.round(weather.main?.feels_like)}°C · Humidity{" "}
              {weather.main?.humidity}% · Wind {Math.round(weather.wind?.speed)}
              m/s
            </p>
          </section>
        )}
      </div>
    </div>
  );
}

export default App;
