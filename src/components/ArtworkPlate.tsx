import { useEffect, useRef } from "react";
import type { ArtAsset } from "../config/assets";
import "./artwork-plate.css";

interface ArtworkPlateProps {
  asset: ArtAsset;
  variant?: "plate" | "stamp" | "tile";
  caption?: string;
  showCredit?: boolean;
  onInspect?: (asset: ArtAsset) => void;
  className?: string;
}

/**
 * Shared archival display primitive for Rockstar's 256×144 (and 192×144)
 * promotional thumbnails. Keeps every asset at or near native dimensions inside
 * an intentional mat/frame so nothing ever stretches or turns blurry.
 */
export function ArtworkPlate({
  asset,
  variant = "plate",
  caption,
  showCredit = false,
  onInspect,
  className = "",
}: ArtworkPlateProps) {
  const inner = (
    <>
      <div
        className="art-plate__media"
        style={{
          aspectRatio: asset.aspect,
          maxWidth: `${asset.width}px`,
        }}
      >
        <img
          src={asset.src}
          width={asset.width}
          height={asset.height}
          alt={asset.alt}
          loading="lazy"
          decoding="async"
          style={asset.objectPosition ? { objectPosition: asset.objectPosition } : undefined}
        />
      </div>
      {caption || showCredit ? (
        <figcaption className="art-plate__caption">
          {caption ? <span className="art-plate__title">{caption}</span> : null}
          {showCredit ? <span className="art-plate__credit">{asset.credit}</span> : null}
        </figcaption>
      ) : null}
    </>
  );

  if (onInspect) {
    return (
      <figure className={`art-plate art-plate--${variant} ${className}`.trim()}>
        <button
          type="button"
          className="art-plate__btn"
          onClick={() => onInspect(asset)}
          aria-label={`Inspect ${asset.title} at native ${asset.width} by ${asset.height} resolution`}
        >
          {inner}
          <span className="art-plate__zoom mono" aria-hidden="true">
            NATIVE {asset.width}×{asset.height} ↗
          </span>
        </button>
      </figure>
    );
  }

  return (
    <figure className={`art-plate art-plate--${variant} ${className}`.trim()}>
      {inner}
    </figure>
  );
}

/**
 * Treatment D: Low-opacity atmospheric backdrop behind typography + heavy scrim.
 * Keeps ≥ 7:1 text contrast while lending authentic Leonida mood.
 */
export function GhostBackdrop({
  asset,
  opacity = 0.14,
}: {
  asset: ArtAsset;
  opacity?: number;
}) {
  return (
    <div className="ghost-backdrop" aria-hidden="true">
      <div
        className="ghost-backdrop__img"
        style={{
          backgroundImage: `url(${asset.src})`,
          opacity,
        }}
      />
      <div className="ghost-backdrop__scrim" />
    </div>
  );
}

/**
 * Native-resolution lightbox modal so thumbnails are never enlarged beyond
 * comfortable crispness when a visitor inspects them.
 */
export function AssetLightbox({
  asset,
  onClose,
}: {
  asset: ArtAsset | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!asset) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [asset, onClose]);

  if (!asset) return null;

  return (
    <div
      className="art-lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="art-lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="art-lightbox__panel">
        <div className="art-lightbox__head">
          <span className="label">{asset.id} · NATIVE ARCHIVE PLATE</span>
          <button
            type="button"
            className="art-lightbox__close mono"
            ref={closeRef}
            onClick={onClose}
          >
            CLOSE [ESC]
          </button>
        </div>

        <div className="art-lightbox__stage">
          <img
            src={asset.src}
            width={asset.width}
            height={asset.height}
            alt={asset.alt}
            style={{ width: `${asset.width}px`, height: `${asset.height}px` }}
          />
        </div>

        <h3 className="display display--md art-lightbox__title" id="art-lightbox-title">
          {asset.title}
        </h3>
        <p className="art-lightbox__desc">{asset.alt}.</p>
        <p className="art-lightbox__meta mono">
          {asset.caption} · {asset.credit}
        </p>
      </div>
    </div>
  );
}
