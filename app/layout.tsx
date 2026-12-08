import type { Metadata } from "next";

/** Root layout, used only by the 404 page: every other page is a pre-rendered document (app/[lang]/[[...slug]]/route.ts). */
export const metadata: Metadata = { title: "Page not found · El Mahdi Kechbal", robots: { index: false } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#f4f1ea", color: "#121a26", font: "17px/1.6 Archivo, system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
