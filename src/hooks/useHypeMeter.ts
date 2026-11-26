import { useCallback, useEffect, useState } from "react";
import { animationConfig } from "../config/animationConfig";
import { siteContent } from "../config/siteContent";

const STORAGE_KEY = "leonida.hype.v1";

export interface HypeState {
  /** Meter fill, 0–100. */
  meter: number;
  /** Counter values keyed by counter id. */
  counters: Record<string, number>;
  /** Total presses, for flavour text. */
  presses: number;
}

const counters = siteContent.hype.counters;

const INITIAL: HypeState = {
  meter: 0,
  counters: Object.fromEntries(counters.map((c) => [c.id, c.startValue])),
  presses: 0,
};

/** Increment applied to the meter per press — derived from config, not magic. */
const STEP = 100 / 8;

function sanitise(raw: unknown): HypeState {
  if (!raw || typeof raw !== "object") return INITIAL;
  const r = raw as Partial<HypeState>;
  const meter = Math.min(100, Math.max(0, Number(r.meter) || 0));
  const presses = Math.max(0, Math.floor(Number(r.presses) || 0));
  const nextCounters: Record<string, number> = {};
  for (const c of counters) {
    const v = r.counters?.[c.id];
    nextCounters[c.id] = Math.max(c.startValue, Math.floor(Number(v) || c.startValue));
  }
  return { meter, counters: nextCounters, presses };
}

/**
 * Read the stored state synchronously at mount. Doing this in the state
 * initialiser (rather than a hydration effect) means the persist effect can
 * never race ahead of hydration and overwrite saved values with zeroes.
 */
function readStored(): HypeState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return sanitise(JSON.parse(raw));
  } catch {
    /* private mode / blocked storage — start fresh, no error to the user */
  }
  return INITIAL;
}

/**
 * The hype meter's real state: persisted, clamped at 100%, and the actual
 * source of truth for both the dial and the counters.
 */
export function useHypeMeter() {
  const [state, setState] = useState<HypeState>(readStored);
  const [justMaxed, setJustMaxed] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  // Persist on change.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota / blocked storage */
    }
  }, [state]);

  const raise = useCallback(() => {
    setPulseKey((k) => k + 1);
    setState((prev) => {
      const wasMax = prev.meter >= 100;
      const nextMeter = Math.min(100, prev.meter + STEP);
      const nextCounters = { ...prev.counters };
      for (const c of counters) {
        nextCounters[c.id] = (nextCounters[c.id] ?? c.startValue) + c.increment;
      }
      const next: HypeState = {
        meter: nextMeter,
        counters: nextCounters,
        presses: prev.presses + 1,
      };
      if (!wasMax && nextMeter >= 100) {
        // Fire the celebration outside the updater.
        queueMicrotask(() => setJustMaxed(true));
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setPulseKey((k) => k + 1);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setState(INITIAL);
    setJustMaxed(false);
  }, []);

  // Auto-clear the celebration flag.
  useEffect(() => {
    if (!justMaxed) return;
    const t = window.setTimeout(
      () => setJustMaxed(false),
      animationConfig.hype.maxCelebrationDuration * 1000,
    );
    return () => window.clearTimeout(t);
  }, [justMaxed]);

  return {
    ...state,
    isMax: state.meter >= 100,
    justMaxed,
    pulseKey,
    raise,
    reset,
    dismissCelebration: () => setJustMaxed(false),
  };
}
