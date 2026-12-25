import { Sun, Moon } from "lucide-react";
import { useTheme } from "./useTheme";

export function ThemeToggle() {
  const { theme, setMode } = useTheme();
  const night = theme === "dark";
  const label = night ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      onClick={() => setMode(night ? "light" : "dark")}
      className="icon-button"
      title={label}
      aria-label={label}
    >
      {night ? <Sun /> : <Moon />}
    </button>
  );
}
