function MoodButton({ mood, isSelected, onClick }) {
  return (
    <button
      className={`mood-button ${
        isSelected ? "selected" : ""
      }`}
      onClick={onClick}
    >
      <span className="mood-emoji">
        {mood.emoji}
      </span>

      <span>{mood.name}</span>
    </button>
  );
}

export default MoodButton;