"use client";

// Last resort when even the site layout fails. It replaces the whole document, so it carries its own tags and
// inline styles (the site stylesheet is not available here).
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  void error;
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f8fafc", color: "#0f172a" }}>
        <main style={{ maxWidth: 520, margin: "0 auto", padding: "4rem 1rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.75rem", margin: 0 }}>Something went wrong on our side</h1>
          <p style={{ color: "#475569" }}>Please try again in a moment.</p>
          <button
            onClick={() => retry()}
            style={{ background: "#4f46e5", color: "#fff", border: 0, borderRadius: 8, padding: "0.6rem 1.25rem", fontWeight: 600, cursor: "pointer" }}
          >
            Try again
          </button>
          <p style={{ marginTop: "1.5rem" }}>
            {/* A full page load on purpose: client-side navigation may not work while the app is broken. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ color: "#4f46e5" }}>Go to the home page</a>
          </p>
        </main>
      </body>
    </html>
  );
}
