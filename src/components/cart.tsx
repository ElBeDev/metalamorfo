"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { fmt, products } from "@/lib/catalog";
import { waLink } from "@/lib/site";
import { Close } from "./icons";
import { useLockScroll } from "./use-lock-scroll";

type Ctx = {
  items: number[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: number) => void;
  remove: (id: number) => void;
  has: (id: number) => boolean;
  wish: number[];
  toggleWish: (id: number) => void;
};
const CartCtx = createContext<Ctx | null>(null);
export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside provider");
  return c;
};

const read = (k: string): number[] => {
  try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch { return []; }
};
const write = (k: string, v: number[]) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<number[]>([]);
  const [wish, setWish] = useState<number[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => { setItems(read("ma-cart")); setWish(read("ma-wish")); }, []);
  const add = useCallback((id: number) => {
    setItems((s) => { const n = s.includes(id) ? s : [...s, id]; write("ma-cart", n); return n; });
    setOpen(true);
  }, []);
  const remove = useCallback((id: number) => {
    setItems((s) => { const n = s.filter((x) => x !== id); write("ma-cart", n); return n; });
  }, []);
  const toggleWish = useCallback((id: number) => {
    setWish((s) => { const n = s.includes(id) ? s.filter((x) => x !== id) : [...s, id]; write("ma-wish", n); return n; });
  }, []);
  const value = useMemo(() => ({ items, open, setOpen, add, remove, has: (id: number) => items.includes(id), wish, toggleWish }), [items, open, add, remove, wish, toggleWish]);
  return (
    <CartCtx.Provider value={value}>
      {children}
      <CartDrawer />
    </CartCtx.Provider>
  );
}

function CartDrawer() {
  const { items, open, setOpen, remove } = useCart();
  const list = items.map((id) => products.find((p) => p.id === id)!).filter(Boolean);
  const total = list.reduce((a, p) => a + p.price, 0);
  useLockScroll(open);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [setOpen]);
  const msg = `Hola Metal Amorfo, me interesan estas piezas:\n${list.map((p) => `• ${p.name} (${fmt(p.price)})`).join("\n")}\nTotal: ${fmt(total)}`;
  return (
    <div aria-hidden={!open} className={`fixed inset-0 z-[80] ${open ? "" : "pointer-events-none"}`}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside role="dialog" aria-label="Carrito" className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-hueso transition-transform duration-500 ease-[cubic-bezier(.33,0,0,1)] ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
          <p className="display h3">Tu carrito</p>
          <button onClick={() => setOpen(false)} aria-label="Cerrar carrito" className="p-2"><Close /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-6">
          {list.length === 0 ? (
            <div className="py-16 text-center">
              <p className="serif-i text-2xl">Aún no eliges una pieza.</p>
              <Link href="/tienda" onClick={() => setOpen(false)} className="btn mt-8">Ver piezas</Link>
            </div>
          ) : (
            <ul className="divide-y divide-black/10">
              {list.map((p) => (
                <li key={p.id} className="flex gap-4 py-5">
                  <Image src={p.images[0].src} alt={p.name} width={88} height={110} className="h-[110px] w-[88px] object-cover" />
                  <div className="flex flex-1 flex-col">
                    <Link href={`/pieza/${p.slug}`} onClick={() => setOpen(false)} className="font-display text-xl leading-tight">{p.name}</Link>
                    <span className="text-sm opacity-60">{p.stones.join(", ")} · Plata .{p.silver}</span>
                    <span className="price mt-1">{fmt(p.price)}</span>
                    <button onClick={() => remove(p.id)} className="mt-auto self-start text-sm underline opacity-60 hover:opacity-100">Quitar</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {list.length > 0 && (
          <div className="border-t border-black/10 px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <div className="mb-1 flex justify-between text-lg"><span>Subtotal</span><span className="price">{fmt(total)}</span></div>
            <p className="mb-5 text-sm opacity-60">Cada pieza es única. Confirmamos disponibilidad, envío y pago por mensaje.</p>
            <a href={waLink(msg)} target="_blank" rel="noopener" className="btn btn--block">Apartar por WhatsApp</a>
          </div>
        )}
      </aside>
    </div>
  );
}
