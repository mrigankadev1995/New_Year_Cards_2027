import React, { useRef, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CardGallery from "./components/CardGallery";
import CardEditor from "./components/CardEditor";

import "./App.css";

const cards = [
  {
    id: 1,
    name: "Golden Elegance",
    description: "Luxury black and gold",
    theme: "theme-gold",
  },
  {
    id: 2,
    name: "Midnight Blue",
    description: "Magical blue celebration",
    theme: "theme-blue",
  },
  {
    id: 3,
    name: "Royal Purple",
    description: "Elegant purple dreams",
    theme: "theme-purple",
  },
  {
    id: 4,
    name: "Emerald Wishes",
    description: "Fresh green celebration",
    theme: "theme-green",
  },
];

function App() {
  const [selectedCard, setSelectedCard] = useState(cards[0]);
  const cardRef = useRef(null);

  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />

        <CardGallery
          cards={cards}
          selectedCard={selectedCard}
          onSelect={setSelectedCard}
        />

        <CardEditor
          card={selectedCard}
          cardRef={cardRef}
        />
      </main>

      <footer className="footer">
        <div className="footer-logo">
          NewYear<span>Wishes</span>
        </div>
                <p>Made with ♥ to spread happiness in 2027.</p>
        <span>Designed and developed by Mriganka Saikia</span>
        <br />
        <span>© 2027 NewYearWishes. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;
