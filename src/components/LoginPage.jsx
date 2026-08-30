import React from "react";
import "../App.css";
import romanticImg from "../assets/romantic.jpg";
import rainImg from "../assets/rain.jpg";

export default function MoodPage({ onMoodSelect }) {
  return (
    <div className="moodContainer">
      <h1 className="moodTitle">what's your vibe?</h1>
      <p className="moodSub">choose your mood to begin</p>

      <div className="moodCards">
        <div
          className="moodCard"
          onClick={() => onMoodSelect("Romantic")}
          style={{ backgroundImage: `url(${romanticImg})` }}
        >
          <div className="moodCardOverlay" />
          <span className="moodEmoji">💕</span>
          <span className="moodName">Romantic</span>
          <span className="moodDesc">soft, warm & dreamy</span>
        </div>

        <div
          className="moodCard"
          onClick={() => onMoodSelect("Rain")}
          style={{ backgroundImage: `url(${rainImg})` }}
        >
          <div className="moodCardOverlay" />
          <span className="moodEmoji">🌧</span>
          <span className="moodName">Rain</span>
          <span className="moodDesc">cold, peaceful & deep</span>
        </div>
      </div>

      <button className="moodSkip" onClick={() => onMoodSelect("Romantic")}>
        skip for now
      </button>
    </div>
  );
}