// CaseShowcase — client case with mock dashboard bars
function CaseShowcase() {
  const kpis = [
    { b: "14 → 1", s: "onglets Excel remplacés par un outil unique" },
    { b: "−67 %", s: "temps passé à rédiger les devis" },
    { b: "3 → 1", s: "semaines pour onboarder un nouveau chargé d'affaires" },
  ];
  return (
    <section id="cas" style={{ paddingBlock: "clamp(72px, 8vw, 120px)", background: "var(--surface-100)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <Container>
        <div className="case-grid">
          <div className="case-meta">
            <span className="tag">CAS CLIENT</span>
            <h2>Atelier Khaï — de 14 onglets Excel à un outil d'équipe.</h2>
            <p>Agence d'architecture d'intérieur, 8 personnes. Un Excel partagé de 14 onglets pour suivre chantiers, devis, fournisseurs, RDV. Cinq semaines de studio.</p>
            <div className="case-kpis">
              {kpis.map((k, i) => (
                <div key={i} className="line">
                  <b>{k.b}</b>
                  <span>{k.s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="case-visual">
            <div className="label">Dashboard livré</div>
            <div className="title">Suivi chantiers · vue projet</div>
            <div className="dash-bars">
              <div className="dash-bar b1" /><div className="dash-bar b2" /><div className="dash-bar b3" /><div className="dash-bar b4" /><div className="dash-bar b5" />
            </div>
            <div className="dash-legend">
              <span>SEM. 12</span><span>SEM. 18</span><span>SEM. 24</span><span>SEM. 30</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
Object.assign(window, { CaseShowcase });
