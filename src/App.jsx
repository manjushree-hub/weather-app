import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import {
  getWeatherByCity,
  getWeatherByCoords,
  getForecastByCity,
  getForecastByCoords,
} from "./services/weatherService";
import "./App.css";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C");
  const [darkMode, setDarkMode] = useState(false);

  const fetchByCity = async (city) => {
    setLoading(true);
    setError("");
    try {
      const [w, f] = await Promise.all([getWeatherByCity(city), getForecastByCity(city)]);
      setWeather(w.data);
      setForecast(f.data);
    } catch {
      setError("City not found. Please check the spelling and try again.");
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchByLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const [w, f] = await Promise.all([
            getWeatherByCoords(coords.latitude, coords.longitude),
            getForecastByCoords(coords.latitude, coords.longitude),
          ]);
          setWeather(w.data);
          setForecast(f.data);
        } catch {
          setError("Failed to fetch weather for your location.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location access denied.");
        setLoading(false);
      }
    );
  };

 useEffect(() => {
  fetchByCity("Bengaluru");
}, []);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">Weather</h1>
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
        </header>

        <SearchBar onSearch={fetchByCity} onLocate={fetchByLocation} loading={loading} />

        {loading && (
          <div className="spinner-wrapper">
            <div className="spinner" />
          </div>
        )}

        {error && <div className="error-box">{error}</div>}

        {!loading && weather && (
          <>
            <WeatherCard data={weather} unit={unit} onToggleUnit={() => setUnit(unit === "C" ? "F" : "C")} />
            {forecast && <ForecastCard data={forecast} unit={unit} />}
          </>
        )}
        <footer style={{textAlign:'center', marginTop:'2rem', color:'var(--text-muted)', fontSize:'0.8rem'}}>
  Made by Manjushree
</footer>
      </div>
      
    </div>
  );
}
