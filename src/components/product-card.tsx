import Image from "next/image";
import Link from "next/link";
import { fmt, TYPE_LABEL, type Product } from "@/lib/catalog";
import { WishButton } from "./wish-button";

export function ProductCard({ p, dark = false, sizes = "(min-width:1024px) 25vw, 50vw", priority = false }: { p: Product; dark?: boolean; sizes?: string; priority?: boolean }) {
  const [a, b] = p.images;
  const sold = p.status === "vendido";
  return (
    <article className="card group relative">
      <Link href={`/pieza/${p.slug}`} className="block">
        <div className="card-media">
          {p.inWhatsappCatalog ? <span className="badge badge--laton">Disponible ahora</span> : sold ? <span className="badge badge--dark">Vendida<span className="max-sm:hidden"> · encarga una similar</span></span> : p.featured ? <span className="badge">Pieza única</span> : null}
          <Image src={a.src} alt={`${p.name}: ${TYPE_LABEL[p.type].toLowerCase()} de plata con ${p.stones.join(" y ").toLowerCase()}`} fill sizes={sizes} priority={priority} className={`object-cover ${sold ? "grayscale-[35%]" : ""}`} />
          {b && <Image src={b.src} alt="" fill sizes={sizes} className="alt object-cover" />}
        </div>
      </Link>
      <WishButton id={p.id} className="absolute right-2 top-2 z-10 sm:right-2.5 sm:top-2.5" />
      <div className="mt-2.5 grid grid-cols-1 gap-x-3 sm:mt-3 sm:grid-cols-[1fr_auto]">
        <Link href={`/pieza/${p.slug}`} className="font-display text-[1.2rem] leading-[1.08] sm:col-start-1 sm:row-start-1 sm:text-[clamp(1.25rem,1.6vw,1.6rem)]">{p.name}</Link>
        <p className={`price mt-0.5 text-[14px] sm:col-start-2 sm:row-start-1 sm:mt-0 sm:text-[15px] ${sold ? "line-through opacity-50" : ""}`}>{fmt(p.price)}</p>
        <p className={`mt-1 text-[12px] leading-snug sm:col-start-1 sm:row-start-2 sm:text-[13px] ${dark ? "text-salvia" : "text-black/55"}`}>{p.stones.join(" · ")}<span className="max-sm:hidden"> · Plata .{p.silver}</span></p>
      </div>
    </article>
  );
}
