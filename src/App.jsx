export default function App() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      padding: "2rem",
      fontFamily: "DM Sans, sans-serif",
      background: "#F7F4EE",
      color: "#1E1A16",
    }}>
      <div style={{
        maxWidth: 540,
        background: "white",
        borderRadius: 24,
        padding: "2rem",
        boxShadow: "0 20px 60px rgba(30, 26, 22, 0.08)",
      }}>
        <h1 style={{ fontFamily: "Fraunces, serif", marginBottom: "1rem" }}>Nabodeling</h1>
        <p style={{ lineHeight: 1.7, color: "#7A6E65" }}>
          Velkommen til Nabodeling. Appen er klar til utvikling og viser at rotprosjektet kan bygge uten feil.
        </p>
      </div>
    </main>
  );
}
