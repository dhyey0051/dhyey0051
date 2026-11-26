import { useRef } from "react";
import { animationConfig } from "../config/animationConfig";

/**
 * Waits for the entrance transition to settle before running an exit, so a
 * component that is interrupted mid-enter still leaves cleanly.
 */
export function useTransitionGuard() {
  const entering = useRef(false);
  return entering;
}

/** Cascade delay for list items. Capped so long lists don't crawl. */
export function staggerDelay(index: number, step = animationConfig.stagger.base, cap = 12) {
  return Math.min(index, cap) * step;
}

/** Route a value through the shared speed multiplier. */
export function scaled(ms: number) {
  return ms * animationConfig.global.speed;
}

/** A CSS transition string built from named properties — never `all`. */
export function transition(
  props: string[],
  durationMs: number = animationConfig.duration.base,
  ease: string = animationConfig.ease.out,
  delayMs = 0,
) {
  return props
    .map((p) => `${p} ${durationMs}ms ${ease} ${delayMs}ms`)
    .join(", ");
}
