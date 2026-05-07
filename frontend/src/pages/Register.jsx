import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { theme, inputStyle, labelStyle, btn } from "../components/ui.jsx";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div style={{ padding: "2rem", maxWidth: 520, margin: "2rem auto" }}>
      <div style={{ background: theme.white, borderRadius: 24, padding: "2rem", boxShadow: "0 14px 40px rgba(30, 26, 22, 0.08)" }}>
        <h1 style={{ fontFamily: "Fraunces, serif", fontSize: 28, marginBottom: "1rem" }}>Registrer</h1>
        <p style={{ color: theme.textMuted, marginBottom: "1.5rem" }}>Opprett en konto. Denne siden er en placeholder nå.</p>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
          <div>
            <label style={labelStyle}>Navn</label>
            <input style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>E-post</label>
            <input style={inputStyle} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>Passord</label>
            <input style={inputStyle} type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" style={btn("primary")}>Registrer</button>
        </form>
      </div>
    </div>
  );
}
