// Primitives — Container, Kicker, Button, Badge
const Container = ({ children, style = {}, className = "" }) => (
  <div className={`container ${className}`} style={{ maxWidth: 1200, marginInline: "auto", paddingInline: "clamp(20px, 4vw, 40px)", ...style }}>{children}</div>
);

const Kicker = ({ children, onDark = false, center = false }) => (
  <div style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: center ? "center" : "flex-start",
    gap: 10,
    fontSize: 12,
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: onDark ? "color-mix(in oklch, white 80%, transparent)" : "var(--text-secondary)",
    marginBottom: 16,
  }}>
    <span style={{ display: "inline-block", width: 28, height: 2, background: "var(--yellow-400)" }} />
    {children}
  </div>
);

const Button = ({ variant = "primary", size = "md", children, onClick, style = {}, ...props }) => {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontWeight: size === "lg" ? 600 : 500,
    fontSize: size === "lg" ? 15 : 14,
    height: size === "lg" ? 52 : 42,
    padding: size === "lg" ? "0 26px" : "0 18px",
    borderRadius: 9,
    transition: "background 150ms, color 150ms, border-color 150ms",
    whiteSpace: "nowrap",
    cursor: "pointer",
    border: "none",
    fontFamily: "inherit",
  };
  const variants = {
    primary: { background: "var(--yellow-400)", color: "var(--navy-900)" },
    "outline-white": { background: "transparent", color: "white", border: "1px solid color-mix(in oklch, white 30%, transparent)" },
    "outline-dark": { background: "transparent", color: "var(--navy-900)", border: "1px solid color-mix(in oklch, var(--navy-900) 25%, transparent)" },
    dark: { background: "var(--navy-900)", color: "white" },
  };
  return <button onClick={onClick} style={{ ...base, ...variants[variant], ...style }} {...props}>{children}</button>;
};

const Badge = ({ children, tone = "yellow-ghost" }) => {
  const styles = {
    "yellow-ghost": {
      background: "color-mix(in oklch, var(--yellow-400) 15%, transparent)",
      border: "1px solid color-mix(in oklch, var(--yellow-400) 40%, transparent)",
      color: "var(--yellow-400)",
    },
    "white-solid": {
      background: "white",
      color: "var(--navy-900)",
    },
    "white-ghost": {
      background: "color-mix(in oklch, white 12%, transparent)",
      color: "white",
    },
  };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      padding: "6px 14px",
      fontSize: 12, fontWeight: 600,
      textTransform: "uppercase", letterSpacing: "0.08em",
      borderRadius: 999,
      ...styles[tone],
    }}>{children}</span>
  );
};

const Icon = ({ d, size = 22, strokeWidth = 2, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

Object.assign(window, { Container, Kicker, Button, Badge, Icon });
