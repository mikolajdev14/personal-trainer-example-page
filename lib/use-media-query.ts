"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Reads a media query as an external store, so there is no state-in-effect
 * cascade and the listener is always torn down.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onStoreChange);
      return () => list.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [
    query,
  ]);

  // The server cannot know the viewport, so features gated on this start off.
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
