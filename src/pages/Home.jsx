import { useState } from "react";
import CitySelect from "../components/CitySelect.jsx";
import UnitToggle from "../components/UnitToggle.jsx";
import WeatherCard from "../components/WeatherCard.jsx";
import useWeather from "../hooks/useWeather.js";
import { CITIES, DEFAULT_CITY } from "../data/cities.js";

export default function Home() {
  const [cityName, setCityName] = useState(DEFAULT_CITY);
  const city = CITIES.find((c) => c.name === cityName) ?? CITIES[0];

  // Fetches on mount (default city) and again every time the city changes
  const { weather, loading, error } = useWeather(city);

  return (
    <section>
      <h1>Weather Dashboard</h1>

      <div className="controls">
        <CitySelect value={cityName} onChange={setCityName} />
        <UnitToggle />
      </div>

      {loading && <p role="status">Loading weather…</p>}
      {error && <p role="alert" className="error">⚠️ {error}</p>}
      {!loading && !error && weather && <WeatherCard city={city} weather={weather} />}
    </section>
  );
}
