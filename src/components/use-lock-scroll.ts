"use client";

import { useEffect } from "react";

/** Prevents the page behind an open drawer from scrolling (iOS-safe enough for drawers). */
export function useLockScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = overflow; };
  }, [locked]);
}
