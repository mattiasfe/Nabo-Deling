import { useState } from "react";
import { theme } from "./ui.jsx";

const INITIALS_COLORS = [
  { bg: "#EBF4E9", color: "#2D5A27" },
  { bg: "#FAEADE", color: "#E8713A" },
  { bg: "#E8EAF6", color: "#3949AB" },
];

function getColor(name = "") {
  return INITIALS_COLORS[name.charCodeAt(0) % INITIALS_COLORS.length];
}

export default function ListingCard({ item, onClick }) {
  const [hovered, setHovered] = useState(false);
  const ownerColor = getColor(item.owner_name);
  const initials = (item.owner_name ?? "?").split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: theme.white,
        borderRadius: 16,
        border: `1px solid ${hovered ? theme.greenMid : theme.creamDark}`,
        overflow: "hidden",
        cursor: "pointer",
        transform: hovered ? "translateY(-3px)" : "none",
        boxShadow: hovered ? "0 12px 32px rgba(45,90,39,0.1)" : "none",
        transition: "all 0.2s",
      }}
    >
      <div style={{
        height: 160,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 54,
        background: item.price_per_day === 0 ? theme.greenPale : theme.cream,
        position: "relative",
      }}>
        {item.emoji}
        <span style={{
          position: "absolute",
          top: 10,
          right: 10,
          background: "white",
          borderRadius: 100,
          padding: "4px 10px",
          fontSize: 11,
          fontWeight: 500,
          color: item.price_per_day === 0 ? theme.accent : theme.green,
          border: `1px solid ${item.price_per_day === 0 ? "#F5C9A8" : theme.greenMid}`,
        }}>
          {item.price_per_day === 0 ? "Gratis" : `kr ${item.price_per_day}/dag`}
        </span>
      </div>
      <div style={{ padding: "1rem 1.1rem 1.1rem" }}>
        <div style={{ fontWeight: 500, fontSize: 15, marginBottom: 4 }}>{item.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: theme.textMuted, marginBottom: 10 }}>
          {item.category}
          {item.total_loans > 0 && <> · {item.total_loans} lån</>}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: ownerColor.bg,
              color: ownerColor.color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              fontWeight: 500,
            }}>
              {initials}
            </div>
            <span style={{ fontSize: 12, color: theme.textMuted, fontWeight: 500 }}>{item.owner_name}</span>
          </div>
          <div style={{ fontFamily: "Fraunces, serif", fontSize: 16, fontWeight: 700, color: theme.green }}>
            {item.price_per_day === 0 ? (
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 13, fontWeight: 500 }}>Gratis</span>
            ) : (
              <>
                kr {item.price_per_day}
                <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: 11, fontWeight: 400, color: theme.textMuted }}>/dag</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
