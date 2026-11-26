"use client";

import { useEffect, useRef, useState } from "react";
import { fmt, type Product } from "@/lib/catalog";
import { waLink, SITE } from "@/lib/site";
import { useCart } from "./cart";
import { Chat, Insta } from "./icons";

export function BuyBox({ p }: { p: Product }) {
  const { add, has } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState(false);
  const sold = p.status === "vendido";
  const inCart = has(p.id);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const similar = waLink(`Hola Metal Amorfo, me gustó la pieza "${p.name}" (${p.ig}). ¿Podrían hacer una similar?`);

  return (
    <>
      <div ref={ref} className="flex flex-col gap-3">
        {sold ? (
          <>
            <a href={similar} target="_blank" rel="noopener" className="btn btn--block">Encargar una similar</a>
            <a href={SITE.dm} target="_blank" rel="noopener" className="btn btn--outline btn--block">Preguntar por Instagram</a>
          </>
        ) : (
          <>
            <button onClick={() => add(p.id)} className="btn btn--block">{inCart ? "En tu carrito · ver" : "Agregar al carrito"}</button>
            <a href={similar} target="_blank" rel="noopener" className="btn btn--outline btn--block">Personalizar esta pieza</a>
          </>
        )}
        <div className="mt-1 flex justify-center gap-6 text-[13px] opacity-75">
          <a href={SITE.whatsapp} target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:opacity-100"><Chat size={15} /> WhatsApp</a>
          <a href={p.ig} target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:opacity-100"><Insta size={15} /> Verla en Instagram</a>
        </div>
      </div>

      <div data-on={bar} className={`buybar fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-hueso/95 backdrop-blur transition-transform duration-500 ease-[cubic-bezier(.33,0,0,1)] ${bar ? "translate-y-0" : "translate-y-full"}`}>
        <div className="wrap flex items-center justify-between gap-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
          <div className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-3"><span className="truncate font-display text-lg leading-tight sm:text-xl">{p.name}</span><span className="price text-sm sm:text-base">{fmt(p.price)}</span></div>
          {sold ? <a href={similar} target="_blank" rel="noopener" className="btn min-h-11 shrink-0 px-5 text-xs">Encargar similar</a>
            : <button onClick={() => add(p.id)} className="btn min-h-11 shrink-0 px-5 text-xs">Agregar</button>}
        </div>
      </div>
    </>
  );
}
