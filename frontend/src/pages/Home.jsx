import { Link } from "react-router-dom";
import { theme, btn } from "../components/ui.jsx";

export default function Home() {
  return (
    <div style={{ padding: "2rem", maxWidth: 1180, margin: "0 auto", display: "grid", gap: "1rem" }}>
      <section style={{ background: theme.white, borderRadius: 24, padding: "2rem", boxShadow: "0 14px 40px rgba(30, 26, 22, 0.08)" }}>
        <h1 style={{ fontFamily: "Fraunces, serif", fontSize: 32, marginBottom: "1rem" }}>Velkommen til Nabodeling</h1>
        <p style={{ lineHeight: 1.8, color: theme.textMuted }}>
          Dette er frontend-prosjektet for Nabodeling. Bruk navigasjonen for å logge inn, se egne ting og sende meldinger.
        </p>
        <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link to="/logg-inn" style={{ textDecoration: "none" }}><button style={btn("primary")}>Logg inn</button></Link>
          <Link to="/registrer" style={{ textDecoration: "none" }}><button style={btn("outline")}>Registrer</button></Link>
        </div>
      </section>

      <section style={{ background: theme.white, borderRadius: 24, padding: "1.5rem", boxShadow: "0 14px 40px rgba(30, 26, 22, 0.06)" }}>
        <h2 style={{ fontFamily: "Fraunces, serif", marginBottom: "0.75rem" }}>Status</h2>
        <p style={{ color: theme.textMuted }}>
          Frontend-prosjektet er satt opp med React Router, auth context og et API-klientlag. Neste steg er å bygge ut flere sider under <code>src/pages</code> og koble til backend.
        </p>
      </section>
    </div>
  );
}
