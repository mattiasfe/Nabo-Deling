import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { theme, btn } from "./ui.jsx";

export default function Navbar({ onList }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkStyle = ({ isActive }) => ({
    background: "none",
    border: "none",
    fontFamily: "DM Sans, sans-serif",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    textDecoration: "none",
    color: isActive ? theme.text : theme.textMuted,
    transition: "color 0.2s",
  });

  return (
    <nav
      style={{
        background: theme.white,
        borderBottom: `1px solid ${theme.creamDark}`,
        padding: "0 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        onClick={() => navigate("/")}
        style={{
          fontFamily: "Fraunces, serif",
          fontSize: 22,
          fontWeight: 700,
          color: theme.green,
          display: "flex",
          alignItems: "center",
          gap: 8,
          cursor: "pointer",
        }}
      >
        🌿 Nabodeling
      </div>

      <div style={{ display: "flex", gap: "2rem" }}>
        <NavLink to="/" end style={linkStyle}>
          Utforsk
        </NavLink>
        {user && (
          <NavLink to="/mine" style={linkStyle}>
            Mine ting
          </NavLink>
        )}
        {user && (
          <NavLink to="/meldinger" style={linkStyle}>
            Meldinger
          </NavLink>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {user ? (
          <>
            <button onClick={onList} style={btn("primary")}>+ Del en ting</button>
            <div
              title="Logg ut"
              onClick={logout}
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: theme.greenPale,
                border: `2px solid ${theme.greenMid}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: 500,
                color: theme.green,
                cursor: "pointer",
              }}
            >
              {user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
            </div>
          </>
        ) : (
          <>
            <NavLink to="/logg-inn" style={{ ...btn("outline"), textDecoration: "none" }}>
              Logg inn
            </NavLink>
            <NavLink to="/registrer" style={{ ...btn("primary"), textDecoration: "none" }}>
              Registrer
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
