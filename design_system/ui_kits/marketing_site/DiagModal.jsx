// DiagModal — booking overlay shown on CTA
function DiagModal({ open, onClose }) {
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState({ name: "", role: "", team: "", email: "" });
  React.useEffect(() => { if (!open) setStep(0); }, [open]);
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "color-mix(in oklch, var(--navy-900) 70%, transparent)", backdropFilter: "blur(4px)", zIndex: 100, display: "grid", placeItems: "center", padding: 20, animation: "fadeIn 200ms ease-out" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: 24, padding: 40, maxWidth: 520, width: "100%", boxShadow: "0 30px 80px -20px rgba(0,0,0,0.3)", animation: "slideUp 240ms cubic-bezier(0.2, 0, 0, 1)" }}>
        {step === 0 && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <Kicker>Diagnostic · 30 min</Kicker>
              <button onClick={onClose} aria-label="Fermer" style={{ background: "none", border: "none", color: "var(--text-tertiary)", cursor: "pointer", padding: 4 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 0, marginBottom: 10 }}>30 minutes pour savoir si on peut vous aider.</h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: 28, fontSize: 15, lineHeight: 1.55 }}>Gratuit, sans engagement. Vous repartez avec un plan.</p>
            <div style={{ display: "grid", gap: 14, marginBottom: 24 }}>
              <Field label="Votre prénom et nom" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} placeholder="Julien Martin" />
              <Field label="Votre rôle" value={form.role} onChange={v => setForm(f => ({ ...f, role: v }))} placeholder="Dirigeant · Agence web" />
              <Field label="Taille d'équipe" value={form.team} onChange={v => setForm(f => ({ ...f, team: v }))} placeholder="6 personnes" />
              <Field label="Email professionnel" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} placeholder="julien@votre-agence.fr" type="email" />
            </div>
            <Button variant="primary" size="lg" style={{ width: "100%" }} onClick={() => setStep(1)}>Voir les créneaux disponibles →</Button>
          </>
        )}
        {step === 1 && (
          <>
            <div style={{ textAlign: "center", padding: "24px 0" }}>
              <div style={{ width: 64, height: 64, background: "var(--yellow-400)", borderRadius: 20, display: "inline-grid", placeItems: "center", marginBottom: 24 }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--navy-900)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", margin: "0 0 12px" }}>C'est noté, {form.name || "Julien"}.</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.55, maxWidth: "42ch", margin: "0 auto 28px" }}>
                Arthur vous envoie trois créneaux dans les deux heures ouvrées à <strong style={{ color: "var(--text-primary)" }}>{form.email || "votre email"}</strong>. Pas de secrétariat, pas de relance automatisée.
              </p>
              <Button variant="outline-dark" onClick={onClose}>Fermer</Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label style={{ display: "block" }}>
      <span style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--text-primary)", marginBottom: 6 }}>{label}</span>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: "100%", height: 46, padding: "0 14px", borderRadius: 10, border: "1px solid color-mix(in oklch, var(--navy-900) 20%, transparent)", background: "white", fontFamily: "inherit", fontSize: 15, color: "var(--text-primary)", boxSizing: "border-box", outline: "none" }}
      />
    </label>
  );
}
Object.assign(window, { DiagModal });
