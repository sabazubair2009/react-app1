import { useState } from "react";
import MoodButton from "./components/MoodButton";
import MoodCard from "./components/MoodCard";
import "./App.css";

function App() {
  const [selectedMood, setSelectedMood] = useState("calm");

  const moods = [
    {
      id: "happy",
      emoji: "😊",
      name: "Happy",
      color: "#D6A84F",
      message: "Let yourself enjoy the little things today.",
    },

    {
      id: "calm",
      emoji: "😌",
      name: "Calm",
      color: "#75A58A",
      message: "Slow down. You don't have to rush everything.",
    },

    {
      id: "energetic",
      emoji: "🔥",
      name: "Energetic",
      color: "#D8784B",
      message: "You've got energy. Put it into something meaningful.",
    },

    {
      id: "chill",
      emoji: "🌙",
      name: "Chill",
      color: "#7D8FB2",
      message: "Take a breath and give yourself some quiet time.",
    },

    {
      id: "focused",
      emoji: "📚",
      name: "Focused",
      color: "#8B78A8",
      message: "One task at a time. You are closer than you think.",
    },
  ];

  const currentMood = moods.find(
    (mood) => mood.id === selectedMood
  );

  return (
    <main
      className="app"
      style={{
        "--mood-color": currentMood.color,
      }}
    >
      <div className="background-glow"></div>

      <section className="mood-container">

        {/* Header */}

        <header className="header">
          <h2 className="logo">MOODSCAPE</h2>

          <span className="small-label">
            YOUR DAILY MOOD SPACE
          </span>
        </header>


        {/* Introduction */}

        <section className="intro">
          <p className="eyebrow">
            A MOMENT FOR YOURSELF
          </p>

          <h1>
            How are you
            <span> feeling?</span>
          </h1>

          <p className="description">
            Choose the mood that feels closest to you right now.
          </p>
        </section>


        {/* Mood Buttons */}

        <section className="mood-buttons">
          {moods.map((mood) => (
            <MoodButton
              key={mood.id}
              mood={mood}
              isSelected={selectedMood === mood.id}
              onClick={() => setSelectedMood(mood.id)}
            />
          ))}
        </section>


        {/* Current Mood */}

        <MoodCard mood={currentMood} />


        {/* Footer */}

        <p className="footer-text">
          Your mood can change. Give yourself room for that.
        </p>

      </section>
    </main>
  );
}

export default App;