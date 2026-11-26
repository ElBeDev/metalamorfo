"use client";

import { useEffect, useState } from "react";

/** Mobile-only position indicator for the horizontal product gallery (id = scroller id). */
export function GalleryDots({ id, count }: { id: string; count: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const on = () => {
      const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? el.clientWidth;
      setI(Math.min(count - 1, Math.round(el.scrollLeft / (w + 8))));
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [id, count]);
  if (count < 2) return null;
  return (
    <div className="mt-3 flex justify-center gap-1.5 sm:hidden" aria-hidden>
      {Array.from({ length: count }, (_, k) => (
        <span key={k} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-5 bg-tinta" : "w-1.5 bg-black/20"}`} />
      ))}
    </div>
  );
}
