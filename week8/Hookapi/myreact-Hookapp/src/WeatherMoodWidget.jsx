import { useEffect, useState } from "react";
import "./App.css";

function WeatherMoodWidget({ weather }) {
  const [emoji, setEmoji] = useState("🌤️");
  const [count, setCount] = useState(0);

  useEffect(() => {
    const weatherEmojis = {
      Sunny: "☀️",
      Rainy: "🌧️",
      Cloudy: "☁️",
    };

    
    setEmoji(weatherEmojis[weather] || "🌤️");
  }, [weather]);

  return (
    <section className="weather-widget" aria-label={`${weather} mood widget`}>
      <h2>{weather}</h2>
      <p className="weather-emoji" role="img" aria-label={weather}>
        {emoji}
      </p>
      <button
        type="button"
        onClick={() => setCount((previousCount) => previousCount + 1)}
      >
        My mood count: {count}
      </button>
    </section>
  );
}

export default WeatherMoodWidget;
