// Offers — 2 big cards with signature hover swap
function Offers({ onCta }) {
  const offers = [
    {
      cls: "formation",
      k: "01 · Formation",
      h: "Montez en compétence sur l'IA opérationnelle.",
      p: "Un à trois jours pour comprendre, outiller et repartir avec un plan. Éligible OPCO.",
      specs: ["1 à 3 jours · sur site ou distanciel", "À partir de 1 500 € HT · OPCO", "Cadre méthodo + atelier pratique"],
    },
    {
      cls: "studio",
      k: "02 · Studio",
      h: "On structure, on livre, on forme votre équipe.",
      p: "Deux à six semaines d'accompagnement. Un outil métier, un process, une équipe autonome à la fin.",
      specs: ["2 à 6 semaines · sprint hebdo", "À partir de 3 000 € HT", "Outil + doc + passation"],
    },
  ];
  return (
    <section id="studio" style={{ paddingBlock: "clamp(72px, 8vw, 120px)" }}>
      <Container>
        <div style={{ maxWidth: 720, marginBottom: 48 }}>
          <Kicker>Offres</Kicker>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 14 }}>Deux portes d'entrée. Un même cap.</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 17 }}>Formation pour monter en compétence. Studio pour livrer.</p>
        </div>
        <div className="offer-2">
          {offers.map(o => (
            <div key={o.cls} className={`offer-big ${o.cls}`}>
              <span className="k">{o.k}</span>
              <h3>{o.h}</h3>
              <p>{o.p}</p>
              <ul className="offer-specs-2">
                {o.specs.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
              <div className="foot-row">
                <span style={{ fontSize: 13, fontWeight: 500, opacity: 0.85 }}>Diagnostic gratuit · 30 min</span>
                <button onClick={onCta} className="arrow-btn" aria-label="En savoir plus">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
Object.assign(window, { Offers });
