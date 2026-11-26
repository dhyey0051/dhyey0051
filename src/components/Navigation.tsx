import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { siteContent } from "../config/siteContent";
import "./navigation.css";

const SECTIONS = siteContent.nav.links;

interface NavigationProps {
  activeId: string;
  solid: boolean;
}

/**
 * Premium minimal nav: a wordmark, a live section index, an inline link row on
 * desktop that shows the active section, and a full-screen animated index menu
 * on mobile. One button, one menu, one state machine.
 */
export function Navigation({ activeId, solid }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  const activeIndex = useMemo(() => {
    const i = SECTIONS.findIndex((s) => s.id === activeId);
    return i >= 0 ? SECTIONS[i] : SECTIONS[0];
  }, [activeId]);

  // Lock body scroll and manage focus while the index is open.
  useEffect(() => {
    if (!open) return;

    const body = document.body;
    const prevOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 60);

    return () => {
      body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  // Close the menu if the viewport grows past the desktop nav breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1180px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const go = useCallback((id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        {siteContent.ui.skipToContent}
      </a>

      <header className={`nav${solid || open ? " nav--solid" : ""}${open ? " nav--open" : ""}`}>
        <div className="nav__bar">
          <a
            href="#hero"
            className="nav__mark"
            onClick={(e) => {
              e.preventDefault();
              go("hero");
            }}
          >
            <span className="nav__mark-top">{siteContent.nav.wordmark}</span>
            <span className="nav__mark-sub">{siteContent.nav.wordmarkSub}</span>
          </a>

          <nav className="nav__links" aria-label={siteContent.nav.ariaLabel}>
            {SECTIONS.map((s) => {
              const isActive = s.id === activeId;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`nav__link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(s.id);
                  }}
                >
                  <span className="nav__link-index">{s.index}</span>
                  <span className="nav__link-label">{s.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="nav__right">
            <span className="nav__active" aria-live="polite">
              <span className="nav__active-index">{activeIndex.index}</span>
              <span className="nav__active-label">{activeIndex.label}</span>
            </span>

            <button
              type="button"
              className="nav__toggle"
              ref={toggleRef}
              aria-expanded={open}
              aria-controls="nav-index"
              aria-label={open ? siteContent.nav.closeLabel : siteContent.nav.menuLabel}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="nav__toggle-text">
                {open ? siteContent.nav.closeLabel : siteContent.nav.menuLabel}
              </span>
              <span className={`nav__toggle-glyph${open ? " is-open" : ""}`} aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen index */}
      <div
        className={`nav-index${open ? " is-open" : ""}`}
        id="nav-index"
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <div className="nav-index__panel" ref={panelRef}>
          <div className="nav-index__head">
            <span className="label">{siteContent.nav.menuKicker}</span>
            <span className="label">{siteContent.hero.issue}</span>
          </div>

          <nav aria-label={siteContent.nav.ariaLabel}>
            <ul className="nav-index__list">
              {SECTIONS.map((s, i) => {
                const isActive = s.id === activeId;
                return (
                  <li key={s.id} style={{ "--i": i } as React.CSSProperties}>
                    <a
                      href={`#${s.id}`}
                      ref={i === 0 ? firstLinkRef : undefined}
                      className={`nav-index__link${isActive ? " is-active" : ""}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        go(s.id);
                      }}
                    >
                      <span className="nav-index__num">{s.index}</span>
                      <span className="nav-index__word">{s.label}</span>
                      <span className="nav-index__arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <p className="nav-index__foot">{siteContent.nav.menuFoot}</p>
        </div>
      </div>
    </>
  );
}

export { SECTIONS };
