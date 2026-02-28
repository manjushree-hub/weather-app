export default function ForecastCard({ data, unit }) {
  const daily = data.list.filter((_, i) => i % 8 === 0).slice(0, 5);

  const toTemp = (c) => unit === "C" ? Math.round(c) : Math.round((c * 9) / 5 + 32);

  const getDayName = (dt) =>
    new Date(dt * 1000).toLocaleDateString("en-US", { weekday: "short" });

  return (
    <div className="forecast-container">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {daily.map((item) => (
          <div key={item.dt} className="forecast-item">
            <span className="forecast-day">{getDayName(item.dt)}</span>
            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
              alt={item.weather[0].description}
            />
            <span className="forecast-temp">{toTemp(item.main.temp)}°{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}