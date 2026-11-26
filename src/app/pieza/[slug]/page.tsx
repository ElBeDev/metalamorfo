import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fmt, getProduct, media, products, related, stoneSlug, tidy, TYPE_LABEL } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { BuyBox } from "@/components/buy-box";
import { ProductCard } from "@/components/product-card";
import { WishButton } from "@/components/wish-button";
import { GalleryDots } from "@/components/gallery-dots";
import { Hammer, Plus } from "@/components/icons";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/pieza/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: `${TYPE_LABEL[p.type]} de plata .${p.silver} con ${p.stones.join(" y ").toLowerCase()}, hecho a mano.`, openGraph: { title: `${p.name} · Metal Amorfo`, siteName: "Metal Amorfo", locale: "es_MX", type: "website" } };
}

export default async function PiezaPage({ params }: PageProps<"/pieza/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const sold = p.status === "vendido";
  const rel = related(p);
  const sameStone = products.filter((x) => x.id !== p.id && x.stones.includes(p.stones[0])).slice(0, 4);
  const lore = tidy(p.lore);
  const lead = tidy(p.lead);
  const gallery = p.images.length > 1 && p.images.length % 2 ? p.images.slice(0, -1) : p.images;

  const acc: { t: string; body: React.ReactNode; open?: boolean }[] = [
    { t: "Detalles de la pieza", open: true, body: (
      <ul className="space-y-1.5">
        <li><b className="font-medium">Metal:</b> plata ley .{p.silver}</li>
        <li><b className="font-medium">Piedra{p.stones.length > 1 ? "s" : ""}:</b> {p.stones.join(", ")} (natural)</li>
        {p.size && <li><b className="font-medium">Talla:</b> {p.adjustable ? `ajustable ${p.size}` : p.size}</li>}
        {!p.size && p.type === "anillo" && <li><b className="font-medium">Talla:</b> {p.adjustable ? "ajustable" : "a confirmar, se puede ajustar"}</li>}
        {p.techniques.length > 0 && <li><b className="font-medium">Técnicas:</b> {p.techniques.join(", ").toLowerCase()}</li>}
        <li className="whitespace-pre-line pt-2 opacity-80">{lead}</li>
      </ul>) },
    ...(lore ? [{ t: `Sobre la piedra: ${p.stones.join(" y ").toLowerCase()}`, body: <p className="whitespace-pre-line">{lore}</p> }] : []),
    { t: "Envíos y entrega", body: <p>Envío a todo México con guía de rastreo (3 a 6 días hábiles). Cada pieza va en su bolsita de algodón, lista para regalar. También puedes recogerla en ferias y eventos.</p> },
    { t: "Cuidados de la plata", body: <p>Guárdala seca y separada de otras joyas. Evita perfume, cloro y cremas. Límpiala con un paño para plata. El oscuro en los relieves es el pavonado: es intencional, no lo talles.</p> },
    { t: "Guía de tallas", body: <p>Si la talla no te queda, la mayoría de los anillos se pueden ajustar media o una talla. Escríbenos con el diámetro interior de un anillo que uses y te orientamos. <Link className="underline" href="/encargos#tallas">Ver guía</Link></p> },
  ];

  return (
    <>
      <nav className="wrap pt-6 text-[13px] opacity-60" aria-label="Ruta">
        <Link href="/tienda" className="hover:underline">Tienda</Link> / <Link href={`/tienda?tipo=${p.type}`} className="hover:underline">{TYPE_LABEL[p.type]}s</Link> / <span>{p.name}</span>
      </nav>
      <section className="wrap grid grid-cols-1 gap-8 pt-5 pb-16 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
        {/* gallery */}
        <div className="min-w-0">
          <div id="pgal" className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-3 sm:overflow-visible sm:px-0">
            {gallery.map((im, i) => (
              <div key={im.src} className={`relative aspect-[4/5] w-[86vw] shrink-0 snap-center overflow-hidden rounded-[6px] bg-black/5 sm:w-auto ${p.images.length === 1 ? "sm:col-span-2 sm:aspect-[5/5]" : ""}`}>
                {i === 0 && (p.inWhatsappCatalog ? <span className="badge badge--laton">Disponible ahora</span> : sold ? <span className="badge badge--dark">Vendida</span> : <span className="badge"><Hammer size={11} className="mr-1 inline" />Pieza única</span>)}
                <Image src={im.src} alt={i === 0 ? `${p.name}, ${TYPE_LABEL[p.type].toLowerCase()} de plata con ${p.stones.join(" y ").toLowerCase()}` : `${p.name}, vista ${i + 1}`} fill priority={i === 0} sizes="(min-width:1024px) 30vw, 86vw" className="object-cover" />
              </div>
            ))}
          </div>
          <GalleryDots id="pgal" count={gallery.length} />
          {p.images.length === 1 && <p className="mt-3 text-center text-[13px] opacity-50">Pronto más fotos de esta pieza. Pídelas por <a className="underline" href={SITE.dm}>Instagram</a>.</p>}
        </div>

        {/* info */}
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-[1.35rem] uppercase leading-tight"><span className="font-display text-[clamp(2.2rem,3.4vw,3rem)] normal-case leading-none">{p.name}</span><span className="mt-1 block text-base tracking-wider opacity-55">{TYPE_LABEL[p.type]} · Plata .{p.silver}</span></h1>
            <WishButton id={p.id} className="shrink-0 bg-transparent ring-1 ring-black/10" />
          </div>
          <p className="mt-3 flex flex-wrap gap-x-2 text-[15px]">
            {p.stones.map((s) => (<Link key={s} href={`/piedras#${stoneSlug(s)}`} className="underline decoration-black/30 underline-offset-4 hover:decoration-black">{s}</Link>))}
          </p>
          <p className={`price mt-3 text-[1.6rem] ${sold ? "line-through opacity-50" : ""}`}>{fmt(p.price)}</p>
          {!p.priceConfirmed && !sold && <p className="mt-1 text-[13px] opacity-55">Precio de referencia; te lo confirmamos al apartar.</p>}

          <div className="mt-6 flex gap-3 rounded-[6px] border border-black/10 bg-papel p-4 text-[15px]">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-hueso"><Hammer size={18} /></span>
            <p>{p.inWhatsappCatalog ? <><b className="font-medium">Disponible ahora en el taller.</b> Pieza única, hecha a mano por Mandi y lista para enviarse.</> : sold ? <><b className="font-medium">Esta pieza ya encontró dueño.</b> Podemos forjar una similar con otra piedra natural: ninguna será idéntica.</> : <><b className="font-medium">Pieza única, hecha a mano por Mandi.</b> Solo existe una. Te confirmamos disponibilidad y envío al apartarla.</>}</p>
          </div>

          {p.type === "anillo" && (
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-sm"><span>Talla</span><Link href="/encargos#tallas" className="underline">Guía de tallas</Link></div>
              <div className="flex items-center justify-between rounded-[4px] border border-black/15 px-4 py-3 text-[15px]">{p.size ? (p.adjustable ? `Ajustable ${p.size}` : `Talla ${p.size}`) : p.adjustable ? "Ajustable" : "Talla a confirmar por mensaje"}</div>
            </div>
          )}

          <div className="mt-6"><BuyBox p={p} /></div>

          {sameStone.length > 0 && (
            <div className="mt-9">
              <div className="mb-3 flex items-center justify-between">
                <p className="eyebrow">Otras piezas de {p.stones[0].toLowerCase()}</p>
                <Link href={`/tienda?q=${encodeURIComponent(p.stones[0])}`} className="rounded-[3px] border border-black/15 px-2.5 py-1 text-[11px] uppercase">Ver similares</Link>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {sameStone.map((x) => (
                  <Link key={x.id} href={`/pieza/${x.slug}`} className="relative aspect-[4/5] overflow-hidden rounded-[3px]"><Image src={x.images[0].src} alt={x.name} fill sizes="100px" className="object-cover transition-transform duration-500 hover:scale-105" /></Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 border-t border-black/10">
            {acc.map((a) => (
              <details key={a.t} className="acc" open={a.open}>
                <summary className="text-[15px]">{a.t}<span className="ico"><Plus size={11} /></span></summary>
                <div className="body"><div className="pb-5 text-[15px] leading-relaxed opacity-80">{a.body}</div></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* banner */}
      <section className="wrap pb-16">
        <div className="reveal relative isolate overflow-hidden rounded-[10px] bg-tierra text-hueso">
          <Image src={media["mandi-piedras"].src} alt="" fill sizes="100vw" className="-z-10 object-cover object-right opacity-50" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#43392c_35%,rgba(67,57,44,.15))]" />
          <div className="max-w-lg p-8 sm:p-12">
            <h2 className="display h2">Platiquemos antes de decidir</h2>
            <p className="mt-3 text-salvia">Sobre la piedra, la talla o una idea propia. Respondo yo.</p>
            <a href={SITE.dm} target="_blank" rel="noopener" className="btn btn--light mt-7">Escríbeme</a>
          </div>
        </div>
      </section>

      <section className="paper section">
        <div className="wrap">
          <h2 className="display h2 reveal text-center">También te puede gustar</h2>
          <div className="mt-12 grid grid-cols-2 gap-x-3.5 gap-y-10 lg:grid-cols-4">
            {rel.map((x, i) => (<div key={x.id} className="reveal" style={{ ["--d" as string]: `${i * 80}ms` }}><ProductCard p={x} /></div>))}
          </div>
        </div>
      </section>
    </>
  );
}
