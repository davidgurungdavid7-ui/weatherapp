import { NavLink } from "react-router-dom";
import { useSettings } from "../context/SettingsContext.jsx";

export default function Navbar() {
  const { theme, toggleTheme } = useSettings();

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <span className="navbar__brand">🌍 WeatherNow</span>
        <nav aria-label="Main navigation">
          <ul className="navbar__links">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </header>
  );
}
