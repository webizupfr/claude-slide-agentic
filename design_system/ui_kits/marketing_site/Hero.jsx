// Hero — dark background with orbiting nodes + stats
function Hero({ onCta }) {
  const iconDb = <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></>;
  const iconZap = <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>;
  const iconDevice = <><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 22h8M12 18v4"/></>;
  const iconSettings = <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>;
  const iconBranch = <><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M6 9v6a6 6 0 0 0 6 6h0"/></>;

  return (
    <section style={{
      position: "relative",
      background: "var(--navy-900)",
      color: "white",
      paddingTop: 130,
      paddingBottom: "clamp(72px, 9vw, 130px)",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        maskImage: "radial-gradient(ellipse 60% 70% at 30% 30%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 30% 30%, black 40%, transparent 100%)",
      }} />
      <Container style={{ position: "relative" }}>
        <div className="hero-grid">
          <div>
            <Badge tone="yellow-ghost">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l2 2"/></svg>
              Studio Paris · places limitées 2026
            </Badge>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(38px, 5.4vw, 72px)", fontWeight: 600, lineHeight: 1.02, letterSpacing: "-0.028em", margin: "0 0 20px", color: "white" }}>
              Structurez votre boîte.<br/>
              <span style={{ color: "var(--yellow-400)", display: "block" }}>Puis passez à l'ère de l'IA.</span>
            </h1>
            <p style={{ fontSize: "clamp(16px, 1.4vw, 19px)", lineHeight: 1.5, color: "color-mix(in oklch, white 78%, transparent)", maxWidth: "54ch", marginBottom: 32 }}>
              Studio d'innovation opérationnelle pour patrons de PME de 3 à 15 personnes. On structure vos process avant d'automatiser. Pas de promesse magique — de l'ingénierie appliquée à votre métier.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
              <Button variant="primary" size="lg" onClick={onCta}>Diagnostic gratuit · 30 min →</Button>
              <Button variant="outline-white" size="lg">Voir un cas client</Button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, paddingTop: 28, borderTop: "1px solid color-mix(in oklch, white 14%, transparent)", maxWidth: 620 }}>
              {[
                { v: "350+", l: "patrons accompagnés\ndepuis 2022" },
                { v: "40+", l: "outils métier\nlivrés" },
                { v: "0", l: "projet échoué\nsur le studio" },
              ].map((s, i) => (
                <div key={i}>
                  <span style={{ display: "block", fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 600, letterSpacing: "-0.025em", color: "var(--yellow-400)", marginBottom: 4 }}>{s.v}</span>
                  <span style={{ fontSize: 13, color: "color-mix(in oklch, white 68%, transparent)", lineHeight: 1.3, whiteSpace: "pre-line" }}>{s.l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Nodes visual */}
          <div style={{ position: "relative", aspectRatio: "1 / 1", maxWidth: 460, marginInline: "auto", width: "100%" }}>
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              {[
                "M 50 50 L 20 18",
                "M 50 50 L 80 22",
                "M 50 50 L 80 72",
                "M 50 50 L 22 70",
              ].map((d, i) => (
                <path key={i} d={d.replace(/(\d+)/g, m => `${parseInt(m) * 4}`)} stroke="color-mix(in oklch, white 25%, transparent)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" />
              ))}
            </svg>
            <div className="node center" style={nodeStyle(true)}>
              <Icon d={iconZap} size={44} strokeWidth={2} />
            </div>
            <div className="node n1" style={{ ...nodeStyle(), left: "10%", top: "18%" }}><Icon d={iconDb} /></div>
            <div className="node n2" style={{ ...nodeStyle(), right: "8%", top: "28%" }}><Icon d={iconDevice} /></div>
            <div className="node n3" style={{ ...nodeStyle(), right: "12%", bottom: "22%" }}><Icon d={iconSettings} /></div>
            <div className="node n4" style={{ ...nodeStyle(), left: "14%", bottom: "28%" }}><Icon d={iconBranch} /></div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function nodeStyle(center = false) {
  if (center) return {
    position: "absolute",
    left: "50%", top: "50%",
    transform: "translate(-50%, -50%)",
    width: 108, height: 108,
    background: "var(--yellow-400)",
    color: "var(--navy-900)",
    border: "none",
    borderRadius: 22,
    display: "grid", placeItems: "center",
  };
  return {
    position: "absolute",
    display: "grid", placeItems: "center",
    background: "var(--navy-700)",
    border: "1px solid color-mix(in oklch, white 12%, transparent)",
    borderRadius: 14,
    color: "white",
    width: 72, height: 72,
  };
}

Object.assign(window, { Hero });
