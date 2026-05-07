import { Link } from "react-router-dom";
import { theme, btn } from "../components/ui.jsx";

export default function NotFound() {
  return (
    <div style={{ padding: "2rem", maxWidth: 700, margin: "3rem auto", textAlign: "center" }}>
      <div style={{ background: theme.white, borderRadius: 24, padding: "2.5rem", boxShadow: "0 14px 40px rgba(30, 26, 22, 0.08)" }}>
        <h1 style={{ fontFamily: "Fraunces, serif", fontSize: 36, marginBottom: "1rem" }}>404</h1>
        <p style={{ color: theme.textMuted, marginBottom: "1.5rem" }}>Siden du leter etter finnes ikke. Bruk knappen under for å gå tilbake til forsiden.</p>
        <Link to="/" style={{ textDecoration: "none" }}><button style={btn("outline")}>Til forsiden</button></Link>
      </div>
    </div>
  );
}
