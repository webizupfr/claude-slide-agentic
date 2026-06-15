// Marquee — client logos as text with yellow dot
function Marquee() {
  const items = ["Atelier Khaï", "Cabinet Rousseau", "Studio Lefèvre", "Boulangerie Mercier", "Agence Perret", "Maison Callot", "Cabinet Vannier", "Studio Helios"];
  const track = [...items, ...items];
  return (
    <div style={{ background: "white", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", overflow: "hidden", padding: "20px 0" }}>
      <div className="marquee-track" style={{ display: "flex", gap: 72, alignItems: "center", whiteSpace: "nowrap" }}>
        {track.map((name, i) => (
          <div key={i} style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "var(--text-secondary)" }}>
            <span style={{ width: 8, height: 8, background: "var(--yellow-400)", borderRadius: "50%", flexShrink: 0 }} />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, letterSpacing: "-0.01em" }}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
Object.assign(window, { Marquee });
