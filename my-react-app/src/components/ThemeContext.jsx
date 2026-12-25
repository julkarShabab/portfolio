import { useEffect, useState } from "react";
import { ThemeContext } from "./useTheme";

const preference = window.matchMedia("(prefers-color-scheme: light)");

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try {
      const previous = localStorage.getItem("theme");
      if (["light", "dark", "system"].includes(previous)) return previous;
    } catch {
      /* Site storage may be disabled. */
    }
    return "dark";
  });
  const [lightSystem, setLightSystem] = useState(preference.matches);
  const theme = mode === "system" ? (lightSystem ? "light" : "dark") : mode;

  useEffect(() => {
    const update = (e) => setLightSystem(e.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", mode);
    } catch {
      /* Keep the in-memory setting. */
    }
  }, [mode, theme]);

  return <ThemeContext.Provider value={{ mode, setMode, theme }}>{children}</ThemeContext.Provider>;
}
