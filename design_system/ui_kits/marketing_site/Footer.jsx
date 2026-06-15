// Footer — dark with minimal link grid
function Footer() {
  return (
    <footer style={{ background: "var(--navy-900)", color: "color-mix(in oklch, white 70%, transparent)", paddingBlock: 64 }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }} className="footer-grid">
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, letterSpacing: "-0.01em", color: "white", marginBottom: 16 }}>
              <span style={{ width: 22, height: 22, background: "var(--yellow-400)", borderRadius: 5 }} />
              Impulsion
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 36, marginBottom: 0 }}>
              Studio d'innovation opérationnelle. Paris. 2022.
            </p>
          </div>
          {[
            { t: "Studio", links: ["Méthode", "Offres", "Cas clients", "Tarifs"] },
            { t: "Ressources", links: ["Journal", "Challenge 7 jours", "Glossaire IA"] },
            { t: "Contact", links: ["arthur@impulsion.studio", "Paris · 11e", "Mentions légales"] },
          ].map(col => (
            <div key={col.t}>
              <div style={{ color: "white", fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>{col.t}</div>
              <ul style={{ display: "grid", gap: 10, listStyle: "none", padding: 0, margin: 0 }}>
                {col.links.map(l => <li key={l} style={{ fontSize: 14 }}>{l}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ paddingTop: 24, borderTop: "1px solid color-mix(in oklch, white 14%, transparent)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, fontSize: 12, color: "color-mix(in oklch, white 55%, transparent)", fontFamily: "JetBrains Mono, monospace" }}>
          <span>© 2026 Impulsion Studio · Tous droits réservés</span>
          <span>On structure avant d'automatiser.</span>
        </div>
      </Container>
    </footer>
  );
}
Object.assign(window, { Footer });
