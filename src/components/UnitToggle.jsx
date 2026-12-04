import { useSettings } from "../context/SettingsContext.jsx";

export default function UnitToggle() {
  const { unit, toggleUnit } = useSettings();

  return (
    <button
      type="button"
      className="btn"
      onClick={toggleUnit}
      aria-pressed={unit === "F"}
      title="Toggle temperature unit"
    >
      Unit: °{unit} (switch to °{unit === "C" ? "F" : "C"})
    </button>
  );
}
