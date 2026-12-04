import { useSettings } from "../context/SettingsContext.jsx";

const toF = (c) => (c * 9) / 5 + 32;

export default function WeatherCard({ city, weather }) {
  const { unit } = useSettings();
  const temp = unit === "C" ? weather.temperatureC : toF(weather.temperatureC);

  return (
    <article className="card" aria-live="polite">
      <h2>{city.name}, {city.country}</h2>
      <div className="card__icon" aria-hidden="true">{weather.icon}</div>
      <p className="card__temp">{temp.toFixed(1)}°{unit}</p>
      <dl className="card__stats">
        <div><dt>Conditions</dt><dd>{weather.condition}</dd></div>
        <div><dt>Humidity</dt><dd>{weather.humidity}%</dd></div>
      </dl>
      <p className="muted">Last updated: {weather.updatedAt.replace("T", " ")}</p>
    </article>
  );
}
