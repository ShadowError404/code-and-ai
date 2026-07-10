/**
 * Footer — Shared bottom bar.
 *
 * Responsibilities:
 *  - Displays brand name and copyright notice.
 *  - Receives an optional `tagline` prop so individual pages can
 *    customise the copy without duplicating the layout.
 *
 * Props:
 *  - tagline {string?} — short descriptor rendered after the brand name.
 */
export default function Footer({ tagline }) {
  return (
    <footer className="py-4 bg-light">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <div className="mb-2 mb-md-0">
          <strong>Code &amp; AI</strong>
          {tagline && <span> — {tagline}</span>}
        </div>
        <div className="text-muted small">© 2026 Code &amp; AI. All rights reserved.</div>
      </div>
    </footer>
  )
}
