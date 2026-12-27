import "./GreetingCard.css";

const ring = (n) => Array.from({ length: n }, (_, i) => (360 / n) * i);
const many = (n) => Array.from({ length: n }, (_, i) => i);
const GOLD = "#ffd97a";
const COLORS = [GOLD, "#ff7aa8", "#7ae7ff", "#ffffff"];

function Confetti() {
  return many(70).map((i) => {
    const x = (i * 137) % 1050;
    const y = (i * 89) % 560;
    const fill = COLORS[i % 4];
    return i % 3 ? (
      <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill={fill} opacity=".6" />
    ) : (
      <rect key={i} x={x} y={y} width="6" height="16" rx="2" fill={fill}
        opacity=".7" transform={`rotate(${i * 31} ${x} ${y})`} />
    );
  });
}

function Firework({ x, y, size, color }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} stroke={color} fill={color}>
      {ring(20).map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <line y1="18" y2={i % 2 ? 46 : 62} strokeWidth="2" strokeLinecap="round" />
          <circle cy={i % 2 ? 56 : 74} r="3.5" />
        </g>
      ))}
      <circle r="6" />
    </g>
  );
}

function Bauble({ x, drop, r, color }) {
  return (
    <g>
      <line x1={x} x2={x} y2={drop} stroke={GOLD} strokeWidth="2" />
      <rect x={x - 8} y={drop - 4} width="16" height="12" fill={GOLD} />
      <circle cx={x} cy={drop + r + 6} r={r} fill={color} />
      <circle cx={x - r / 3} cy={drop + r - r / 4} r={r / 5} fill="#fff" opacity=".7" />
      <path d={`M${x - r} ${drop + r + 6}q${r} ${r / 2} ${2 * r} 0`} fill="none" stroke={GOLD} strokeWidth="3" />
    </g>
  );
}

function Skyline() {
  const heights = [90, 140, 70, 180, 110, 150, 85, 200, 120, 75, 160, 100, 135, 80, 170];
  return heights.map((h, i) => (
    <g key={i}>
      <rect x={i * 70} y={740 - h} width="66" height={h} fill="#05060f" opacity=".85" />
      {many(Math.floor(h / 30) * 3).map((w) => (
        <rect key={w} x={i * 70 + 10 + (w % 3) * 18} y={752 - h + Math.floor(w / 3) * 28}
          width="9" height="12" fill={GOLD} opacity={(w + i) % 3 ? 0.8 : 0.15} />
      ))}
    </g>
  ));
}

function Glass({ x, tilt }) {
  return (
    <g transform={`translate(${x} 600) rotate(${tilt})`} fill="none" stroke={GOLD} strokeWidth="4">
      <path d="M-22-70h44q0 65-22 72q-22-7-22-72ZM0 2v55M-22 58h44" />
      <path d="M-19-42h38q-3 33-19 39q-16-6-19-39Z" fill={GOLD} opacity=".7" stroke="none" />
      <circle cx="-6" cy="-88" r="4" />
      <circle cx="10" cy="-104" r="3" />
    </g>
  );
}

function Corner({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="currentColor" opacity=".55">
      {ring(24).map((a) => (
        <ellipse key={a} cy="80" rx="14" ry="55" transform={`rotate(${a})`} />
      ))}
      <circle r="30" fill={GOLD} opacity=".4" />
    </g>
  );
}

const Frame = () => (
  <g fill="none" stroke={GOLD}>
    <rect x="22" y="22" width="1006" height="696" strokeWidth="4" />
    <rect x="34" y="34" width="982" height="672" strokeWidth="1.5" />
  </g>
);

const Art = ({ children }) => (
  <svg className="ny-art" viewBox="0 0 1050 740">{children}</svg>
);

export default function GreetingCard({ theme, sender, receiver, message, cardRef }) {
  const page = `ny-page greeting-preview ${theme}`;

  return (
    <div ref={cardRef} className="ny-card">
      <div className={page}>
        <Art>
          <Confetti />
          <Firework x={170} y={210} size={1.7} color={GOLD} />
          <Firework x={890} y={250} size={1.4} color="#ff7aa8" />
          <Firework x={780} y={450} size={0.8} color="#7ae7ff" />
          <Bauble x={80} drop={60} r={28} color="#c2375f" />
          <Bauble x={330} drop={35} r={20} color="#2f8fbf" />
          <Bauble x={730} drop={50} r={22} color="#8b55b5" />
          <Bauble x={970} drop={85} r={30} color="#c9962f" />
          <Skyline />
          <Frame />
        </Art>
        <div className="ny-front">
          <div className="ny-title">Happy New Year</div>
          <div className="ny-year">2027</div>
          <div className="ny-sub">A new chapter full of light</div>
        </div>
      </div>

      <div className={page}>
        <Art>
          <Corner x={0} y={0} />
          <Corner x={1050} y={0} />
          <Corner x={0} y={740} />
          <Corner x={1050} y={740} />
          <Firework x={525} y={100} size={0.9} color={GOLD} />
          <Glass x={220} tilt={14} />
          <Glass x={830} tilt={-14} />
          <Frame />
        </Art>
        <div className="ny-inside">
          <div className="ny-to">Dear {receiver.trim() || "Someone Special"},</div>
          <p className={message.length > 160 ? "ny-message long" : "ny-message"}>
            {message || "Wishing you a wonderful year ahead!"}
          </p>
          <div className="ny-with">With love,</div>
          <div className="ny-from">{sender.trim() || "Your Name"}</div>
        </div>
      </div>
    </div>
  );
}
