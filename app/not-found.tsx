export default function NotFound() {
  return (
    <main style={{ padding: "48px 24px", maxWidth: 560, textAlign: "center" }}>
      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "#a9561a" }}>404 · No carrier</p>
      <h1 style={{ fontFamily: "Newsreader, Georgia, serif", fontWeight: 450, fontSize: 44, lineHeight: 1.1, margin: "12px 0" }}>
        This page does not exist. <br />
        Cette page n’existe pas.
      </h1>
      <p style={{ marginTop: 24, display: "flex", gap: 16, justifyContent: "center" }}>
        <a href="/en" style={{ color: "#121a26" }}>Home (EN)</a>
        <a href="/fr" style={{ color: "#121a26" }}>Accueil (FR)</a>
      </p>
    </main>
  );
}
