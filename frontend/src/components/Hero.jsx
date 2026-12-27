import React from "react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-tag">MAKE IT PERSONAL</span>

        <h1>
          Welcome 2027
          <br />
          With <span>Love & Wishes</span>
          <span> From Mriganka</span>
        </h1>

        <p>
          Create beautiful personalized New Year greeting cards
          for your family, friends and loved ones.
        </p>

        <a href="#gallery" className="primary-button">
          Explore Card Designs →
        </a>

        <div className="hero-note">
          Free to create ✦ Personalized ✦ PDF download
        </div>
      </div>

      <div className="hero-decoration">
        <div className="hero-year">2027</div>
        <div className="hero-message">A New Beginning</div>
      </div>
    </section>
  );
}
