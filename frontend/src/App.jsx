import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import { theme, btn } from "./components/ui.jsx";

export default function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: theme.cream, color: theme.text, fontFamily: "DM Sans, sans-serif" }}>
      <Navbar onList={() => setShowModal(true)} />
      <Outlet />

      {showModal && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(30,26,22,0.55)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
        }} onClick={() => setShowModal(false)}>
          <div style={{ background: "white", borderRadius: 24, padding: "2rem", maxWidth: 480, width: "100%" }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0, fontFamily: "Fraunces, serif" }}>Del en ting</h3>
            <p style={{ color: theme.textMuted }}>Dette er en demo-modal. Den kan byttes ut med et komplett skjema senere.</p>
            <button style={btn("outline")} onClick={() => setShowModal(false)}>Lukk</button>
          </div>
        </div>
      )}
    </div>
  );
}
