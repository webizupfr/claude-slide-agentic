// CtaMassive — full-bleed yellow CTA band
function CtaMassive({ onCta }) {
  return (
    <section style={{ background: "var(--yellow-400)", paddingBlock: "clamp(80px, 9vw, 120px)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, rgba(26,35,53,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,35,53,0.06) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 100%)" }} />
      <Container style={{ position: "relative", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--navy-700)", marginBottom: 18 }}>
          <span style={{ display: "inline-block", width: 28, height: 2, background: "var(--navy-900)" }} />
          Prochaine étape
        </div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4.8vw, 68px)", fontWeight: 600, lineHeight: 1.02, letterSpacing: "-0.028em", color: "var(--navy-900)", margin: "0 auto 18px", maxWidth: "18ch" }}>
          30 minutes pour savoir si on peut vous aider.
        </h2>
        <p style={{ color: "color-mix(in oklch, var(--navy-900) 75%, transparent)", fontSize: 17, maxWidth: "52ch", margin: "0 auto 32px", lineHeight: 1.55 }}>
          Un diagnostic honnête de votre structuration actuelle. Gratuit. Sans engagement. Vous repartez avec un plan — qu'on travaille ensemble ou pas.
        </p>
        <Button variant="dark" size="lg" onClick={onCta} style={{ borderRadius: 999, height: 56, padding: "0 32px", fontSize: 16, boxShadow: "0 20px 60px -20px rgba(26,35,53,0.4)" }}>
          Réserver un diagnostic · 30 min →
        </Button>
      </Container>
    </section>
  );
}
Object.assign(window, { CtaMassive });
