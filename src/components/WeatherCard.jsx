export default function WeatherCard({ data, unit, onToggleUnit }) {
  const temp = unit === "C" ? data.main.temp : (data.main.temp * 9) / 5 + 32;
  const feels = unit === "C" ? data.main.feels_like : (data.main.feels_like * 9) / 5 + 32;
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="card-header">
        <div>
          <h2 className="city-name">{data.name}, {data.sys.country}</h2>
          <p className="condition">{data.weather[0].description}</p>
        </div>
        <img src={iconUrl} alt={data.weather[0].description} className="weather-icon" />
      </div>

      <div className="temp-row">
        <span className="temperature">{Math.round(temp)}°{unit}</span>
        <button className="unit-toggle" onClick={onToggleUnit}>
          Switch to °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      <div className="details-grid">
        <div className="detail">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value">{Math.round(feels)}°{unit}</span>
        </div>
        <div className="detail">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{data.main.humidity}%</span>
        </div>
        <div className="detail">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{data.wind.speed} m/s</span>
        </div>
        <div className="detail">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{data.main.pressure} hPa</span>
        </div>
      </div>
    </div>
  );
}