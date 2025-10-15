import React from "react";
import { useOutletContext } from "react-router-dom";

export default function SettingsPage() {
  const { prefs, setPrefs } = useOutletContext();

  return (
    <div>
      <h2>Settings</h2>

      <div>
        <h3>Theme</h3>
        <select
          value={prefs.theme}
          onChange={(e) => setPrefs({ theme: e.target.value })}
        >
          <option value="theme-light">Light</option>
          <option value="theme-dark">Dark</option>
        </select>
      </div>

      <div>
        <h3>Text Size</h3>
        <select
          value={prefs.textSize}
          onChange={(e) => setPrefs({ textSize: e.target.value })}
        >
          <option value="text-small">Small</option>
          <option value="text-medium">Medium</option>
          <option value="text-large">Large</option>
        </select>
      </div>

      <div>
        <h3>Mood</h3>
        <select
          value={prefs.mood}
          onChange={(e) => setPrefs({ mood: e.target.value })}
        >
          <option value="mood-happy">Happy</option>
          <option value="mood-calm">Calm</option>
          <option value="mood-energetic">Energetic</option>
        </select>
      </div>
    </div>
  );
}