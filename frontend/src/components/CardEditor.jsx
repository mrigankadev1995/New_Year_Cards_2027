import { useState } from "react";
import GreetingCard from "./GreetingCard";
import { downloadPDF } from "../utils/downloadPDF";

export default function CardEditor({ card, cardRef }) {
  const [sender, setSender] = useState("");
  const [receiver, setReceiver] = useState("");
  const [message, setMessage] = useState(
    "May 2027 bring you endless happiness, success, love and beautiful memories!"
  );
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  async function handleDownload() {
    if (!cardRef.current || downloading) return;
    setDownloading(true);
    setError("");

    try {
      const name = (receiver.trim() || "Greeting").replace(/[^\p{L}\p{M}\p{N}_-]/gu, "_");
      await downloadPDF(cardRef.current, `NewYear_2027_${name}.pdf`);
    } catch (err) {
      console.error(err);
      setError("PDF download failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <section className="editor-section" id="editor">
      <div className="section-heading">
        <span>PERSONALIZE YOUR GREETING</span>
        <h2>Create Something Special</h2>
        <p>Your words. Your design. Your memories.</p>
      </div>

      <div className="editor-layout">
        <div className="editor-form">
          <h3>Your Greeting Details ✨</h3>

          <label htmlFor="sender">Your Name</label>
          <input id="sender" value={sender} maxLength={50} placeholder="Enter your name"
            onChange={(e) => setSender(e.target.value)} />

          <label htmlFor="receiver">Recipient's Name</label>
          <input id="receiver" value={receiver} maxLength={50} placeholder="Enter recipient's name"
            onChange={(e) => setReceiver(e.target.value)} />

          <label htmlFor="message">Personal Message</label>
          <textarea id="message" value={message} rows={5} maxLength={300}
            placeholder="Write your New Year wishes..."
            onChange={(e) => setMessage(e.target.value)} />
          <div className="character-count">{message.length}/300</div>

          <button className="download-button" onClick={handleDownload} disabled={downloading}>
            {downloading ? "Creating PDF..." : "↓ Download 2027 Card PDF"}
          </button>
          {error && <p className="error-message">{error}</p>}
        </div>

        <div className="preview-container">
          <div className="preview-heading">
            <span>YOUR LIVE CARD PREVIEW</span>
            <span className="live-indicator">● LIVE</span>
          </div>
          <GreetingCard theme={card.theme} sender={sender} receiver={receiver}
            message={message} cardRef={cardRef} />
          <p className="preview-hint">Your PDF has two pages: the cover and your message.</p>
        </div>
      </div>
    </section>
  );
}
