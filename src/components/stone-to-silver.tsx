"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Img } from "@/lib/catalog";

type Pair = {
  raw: Img; rawNote: string;
  sketch: Img; sketchNote: string;
  piece: Img; pieceAlt: string;
  from: string; to: string; href: string;
};

/**
 * "De la piedra a la plata": scroll-scrubbed polaroids (raw stone → process → finished piece).
 * Each card starts rotated, offset and transparent and settles as the section crosses the viewport.
 */
export function StoneToSilver({ pairs, sideA, sideB }: { pairs: Pair[]; sideA: Img; sideB: Img }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.querySelectorAll<HTMLElement>("[data-s]").forEach((n) => { n.style.opacity = "1"; n.style.transform = n.dataset.end ?? ""; });
      return;
    }
    let raf = 0;
    const nodes = [...el.querySelectorAll<HTMLElement>("[data-s]")];
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when section top hits bottom of viewport, 1 when section is ~60% scrolled
      const p = Math.min(1, Math.max(0, (vh - r.top) / (r.height * 0.75)));
      for (const n of nodes) {
        const [start, span, x, y, rot, endRot] = n.dataset.s!.split(",").map(Number);
        const t = Math.min(1, Math.max(0, (p - start) / span));
        const e = 1 - Math.pow(1 - t, 3);
        n.style.opacity = String(Math.min(1, e * 1.4));
        n.style.transform = `translate3d(${(1 - e) * x}px, ${(1 - e) * y}px, 0) rotate(${rot + (endRot - rot) * e}deg)`;
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={root} className="dark relative overflow-hidden section">
      {/* side "branches": real photos of plants/stones, masked and drifting in from the edges */}
      <div data-s="0,.45,-260,-40,-14,-6" className="pointer-events-none absolute -left-24 top-10 hidden w-[340px] opacity-0 md:block">
        <Image src={sideA.src} alt="" width={sideA.w} height={sideA.h} className="aspect-[3/4] w-full object-cover [mask-image:radial-gradient(closest-side,#000_55%,transparent)]" />
      </div>
      <div data-s="0,.45,260,-40,14,6" className="pointer-events-none absolute -right-24 top-24 hidden w-[340px] opacity-0 md:block">
        <Image src={sideB.src} alt="" width={sideB.w} height={sideB.h} className="aspect-[3/4] w-full object-cover [mask-image:radial-gradient(closest-side,#000_55%,transparent)]" />
      </div>

      <div className="wrap relative text-center">
        <p className="eyebrow reveal text-salvia">Diseño natural</p>
        <h2 className="display h2 reveal mt-4" style={{ ["--d" as string]: "80ms" }}>De la piedra a la plata</h2>
        <p className="lede reveal mt-5 text-salvia" style={{ ["--d" as string]: "160ms" }}>
          Cada pieza nace de una piedra. La escucho, la dibujo y la forjo a mano, sin inventar una forma que la tierra no haya dibujado.
        </p>
      </div>

      <div className="wrap relative mt-14 grid gap-20 md:mt-20 md:grid-cols-2 md:gap-10">
        {pairs.map((pr, i) => {
          const flip = i % 2 === 1;
          const s = i * 0.12;
          return (
            <div key={pr.href} className="flex flex-col items-center">
              <div className="relative h-[480px] w-full max-w-[540px] sm:h-[560px]">
                <div data-s={`${s},.4,${flip ? 120 : -120},60,${flip ? 14 : -14},${flip ? 5 : -6}`} className="polaroid absolute left-0 top-0 w-[42%] opacity-0">
                  <Image src={pr.raw.src} alt="" width={pr.raw.w} height={pr.raw.h} className="aspect-[4/5] w-full object-cover" />
                </div>
                <div data-s={`${s + 0.08},.4,${flip ? -80 : 80},-60,${flip ? -16 : 16},${flip ? -4 : 7}`} className="polaroid absolute right-0 top-[3%] w-[38%] opacity-0">
                  <Image src={pr.sketch.src} alt="" width={pr.sketch.w} height={pr.sketch.h} className="aspect-square w-full object-cover sepia-[.25]" />
                </div>
                <p data-s={`${s + 0.2},.35,-30,20,-8,-5`} className="hand absolute bottom-[9%] left-0 w-[25%] text-[1.15rem] text-salvia opacity-0 sm:text-[1.3rem]">{pr.rawNote}</p>
                <p data-s={`${s + 0.26},.35,30,20,8,4`} className="hand absolute bottom-[16%] right-0 w-[24%] text-right text-[1.15rem] text-salvia opacity-0 sm:text-[1.3rem]">{pr.sketchNote}</p>
                <div className="absolute bottom-0 left-1/2 w-[48%] -translate-x-1/2">
                  <div data-s={`${s + 0.18},.42,0,120,${flip ? -10 : 10},${flip ? 3 : -3}`} className="polaroid opacity-0">
                    <Image src={pr.piece.src} alt={pr.pieceAlt} width={pr.piece.w} height={pr.piece.h} className="aspect-[4/5] w-full object-cover" />
                  </div>
                </div>
              </div>
              <Link href={pr.href} className="reveal mt-10 flex items-center gap-4 text-[clamp(1.6rem,2.6vw,2.4rem)]">
                <span className="serif-i text-salvia">{pr.from}</span>
                <span className="text-laton">→</span>
                <span className="font-display link-u">{pr.to}</span>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
