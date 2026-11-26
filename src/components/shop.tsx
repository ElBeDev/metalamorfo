"use client";

import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { COLLECTIONS, media, products, TYPE_LABEL, type ProductType } from "@/lib/catalog";
import { ProductCard } from "./product-card";
import { useCart } from "./cart";
import { Close } from "./icons";
import { useLockScroll } from "./use-lock-scroll";

const COL_IMG: Record<string, string> = {
  opalos: "/piezas/anillo-galaxia-0.webp", turquesas: "/piezas/anillo-ancho-turquesa-0.webp", verdes: "/piezas/abrazo-del-bosque-0.webp",
  lunares: "/piezas/anillo-labradorita-azul-0.webp", fuego: "/piezas/anillo-granate-gota-0.webp", violetas: "/piezas/anillo-amatista-0.webp", fosiles: "/piezas/anillo-amonite-0.webp",
};

const SORTS = { nuevas: "Más recientes", queridas: "Más queridas", "precio-asc": "Precio: menor a mayor", "precio-desc": "Precio: mayor a menor" } as const;

export function Shop() {
  const sp = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const { wish } = useCart();
  const [filtersOpen, setFiltersOpen] = useState(false);
  useLockScroll(filtersOpen);
  const tipo = sp.get("tipo") as ProductType | null;
  const col = sp.get("coleccion");
  const estado = sp.get("estado") ?? "todas";
  const orden = (sp.get("orden") ?? "nuevas") as keyof typeof SORTS;
  const fav = sp.get("fav") === "1";
  const q = sp.get("q") ?? "";

  const set = (k: string, v: string | null) => {
    const n = new URLSearchParams(sp.toString());
    if (v === null || v === "") n.delete(k); else n.set(k, v);
    router.replace(`${path}${n.size ? `?${n}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    let l = products.filter((p) =>
      (!tipo || p.type === tipo) && (!col || p.collections.includes(col)) &&
      (estado === "todas" || (estado === "ahora" ? p.inWhatsappCatalog : p.status === estado)) && (!fav || wish.includes(p.id)) &&
      (!q || `${p.name} ${p.stones.join(" ")} ${p.lead}`.toLowerCase().includes(q.toLowerCase())));
    const dt = (s: string) => Date.parse(s) || 0;
    l = [...l].sort((a, b) =>
      orden === "queridas" ? (b.likes ?? 0) - (a.likes ?? 0) :
      orden === "precio-asc" ? a.price - b.price :
      orden === "precio-desc" ? b.price - a.price :
      (Number(b.inWhatsappCatalog) - Number(a.inWhatsappCatalog)) || (a.status === b.status ? 0 : a.status === "disponible" ? -1 : 1) || dt(b.date) - dt(a.date));
    return l;
  }, [tipo, col, estado, orden, fav, wish, q]);

  const title = fav ? "Tus favoritas" : tipo ? { anillo: "Anillos", dije: "Dijes y amuletos", brazalete: "Brazaletes", otros: "Piezas especiales" }[tipo] : col ? COLLECTIONS[col]?.name : estado === "vendido" ? "Archivo de piezas" : estado === "ahora" ? "Disponibles ahora" : "Todas las piezas";
  const sub = col ? COLLECTIONS[col]?.blurb : estado === "ahora" ? "Piezas terminadas en el taller, con precio confirmado. Apártala por WhatsApp." : estado === "vendido" ? "Piezas que ya encontraron dueño. ¿Te gusta alguna? Hacemos una similar con otra piedra." : "Anillos, dijes y brazaletes de plata forjados a mano con piedras naturales. Cada una es irrepetible.";

  return (
    <>
      <section className="pt-14 text-center">
        <div className="wrap">
          <h1 className="display h2">{title}</h1>
          <p className="lede mt-4">{sub}</p>
        </div>
        {/* stone circles */}
        <div className="no-scrollbar mt-10 flex gap-5 overflow-x-auto px-[var(--gutter)] pb-2 lg:justify-center">
          {Object.entries(COLLECTIONS).map(([k, c]) => (
            <button key={k} onClick={() => set("coleccion", col === k ? null : k)} className="group w-[104px] shrink-0 text-center sm:w-[128px]">
              <span className={`relative mx-auto block aspect-square w-full overflow-hidden rounded-full ring-1 transition ${col === k ? "ring-2 ring-laton ring-offset-4 ring-offset-hueso" : "ring-black/15"}`}>
                <Image src={COL_IMG[k] ?? media["hero-1"].src} alt="" fill sizes="128px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </span>
              <span className="mt-2.5 block text-[12px] uppercase tracking-[.1em]">{c.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* toolbar */}
      <div className="relative z-20 mt-10 border-y border-black/10 bg-hueso/95 backdrop-blur lg:sticky lg:top-[52px]">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5 py-3">
          <button onClick={() => setFiltersOpen(true)} className="flex items-center gap-2 text-sm uppercase"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 5h16l-6 8v6l-4-2v-4L4 5Z" /></svg>Filtros</button>
          <div className="no-scrollbar order-last flex w-full gap-2 overflow-x-auto sm:order-none sm:w-auto">
            {[["todas", "Todas"], ["ahora", "Disponibles ahora"], ["disponible", "Recientes"], ["vendido", "Archivo"]].map(([k, l]) => (
              <button key={k} onClick={() => set("estado", k === "todas" ? null : k)} className={`shrink-0 rounded-[3px] border px-3 py-1.5 text-[11px] uppercase tracking-wider transition ${estado === k ? "border-musgo bg-musgo text-hueso" : "border-black/15 hover:border-black/40"}`}>{l}</button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm uppercase">
            <span className="hidden sm:inline">Ordenar</span>
            <select value={orden} onChange={(e) => set("orden", e.target.value === "nuevas" ? null : e.target.value)} className="bg-transparent text-base outline-none sm:text-sm">
              {Object.entries(SORTS).map(([k, l]) => (<option key={k} value={k}>{l}</option>))}
            </select>
          </label>
        </div>
      </div>

      <section className="wrap py-10">
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
          <span className="opacity-60">{list.length} piezas</span>
          {[tipo && ["tipo", TYPE_LABEL[tipo]], col && ["coleccion", COLLECTIONS[col]?.name], fav && ["fav", "Favoritas"], q && ["q", `“${q}”`]].filter(Boolean).map((x) => {
            const [k, l] = x as string[];
            return <button key={k} onClick={() => set(k, null)} className="flex items-center gap-1 rounded-full bg-black/5 px-3 py-1">{l}<Close size={12} /></button>;
          })}
        </div>
        {list.length === 0 ? (
          <p className="serif-i py-24 text-center text-2xl">No hay piezas con esos filtros… todavía.</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-10 lg:grid-cols-4">
            {list.map((p, i) => (<div key={p.id} className="reveal" style={{ ["--d" as string]: `${(i % 4) * 70}ms` }}><ProductCard p={p} priority={i < 4} /></div>))}
          </div>
        )}
      </section>

      {/* filter drawer */}
      <div className={`fixed inset-0 z-[75] ${filtersOpen ? "" : "pointer-events-none"}`}>
        <div onClick={() => setFiltersOpen(false)} className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${filtersOpen ? "opacity-100" : "opacity-0"}`} />
        <aside className={`absolute left-0 top-0 flex h-full w-full max-w-sm flex-col bg-hueso p-6 transition-transform duration-500 ease-[cubic-bezier(.33,0,0,1)] ${filtersOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between"><p className="display h3">Filtros</p><button onClick={() => setFiltersOpen(false)} aria-label="Cerrar filtros"><Close /></button></div>
          <input defaultValue={q} onChange={(e) => set("q", e.target.value)} placeholder="Buscar: ópalo, turquesa…" type="search" className="mt-6 border-b border-black/20 bg-transparent py-2 text-base outline-none placeholder:opacity-50" />
          <p className="eyebrow mt-8 mb-3">Tipo de pieza</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(TYPE_LABEL) as ProductType[]).map((t) => (
              <button key={t} onClick={() => set("tipo", tipo === t ? null : t)} className={`rounded-[3px] border px-3 py-1.5 text-sm ${tipo === t ? "border-musgo bg-musgo text-hueso" : "border-black/15"}`}>{TYPE_LABEL[t]}</button>
            ))}
          </div>
          <p className="eyebrow mt-8 mb-3">Familia de piedra</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(COLLECTIONS).map(([k, c]) => (
              <button key={k} onClick={() => set("coleccion", col === k ? null : k)} className={`rounded-[3px] border px-3 py-1.5 text-sm ${col === k ? "border-musgo bg-musgo text-hueso" : "border-black/15"}`}>{c.name}</button>
            ))}
          </div>
          <button onClick={() => setFiltersOpen(false)} className="btn btn--block mt-auto mb-[env(safe-area-inset-bottom)]">Ver {list.length} piezas</button>
        </aside>
      </div>
    </>
  );
}
