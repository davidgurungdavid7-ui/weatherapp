export default function About() {
  const stack = [
    ["React 18", "Component-based UI with hooks (useState, useEffect, useContext, useMemo)."],
    ["React Router v6", "Client-side routing with <NavLink> – no full-page reloads."],
    ["Vite", "Fast dev server and production bundler."],
    ["Open-Meteo REST API", "Free live weather data, no API key needed."],
    ["Fetch + AbortController", "Async requests with cancellation of stale calls."],
    ["Local Storage", "Persists temperature unit and theme across sessions."],
    ["Plain CSS variables", "Light / dark theming without a CSS framework."],
  ];

  return (
    <section>
      <h1>About This App</h1>
      <p>
        WeatherNow is a small single-page application that shows live weather for
        cities around the world. Here is what it is built with:
      </p>
      <ul className="stack-list">
        {stack.map(([name, desc]) => (
          <li key={name}>
            <strong>{name}</strong> — {desc}
          </li>
        ))}
      </ul>
    </section>
  );
}
