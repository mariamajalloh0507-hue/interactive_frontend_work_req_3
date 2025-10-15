import React from "react";
import { useOutletContext } from "react-router-dom";

export default function PreviewPage() {
  const { prefs } = useOutletContext();

  const moodMessages = {
    "mood-happy": "Keep smiling! 🌞",
    "mood-calm": "Breathe in, breathe out. 🌿",
    "mood-energetic": "Let’s crush it today! ⚡️",
  };

  return (
    <div>
      <h2>Preview</h2>
      <p>Your selected theme and text size are active.</p>
      <h3 className={prefs.mood}>{moodMessages[prefs.mood]}</h3>
    </div>
  );
}