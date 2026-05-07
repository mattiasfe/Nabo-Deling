import { useEffect } from "react";

export const theme = {
  green: "#2D5A27",
  greenLight: "#4A8C42",
  greenPale: "#EBF4E9",
  greenMid: "#C5DEC2",
  cream: "#F7F4EE",
  creamDark: "#EDE8DE",
  accent: "#E8713A",
  accentLight: "#FAEADE",
  white: "#FDFCFA",
  text: "#1E1A16",
  textMuted: "#7A6E65",
};

export const btn = (variant = "primary") => ({
  padding: "9px 20px",
  borderRadius: 100,
  fontFamily: "DM Sans, sans-serif",
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer",
  border: "none",
  transition: "all 0.2s",
  ...(variant === "primary" && { background: theme.green, color: "white" }),
  ...(variant === "accent" && { background: theme.accent, color: "white" }),
  ...(variant === "outline" && { background: "transparent", border: `1.5px solid ${theme.creamDark}`, color: theme.text }),
  ...(variant === "ghost" && { background: "transparent", border: "none", color: theme.textMuted }),
});

export const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  borderRadius: 10,
  border: `1.5px solid ${theme.creamDark}`,
  fontFamily: "DM Sans, sans-serif",
  fontSize: 14,
  color: theme.text,
  background: theme.cream,
  outline: "none",
};

export const labelStyle = {
  display: "block",
  fontSize: 12,
  fontWeight: 500,
  color: theme.textMuted,
  marginBottom: 5,
  textTransform: "uppercase",
  letterSpacing: "0.4px",
};

export function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(30,26,22,0.55)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: theme.white,
          borderRadius: 24,
          width: "100%",
          maxWidth: 560,
          maxHeight: "90vh",
          overflowY: "auto",
          animation: "slideUp 0.25s ease",
        }}
      >
        <div
          style={{
            padding: "1.25rem 1.5rem",
            position: "sticky",
            top: 0,
            background: theme.white,
            zIndex: 1,
            borderBottom: `1px solid ${theme.creamDark}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: "Fraunces, serif", fontSize: 20, fontWeight: 500 }}>{title}</span>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: `1px solid ${theme.creamDark}`,
              background: "transparent",
              cursor: "pointer",
              fontSize: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: theme.textMuted,
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ padding: "1.5rem" }}>{children}</div>
      </div>
    </div>
  );
}

export function Spinner() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem" }}>
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: `3px solid ${theme.greenMid}`,
          borderTopColor: theme.green,
          animation: "spin 0.7s linear infinite",
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function ErrorMsg({ message }) {
  return (
    <div style={{ padding: "2rem", textAlign: "center", color: theme.textMuted, fontSize: 14 }}>
      ⚠️ {message}
    </div>
  );
}
