function MoodCard({ mood }) {
  return (
    <section className="mood-card">

      <div className="card-top">
        <span className="card-label">
          YOUR CURRENT MOOD
        </span>

        <span className="mood-dot"></span>
      </div>


      <div className="big-emoji">
        {mood.emoji}
      </div>


      <h2>{mood.name}</h2>


      <p>{mood.message}</p>


      <div className="card-line"></div>


      <span className="card-note">
        Take this feeling with you.
      </span>

    </section>
  );
}

export default MoodCard;