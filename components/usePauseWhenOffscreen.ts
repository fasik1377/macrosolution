"use client";

import { useEffect, type RefObject } from "react";

/**
 * Sets data-paused="true" on the element while it is off-screen (or the tab is hidden),
 * which pauses every CSS animation inside it (see the [data-paused] rule in globals.css).
 * Writes straight to the DOM so it never causes a React re-render.
 */
export function usePauseWhenOffscreen(ref: RefObject<HTMLElement | null>, rootMargin = "200px") {
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        element.dataset.paused = entry.isIntersecting ? "false" : "true";
      },
      { rootMargin },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, rootMargin]);
}
