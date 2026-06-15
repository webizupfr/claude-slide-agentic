// Thesis — méthode 01→04, cards with hover color-swap
function Thesis() {
  const steps = [
    { n: "01", name: "Cartographier", del: "On remonte le vrai workflow. On nomme les frictions. On chiffre les pertes." },
    { n: "02", name: "Structurer", del: "On pose les bons outils métier. Airtable, Notion, Sheets — ce qui tient." },
    { n: "03", name: "Automatiser", del: "On connecte. n8n, Make, API. Uniquement ce qui fait gagner du temps." },
    { n: "04", name: "Tenir", del: "On forme l'équipe. On documente. Vous gardez la maîtrise." },
  ];
  return (
    <section id="méthode" style={{ paddingBlock: "clamp(72px, 8vw, 120px)", background: "var(--surface-100)" }}>
      <Container>
        <div style={{ maxWidth: 740, marginBottom: 48 }}>
          <Kicker>Méthode</Kicker>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 16 }}>
            On <span style={{ background: "linear-gradient(transparent 65%, var(--yellow-400) 65%)", padding: "0 0.1em" }}>structure</span> avant d'automatiser.
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 17, maxWidth: "58ch" }}>Quatre temps. Un cadre. Un livrable par étape. Rien que vous ne compreniez.</p>
        </div>
        <div className="method-4">
          {steps.map(s => (
            <div key={s.n} className="method-card">
              <div className="mn">{s.n}</div>
              <div className="mn-name">{s.name}</div>
              <div className="mn-del">{s.del}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
Object.assign(window, { Thesis });
