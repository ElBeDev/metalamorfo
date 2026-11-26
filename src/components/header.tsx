"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./cart";
import { Bag, Chat, Chev, Close, Gem, Heart, Menu, Search } from "./icons";
import { SITE } from "@/lib/site";
import { useLockScroll } from "./use-lock-scroll";

const NAV = [
  { href: "/tienda", label: "Todas las piezas" },
  { href: "/tienda?tipo=anillo", label: "Anillos" },
  { href: "/tienda?tipo=dije", label: "Dijes y amuletos" },
  { href: "/tienda?tipo=brazalete", label: "Brazaletes" },
  { href: "/piedras", label: "Herbario de piedras" },
  { href: "/encargos", label: "Encargos" },
  { href: "/nosotros", label: "Nosotros" },
];

const NEWS = [
  "Cada pieza es única: hecha a mano en plata .950",
  "Encargos personalizados: elige tu piedra y tu talla",
  "Envíos a todo México",
];

function Announcement() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % NEWS.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="dark relative z-50 flex h-9 items-center justify-center gap-4 px-4 text-[13px]">
      <button aria-label="Anterior" onClick={() => setI((i + NEWS.length - 1) % NEWS.length)} className="opacity-60 hover:opacity-100"><Chev size={14} dir="l" /></button>
      <div className="relative h-5 w-[min(80vw,420px)] overflow-hidden text-center">
        {NEWS.map((n, k) => (
          <p key={n} className={`absolute inset-0 truncate transition-all duration-700 ease-[cubic-bezier(.33,0,0,1)] ${k === i ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>{n}</p>
        ))}
      </div>
      <button aria-label="Siguiente" onClick={() => setI((i + 1) % NEWS.length)} className="opacity-60 hover:opacity-100"><Chev size={14} /></button>
    </div>
  );
}

export function Header() {
  const { items, setOpen, wish } = useCart();
  const [compact, setCompact] = useState(false);
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  useLockScroll(menu);
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const on = () => setCompact(window.scrollY > 140);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const icons = (
    <div className="-mr-2 flex items-center sm:mr-0 sm:gap-3">
      <Link href="/tienda" aria-label="Buscar" className="flex items-center gap-2 p-2"><Search /><span className={`hidden uppercase lg:inline ${compact ? "lg:hidden" : ""}`}>Buscar</span></Link>
      <Link href="/tienda?fav=1" aria-label="Favoritos" className="relative p-2"><Heart />{wish.length > 0 && <Dot n={wish.length} />}</Link>
      <button onClick={() => setOpen(true)} aria-label="Carrito" className="relative p-2"><Bag />{items.length > 0 && <Dot n={items.length} />}</button>
    </div>
  );
  return (
    <>
      <Announcement />
      <header className="sticky top-0 z-40 border-b border-black/5 bg-hueso/95 backdrop-blur">
        {/* row 1: utilities + logo */}
        <div className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.33,0,0,1)] grid-rows-[1fr] ${compact ? "lg:grid-rows-[0fr]" : ""}`}>
          <div className="min-h-0">
            <div className={`wrap grid grid-cols-[1fr_auto_1fr] items-center transition-[padding] duration-500 ${compact ? "py-2 lg:py-4" : "py-3.5 lg:py-4"}`}>
              <div className="flex items-center gap-5 text-[14px] uppercase">
                <button className="-ml-2 p-2 lg:hidden" aria-label="Menú" onClick={() => setMenu(true)}><Menu /></button>
                <a href={SITE.dm} target="_blank" rel="noopener" className="hidden items-center gap-1.5 lg:flex"><Chat size={16} />Escríbenos</a>
                <Link href="/encargos" className="hidden items-center gap-1.5 lg:flex"><Gem size={16} />Cotiza tu pieza</Link>
              </div>
              <Link href="/" className="text-center leading-none" aria-label="Metal Amorfo, inicio">
                <span className={`block text-[10px] tracking-[.18em] text-black/55 uppercase ${compact ? "max-lg:hidden" : ""}`}>México · Hecho a mano</span>
                <span className={`display mt-1 block leading-[.9] transition-all duration-500 sm:text-[38px] ${compact ? "text-[24px] max-lg:mt-0" : "text-[28px]"}`}>Metal Amorfo</span>
                <span className={`mt-1 block text-[10px] font-semibold tracking-[.2em] uppercase ${compact ? "max-lg:hidden" : ""}`}>Joyería en plata</span>
              </Link>
              <div className="flex justify-end">{icons}</div>
            </div>
          </div>
        </div>
        {/* row 2: nav */}
        <div className="wrap hidden items-center justify-between border-t border-black/5 lg:flex">
          <div className={`w-44 whitespace-nowrap transition-opacity ${compact ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <Link href="/" className="display text-xl">Metal Amorfo</Link>
          </div>
          <nav className="flex justify-center gap-7 py-3.5 text-[15px] uppercase">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:scale-x-100 ${path === n.href ? "after:scale-x-100" : ""}`}>{n.label}</Link>
            ))}
          </nav>
          <div className={`flex w-44 justify-end transition-opacity ${compact ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <button onClick={() => setOpen(true)} aria-label="Carrito" className="relative p-2"><Bag />{items.length > 0 && <Dot n={items.length} />}</button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div className={`fixed inset-0 z-[70] lg:hidden ${menu ? "" : "pointer-events-none"}`}>
        <div onClick={() => setMenu(false)} className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${menu ? "opacity-100" : "opacity-0"}`} />
        <aside className={`dark absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col p-6 transition-transform duration-500 ease-[cubic-bezier(.33,0,0,1)] ${menu ? "translate-x-0" : "-translate-x-full"}`}>
          <button onClick={() => setMenu(false)} aria-label="Cerrar menú" className="self-end p-2"><Close /></button>
          <nav className="mt-6 flex flex-col overflow-y-auto">
            {NAV.map((n, i) => (
              <Link key={n.href} href={n.href} style={{ transitionDelay: `${menu ? 120 + i * 50 : 0}ms` }} className={`display border-b border-white/10 py-3 text-3xl transition-all duration-500 ${menu ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}>{n.label}</Link>
            ))}
          </nav>
          <a href={SITE.dm} target="_blank" rel="noopener" className="btn btn--light mt-auto mb-[env(safe-area-inset-bottom)]">Escríbenos por Instagram</a>
        </aside>
      </div>
    </>
  );
}

const Dot = ({ n }: { n: number }) => (
  <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-laton px-1 text-[10px] font-semibold text-white">{n}</span>
);
