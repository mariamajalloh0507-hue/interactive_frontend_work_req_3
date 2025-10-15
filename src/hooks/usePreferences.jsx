import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "preference_dashboard_v1";

const defaultPrefs = {
  theme: "light",
  mood: "neutral",
  emojiStyle: "classic",
  textSize: "md"
};

export default function usePreferences() {
  const [prefs, setPrefs] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : defaultPrefs;
    } catch (e) {
      console.warn("Failed to load prefs, using defaults", e);
      return defaultPrefs;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (e) {
      console.warn("Failed to save prefs", e);
    }
  }, [prefs]);

  const update = useCallback((changes) => {
    setPrefs((p) => ({ ...p, ...changes }));
  }, []);

  const reset = useCallback(() => setPrefs(defaultPrefs), []);

  return [prefs, { set: setPrefs, update, reset }];
}