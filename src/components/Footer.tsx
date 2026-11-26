import { useRef } from "react";
import { siteContent } from "../config/siteContent";
import { useMagnetic } from "../hooks/usePointer";
import "./footer.css";

/**
 * SECTION 08 — FOOTER
 *
 * The closing statement: giant wordmark, section links, back-to-top, and the
 * mandatory disclaimer set as the loudest legal line on the page rather than
 * the quietest.
 */
export function Footer() {
  const c = siteContent.footer;
  const nav = siteContent.nav;
  const topRef = useMagnetic<HTMLButtonElement>(8, 70);

  const backToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    // Return focus to the document start so keyboard users resume at the top.
    const first = document.querySelector<HTMLElement>(".nav__mark");
    window.setTimeout(() => first?.focus({ preventScroll: true }), reduced ? 0 : 620);
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer__bleed" aria-hidden="true" />
      <div className="wrap footer__inner">
        {/* ── Top row ──────────────────────────────────────────────────── */}
        <div className="footer__top">
          <p className="footer__tagline">{c.tagline}</p>
          <button type="button" className="footer__top-btn" ref={topRef} onClick={backToTop}>
            <span>{c.backToTopLabel}</span>
            <span className="footer__top-arrow" aria-hidden="true">
              ↑
            </span>
          </button>
        </div>

        {/* ── Wordmark ─────────────────────────────────────────────────── */}
        <div className="footer__mark-row">
          <p className="footer__mark display">{c.wordmark}</p>
        </div>

        {/* ── Middle grid ──────────────────────────────────────────────── */}
        <div className="footer__grid">
          <nav className="footer__nav" aria-label={c.navLabel}>
            <span className="label">{c.navLabel}</span>
            <ul>
              {nav.links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(l.id);
                      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                      el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
                    }}
                  >
                    <span className="footer__nav-num mono">{l.index}</span>
                    <span className="footer__nav-label">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__message">
            <span className="label">{c.byline}</span>
            <p>{c.message}</p>
            <p className="footer__built mono">{c.builtLine}</p>
          </div>

          <div className="footer__colophon">
            <span className="label">{c.colophonLabel}</span>
            <ul>
              {c.colophon.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Disclaimer ───────────────────────────────────────────────── */}
        <div className="footer__legal">
          <p className="footer__disclaimer">{c.disclaimer}</p>
          <p className="footer__legal-note">{c.legal}</p>
        </div>

        {/* ── Bottom bar ───────────────────────────────────────────────── */}
        <div className="footer__bottom">
          <span className="footer__copy mono">{c.copyrightLine}</span>
          <span className="footer__end mono">{siteContent.site.edition}</span>
        </div>
      </div>
    </footer>
  );
}
