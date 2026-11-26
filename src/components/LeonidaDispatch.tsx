import { useEffect, useRef, useState } from "react";
import { siteContent } from "../config/siteContent";
import { artAssets } from "../config/assets";
import type { DispatchArticle } from "../config/articles";
import { SectionHeading } from "./SectionHeading";
import { ArtworkPlate } from "./ArtworkPlate";
import "./dispatch.css";

/**
 * SECTION 05 — THE LEONIDA DISPATCH
 *
 * Six research-based articles following the editorial plan, with mounted
 * native-scale official figures, epistemic tags (CONFIRMED / PRESS / ANALYSIS),
 * verified external source links, and an accessible full-article reader dialog.
 */
export function LeonidaDispatch() {
  const c = siteContent.dispatch;
  const articles = c.articles;
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const activeIndex = articles.findIndex((a) => a.id === activeArticleId);
  const activeArticle = activeIndex >= 0 ? articles[activeIndex] : null;

  const openArticle = (id: string, btn: HTMLButtonElement) => {
    openerRef.current = btn;
    setActiveArticleId(id);
  };

  const closeReader = () => {
    setActiveArticleId(null);
    window.setTimeout(() => openerRef.current?.focus(), 40);
  };

  const goAdjacent = (dir: -1 | 1) => {
    if (activeIndex < 0) return;
    const next = articles[(activeIndex + dir + articles.length) % articles.length];
    setActiveArticleId(next.id);
  };

  return (
    <section className="section dispatch" id="dispatch" aria-labelledby="dispatch-title">
      <div className="wrap">
        <SectionHeading
          id="dispatch-title"
          index={c.index}
          kicker={c.kicker}
          headingLines={c.headingLines}
          aside={<p>{c.lead}</p>}
        />

        <div className="dispatch__grid">
          {articles.map((article) => {
            const heroArt = artAssets[article.heroAssetKey];
            return (
              <article className="dispatch__card" key={article.id}>
                <div className="dispatch__card-top">
                  <span className="mono dispatch__cat">
                    {article.number} · {article.category}
                  </span>
                  <span className="mono dispatch__readtime">{article.readTime}</span>
                </div>

                <div className="dispatch__card-media">
                  <ArtworkPlate asset={heroArt} variant="plate" />
                </div>

                <h3 className="display dispatch__card-title">{article.title}</h3>
                <p className="dispatch__card-standfirst">{article.standfirst}</p>

                <div className="dispatch__card-foot">
                  <span className="mono dispatch__date">
                    Updated {article.updated} · {article.sources.length} sources
                  </span>
                  <button
                    type="button"
                    className="btn btn--ghost dispatch__read-btn"
                    onClick={(e) => openArticle(article.id, e.currentTarget)}
                  >
                    <span>{c.openLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeArticle ? (
        <ArticleReaderModal
          article={activeArticle}
          onClose={closeReader}
          onPrev={() => goAdjacent(-1)}
          onNext={() => goAdjacent(1)}
          sourcesHeading={c.sourcesHeading}
          closeLabel={c.closeLabel}
        />
      ) : null}
    </section>
  );
}

function ArticleReaderModal({
  article,
  onClose,
  onPrev,
  onNext,
  sourcesHeading,
  closeLabel,
}: {
  article: DispatchArticle;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  sourcesHeading: string;
  closeLabel: string;
}) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [article.id]);

  const heroArt = artAssets[article.heroAssetKey];

  return (
    <div
      className="dispatch-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dispatch-reader-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dispatch-modal__panel" ref={bodyRef}>
        <header className="dispatch-modal__head">
          <div className="dispatch-modal__meta mono">
            <span>
              DISPATCH {article.number} · {article.category}
            </span>
            <span>
              PUBLISHED {article.published} · UPDATED {article.updated} · {article.readTime}
            </span>
          </div>
          <button
            type="button"
            className="dispatch-modal__close mono"
            ref={closeBtnRef}
            onClick={onClose}
          >
            {closeLabel} [ESC]
          </button>
        </header>

        <div className="dispatch-modal__article">
          <h3 className="display dispatch-modal__title" id="dispatch-reader-title">
            {article.title}
          </h3>
          <p className="dispatch-modal__standfirst">{article.standfirst}</p>

          <div className="dispatch-modal__lead-figure">
            <ArtworkPlate
              asset={heroArt}
              variant="plate"
              caption={article.heroCaption}
              showCredit
            />
          </div>

          {article.sections.map((sec) => {
            const figArt = sec.figure ? artAssets[sec.figure.assetKey] : null;
            return (
              <section className="dispatch-modal__section" key={sec.heading}>
                <div className="dispatch-modal__sec-head">
                  <span className={`dispatch-tag dispatch-tag--${sec.tag.toLowerCase()} mono`}>
                    {sec.tag}
                  </span>
                  <h4 className="dispatch-modal__h4">{sec.heading}</h4>
                </div>

                {sec.paragraphs.map((p, idx) => (
                  <p className="dispatch-modal__p" key={idx}>
                    {p}
                  </p>
                ))}

                {sec.pullQuote ? (
                  <blockquote className="dispatch-modal__quote">{sec.pullQuote}</blockquote>
                ) : null}

                {sec.figure && figArt ? (
                  <div className="dispatch-modal__inline-fig">
                    <ArtworkPlate
                      asset={figArt}
                      variant="plate"
                      caption={sec.figure.caption}
                    />
                  </div>
                ) : null}
              </section>
            );
          })}

          <footer className="dispatch-modal__sources">
            <span className="label">{sourcesHeading}</span>
            <ul>
              {article.sources.map((src) => (
                <li key={src.url + src.title}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer">
                    <span className="mono dispatch-modal__src-outlet">{src.outlet}</span>
                    <span className="dispatch-modal__src-title">{src.title}</span>
                    <span className="mono dispatch-modal__src-date">{src.date} ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </footer>

          <nav className="dispatch-modal__pager" aria-label="Adjacent dispatches">
            <button type="button" className="btn btn--ghost" onClick={onPrev}>
              ← Previous Dispatch
            </button>
            <button type="button" className="btn btn--ghost" onClick={onNext}>
              Next Dispatch →
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
