import React from "react";

const decorations = {
  "theme-gold": ["✦", "✧", "❖"],
  "theme-blue": ["✧", "✦", "❋"],
  "theme-purple": ["❀", "✧", "✦"],
  "theme-green": ["❧", "✦", "❀"],
};

export default function CardGallery({
  cards,
  selectedCard,
  onSelect,
}) {
  return (
    <section className="gallery-section" id="gallery">
      <div className="section-heading">
        <span>THE 2027 COLLECTION</span>
        <h2>Choose Your Celebration</h2>
        <p>Beautiful designs for the people who matter most.</p>
      </div>

      <div className="card-gallery">
        {cards.map((card) => (
          <button
            type="button"
            key={card.id}
            className={`template-card ${selectedCard.id === card.id ? "selected" : ""}`}
            onClick={() => onSelect(card)}
          >
            <div className={`template-art ${card.theme}`}>
              <span className="gallery-decoration">
                {decorations[card.theme][0]} ✧ {decorations[card.theme][1]}
              </span>

              <span className="gallery-label">HAPPY NEW YEAR</span>

              <strong className="gallery-year">2027</strong>

              <span className="gallery-divider">━━━━ ✦ ━━━━</span>

              <span className="gallery-subtitle">
                A NEW BEGINNING
              </span>

              <span className="gallery-corner">
                {decorations[card.theme][2]}
              </span>
            </div>

            <div className="template-info">
              <div>
                <h3>{card.name}</h3>
                <p>{card.description}</p>
              </div>
              <span className="select-icon">
                {selectedCard.id === card.id ? "✓" : "+"}
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
