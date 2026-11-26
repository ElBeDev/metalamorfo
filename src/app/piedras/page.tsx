import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { media, products } from "@/lib/catalog";
import { STONES } from "@/lib/stones";
import { ProductCard } from "@/components/product-card";

export const metadata: Metadata = { title: "Herbario de piedras", description: "Las piedras y minerales naturales con los que trabajamos: ópalo, turquesa, labradorita, jade y más." };

export default function PiedrasPage() {
  return (
    <>
      <section className="dark section text-center max-sm:py-14">
        <div className="wrap">
          <p className="eyebrow reveal text-salvia">Minerales, fósiles y gemas orgánicas</p>
          <h1 className="display h1 reveal mt-4">El herbario de piedras</h1>
          <p className="lede reveal mt-6 text-salvia">Cada piedra trae millones de años de historia geológica. Aquí van sus fichas, contadas como me gusta contarlas, y las piezas que ya nacieron de ellas.</p>
          <div className="reveal mt-10 flex flex-wrap justify-center gap-2">
            {STONES.map((s) => (<a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm hover:bg-white/10"><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: s.color }} />{s.name}</a>))}
          </div>
        </div>
      </section>
      {STONES.map((s, i) => {
        const all = products.filter((p) => p.stones.includes(s.name)).sort((a, b) => (a.status === b.status ? 0 : a.status === "disponible" ? -1 : 1));
        const items = all.slice(0, 4);
        const src = media[s.img]?.src ?? s.img;
        return (
          <section key={s.slug} id={s.slug} className={`scroll-mt-20 py-14 lg:scroll-mt-28 lg:py-20 ${i % 2 ? "paper" : ""}`}>
            <div className="wrap grid grid-cols-[96px_1fr] items-center gap-x-5 gap-y-5 sm:grid-cols-[140px_1fr] lg:grid-cols-[360px_1fr] lg:gap-x-10">
              <div className="reveal lg:row-span-2">
                <div className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-full ring-1 ring-black/10">
                  <Image src={src} alt={s.name} fill sizes="(min-width:1024px) 300px, 140px" className="object-cover" />
                </div>
              </div>
              <div className="lg:self-end">
                <p className="eyebrow reveal flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: s.color }} />{String(i + 1).padStart(2, "0")} · {all.length} piezas</p>
                <h2 className="display h2 reveal mt-2 lg:mt-3">{s.name}</h2>
              </div>
              <div className="col-span-2 lg:col-span-1 lg:col-start-2 lg:self-start">
                <p className="reveal max-w-2xl text-lg opacity-80">{s.note}</p>
                {items.length > 0 && (
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {items.map((p) => (<div key={p.id} className="reveal"><ProductCard p={p} sizes="(min-width:1024px) 15vw, 45vw" /></div>))}
                  </div>
                )}
                <Link href={`/tienda?q=${encodeURIComponent(s.name)}`} className="btn btn--outline reveal mt-8 w-full sm:w-auto">Ver piezas de {s.name.toLowerCase()}</Link>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
