import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import usePreferences from "./hooks/usePreferences";

export default function AppLayout() {
  const [prefs, set] = usePreferences();
  const location = useLocation();

  return (
    <div className={`app ${prefs.theme} ${prefs.textSize} ${prefs.mood}`}>
      <header className="app-header">
        <h1>Preference Dashboard</h1>
        <nav>
          <Link to="/">Preview</Link> | <Link to="/settings">Settings</Link>
        </nav>
      </header>

      <main className="app-main">
        <Outlet context={{ prefs, setPrefs: set.update || set }} />
      </main>

      <footer className="app-footer">
        <small>
          Viewing: {location.pathname} — Theme: {prefs.theme.replace("theme-", "")}, Mood:{" "}
          {prefs.mood.replace("mood-", "")}
        </small>
      </footer>
    </div>
  );
}