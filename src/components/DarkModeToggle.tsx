import { useTheme } from "../context/ThemeContext";
import "./DarkModeToggle.css";

export function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      className="dark-mode-toggle"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle Dark Mode"
      type="button"
    >
      <span className="toggle-track">
        <span className={`toggle-thumb ${isDark ? "dark" : "light"}`} />
        <span className="toggle-icon" aria-hidden="true">
          {isDark ? "🌙" : "☀️"}
        </span>
      </span>
    </button>
  );
}
