import { useState, useEffect } from "react";
import { fetchWeather } from "../services/weatherApi.js";

/**
 * Fetches weather whenever `city` changes (and on first mount).
 * Dependencies are primitives (lat/lon) so the effect never re-runs
 * due to a new object identity -> no infinite render loops.
 * AbortController cancels stale requests when the user switches quickly.
 */
export default function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { latitude, longitude } = city;

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchWeather({ latitude, longitude }, controller.signal)
      .then((data) => {
        setWeather(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message || "Something went wrong");
        setLoading(false);
      });

    return () => controller.abort();
  }, [latitude, longitude]);

  return { weather, loading, error };
}
