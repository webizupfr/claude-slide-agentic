// Nav — 72px dark, logo + links + primary CTA
function Nav({ onCta }) {
  return (
    <nav style={{
      position: "absolute", top: 0, left: 0, right: 0, zIndex: 50,
      height: 72, display: "flex", alignItems: "center",
    }}>
      <Container style={{ width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <a style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, letterSpacing: "-0.01em", color: "white", textDecoration: "none" }}>
            <span style={{ width: 22, height: 22, background: "var(--yellow-400)", borderRadius: 5 }} />
            Impulsion
          </a>
          <div className="nav-links" style={{ gap: 4 }}>
            {["Méthode", "Studio", "Formation", "Cas", "Journal"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ padding: "10px 14px", borderRadius: 8, fontSize: 14, fontWeight: 500, color: "color-mix(in oklch, white 75%, transparent)", textDecoration: "none" }}>{l}</a>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Button variant="outline-white" onClick={onCta}>Se connecter</Button>
            <Button variant="primary" onClick={onCta}>Diagnostic · 30 min</Button>
          </div>
        </div>
      </Container>
    </nav>
  );
}
Object.assign(window, { Nav });
