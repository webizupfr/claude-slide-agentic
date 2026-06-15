// Bento — Challenge + Journal tiles
function Bento() {
  return (
    <section id="journal" style={{ paddingBlock: "clamp(72px, 8vw, 120px)" }}>
      <Container>
        <div style={{ maxWidth: 640, marginBottom: 40 }}>
          <Kicker>Ressources</Kicker>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 12 }}>Apprendre sans passer par nous.</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 16 }}>Deux formats publics. Gratuits. Sans liste mail qui harcèle.</p>
        </div>
        <div className="bento-grid">
          <div className="bento-tile challenge">
            <div>
              <div className="tkicker">Challenge IA · 7 jours</div>
              <h3>7 jours pour structurer un workflow et y brancher l'IA.</h3>
              <p>Une mission par jour. Trente minutes. Un outil concret à la fin. Zéro jargon.</p>
            </div>
            <a className="bento-cta">Commencer le challenge →</a>
          </div>
          <div className="bento-tile blog">
            <div>
              <div className="tkicker">Le Journal Impulsion</div>
              <h3>Nos notes de terrain.</h3>
              <p>Ce qu'on a cassé, ce qui a tenu. Un post par semaine.</p>
            </div>
            <a className="bento-cta">Lire le Journal →</a>
          </div>
        </div>
      </Container>
    </section>
  );
}
Object.assign(window, { Bento });
