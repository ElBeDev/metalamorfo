import Image from "next/image";
import Link from "next/link";
import { availableNow, fmt, media, products, type Product } from "@/lib/catalog";
import { STONES, stoneCount } from "@/lib/stones";
import { SITE } from "@/lib/site";
import { ProductCard } from "@/components/product-card";
import { StoneToSilver } from "@/components/stone-to-silver";
import { Faq } from "@/components/faq";
import { Chat } from "@/components/icons";

const P = (slug: string) => products.find((p) => p.slug === slug)!;
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

const FORMS: { title: string; blurb: string; pick: (p: Product) => boolean; hero: string; href: string }[] = [
  { title: "Sencillos", blurb: "Aro liso y una piedra", pick: (p) => p.type === "anillo" && /sencill|liso|gotita|delicado|sutil/i.test(p.lead + p.name), hero: "anillo-gotita-de-opalo", href: "/tienda?tipo=anillo" },
  { title: "Con detalle", blurb: "Alambre, bolitas, pavonado", pick: (p) => p.type === "anillo" && p.techniques.length >= 2, hero: "anillo-turquesa-entorchado", href: "/tienda?tipo=anillo" },
  { title: "Anchos y escultóricos", blurb: "Lámina, hojas, fundición", pick: (p) => p.type === "anillo" && /ancho|lámina|hojitas|amonite/i.test(p.lead + p.name), hero: "anillo-ancho-turquesa", href: "/tienda?tipo=anillo" },
  { title: "Dijes y amuletos", blurb: "Una, dos o tres piedras", pick: (p) => p.type === "dije", hero: "amuleto-tres-piedras", href: "/tienda?tipo=dije" },
];

export default function Home() {
  const ready = availableNow();
  const dijes = ["dije-obsidiana-y-granate", "amuleto-tres-piedras", "dije-opalo-y-musgo", "dije-moldavita"].map(P);
  const hands = ["abrazo-del-bosque", "anillo-labradorita-azul", "anillo-prehnita-y-turmalina", "anillo-jade-de-guatemala", "anillo-turquesa-pavonado", "anillo-ancho-piedra-luna"].map(P);

  return (
    <>
      {/* 1 — HERO */}
      <section className="relative isolate flex min-h-[calc(100svh-120px)] items-end overflow-hidden bg-musgo sm:min-h-[calc(100svh-150px)]">
        <Image src={media["hero-1"].src} alt="Anillo de plata con ópalo sobre roca volcánica" fill priority sizes="100vw" className="kenburns -z-10 object-cover object-[50%_28%] sm:object-center" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(47,53,41,0)_30%,rgba(47,53,41,.6)_58%,#2f3529_100%)] sm:bg-[linear-gradient(180deg,rgba(47,53,41,0)_35%,rgba(47,53,41,.55)_65%,#2f3529_100%)]" />
        <div className="wrap pb-16 text-center text-hueso sm:pb-20">
          <p className="eyebrow hero-in text-salvia max-sm:hidden" style={d(100)}>Joyería en plata .950 · Hecha a mano</p>
          <h1 className="display h1 hero-in mx-auto mt-5 max-w-5xl" style={d(250)}>Un tributo a la belleza indómita de la naturaleza</h1>
          <div className="hero-in mt-9 flex flex-wrap justify-center gap-3" style={d(450)}>
            <Link href="/tienda" className="btn btn--light w-full max-w-xs sm:w-auto sm:min-w-64">Ver piezas únicas</Link>
          </div>
        </div>
      </section>

      {/* 2 — DE LA PIEDRA A LA PLATA */}
      <StoneToSilver
        sideA={media["turquesa-lote"]}
        sideB={media["trapiche"]}
        pairs={[
          { raw: media["turquesas"], rawNote: "Turquesa: agua, cobre y millones de años", sketch: media["boceto"], sketchNote: "primero, el boceto", piece: P("anillo-ancho-turquesa").images[0], pieceAlt: "Anillo ancho de plata con turquesa", from: "Turquesa", to: "Anillo Ancho", href: "/pieza/anillo-ancho-turquesa" },
          { raw: media["opalos-mano"], rawNote: "ópalos con cantera, recién llegados", sketch: media["taller-mesa"], sketchNote: "la plata en el banco", piece: P("anillo-galaxia").images[0], pieceAlt: "Anillo de plata con ópalo de cantera", from: "Ópalo", to: "Anillo Galaxia", href: "/pieza/anillo-galaxia" },
        ]}
      />

      {/* 3 — CUATRO FORMAS DE LA PLATA */}
      <section className="paper section">
        <div className="wrap text-center">
          <h2 className="display h2 reveal">Cuatro formas de la plata</h2>
          <p className="lede reveal mt-4" style={d(80)}>Todo se hace a mano. Entre más metal trabajado, más horas de banco.</p>
        </div>
        <div className="no-scrollbar mx-auto mt-10 flex max-w-[var(--maxw)] snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible lg:grid-cols-4">
          {FORMS.map((f, i) => {
            const items = products.filter(f.pick);
            const h = P(f.hero);
            const dark = i % 2 === 1;
            return (
              <Link key={f.title} href={f.href} className={`reveal group relative flex aspect-[3/4.2] w-[76vw] shrink-0 snap-start flex-col overflow-hidden rounded-[6px] sm:w-auto ${dark ? "bg-musgo-2 text-hueso" : "bg-hueso"}`} style={d(i * 90)}>
                <p className="display z-10 p-5 text-[1.9rem] normal-case leading-none">{f.title}</p>
                <div className="absolute inset-0">
                  <Image src={h.images[0].src} alt="" fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.33,0,0,1)] group-hover:scale-105" />
                  <div className={`absolute inset-0 ${dark ? "bg-[linear-gradient(180deg,rgba(38,43,33,.85),transparent_30%,transparent_60%,rgba(38,43,33,.95))]" : "bg-[linear-gradient(180deg,rgba(237,235,224,.9),transparent_30%,transparent_60%,rgba(237,235,224,.97))]"}`} />
                </div>
                <div className="z-10 mt-auto p-5">
                  <div className="mb-3 flex items-center gap-1.5">
                    {items.slice(0, 3).map((x) => (
                      <span key={x.id} className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-black/10"><Image src={x.images[0].src} alt="" fill sizes="36px" className="object-cover" /></span>
                    ))}
                    <span className="ml-1 text-xs opacity-70">+{Math.max(0, items.length - 3)} piezas</span>
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="font-medium">{f.blurb}</p>
                      <p className="text-sm opacity-70">desde {fmt(Math.min(...items.map((x) => x.price)))}</p>
                    </div>
                    <span className={`btn ${dark ? "btn--light" : ""} min-h-10 px-4 text-xs`}>Ver todas</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4 — TU PIEZA, HECHA PARA TI */}
      <section className="section">
        <div className="wrap text-center">
          <h2 className="display h2 reveal">Tu pieza, hecha para ti</h2>
          <p className="lede reveal mt-4" style={d(80)}>Elige una piedra del taller, cuéntame tu idea y la forjamos a tu medida. Te mando fotos del proceso.</p>
        </div>
        <div className="no-scrollbar mx-auto mt-10 flex max-w-[var(--maxw)] snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 md:mt-12 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible">
          {[
            { n: "1. Elige la piedra", t: "Ópalo, turquesa, jade, labradorita… natural y única.", img: media["opalos-disp"] },
            { n: "2. Elige el diseño", t: "Sencillo, con detalles, ancho o dije. Y tu talla.", img: media["boceto"] },
            { n: "3. La forjo a mano", t: "Fundición, alambre y pavonado. De 1 a 4 semanas.", img: media["fundicion"] },
          ].map((s, i) => (
            <div key={s.n} className="reveal w-[78vw] shrink-0 snap-start rounded-[10px] bg-papel p-5 text-center sm:p-6 md:w-auto" style={d(i * 100)}>
              <p className="display text-[1.75rem] normal-case">{s.n}</p>
              <p className="mt-1 text-[15px] opacity-70">{s.t}</p>
              <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-[6px]"><Image src={s.img.src} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" /></div>
            </div>
          ))}
        </div>
        <div className="wrap mt-10 text-center"><Link href="/encargos" className="btn reveal w-full max-w-xs">Cotiza tu pieza</Link></div>
      </section>

      {/* 5 — LISTAS PARA LLEVARSE (catálogo real de WhatsApp) */}
      <section className="paper section">
        <div className="wrap text-center">
          <p className="eyebrow reveal">Disponibles hoy en el taller</p>
          <h2 className="display h2 reveal mt-3" style={d(60)}>Listas para llevarse</h2>
          <p className="lede reveal mt-4" style={d(120)}>Piezas terminadas, con su precio. Apártala y te la enviamos.</p>
        </div>
        <div className="wrap mt-12 grid grid-cols-2 gap-x-3.5 gap-y-10 lg:grid-cols-3 lg:gap-x-5">
          {ready.map((p, i) => (<div key={p.id} className="reveal" style={d((i % 3) * 80)}><ProductCard p={p} sizes="(min-width:1024px) 33vw, 50vw" /></div>))}
        </div>
        <div className="wrap mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/tienda?estado=ahora" className="btn w-full max-w-xs sm:w-auto sm:min-w-72">Ver disponibles</Link>
          <a href={SITE.catalog} target="_blank" rel="noopener" className="btn btn--outline w-full max-w-xs sm:w-auto">Catálogo en WhatsApp</a>
        </div>
      </section>

      {/* 6 — DIJES Y AMULETOS */}
      <section className="dark section">
        <div className="wrap text-center">
          <h2 className="display h2 reveal">Dijes y amuletos</h2>
          <p className="lede reveal mt-4 text-salvia" style={d(80)}>Las mismas piedras, ahora para llevar cerca del corazón.</p>
        </div>
        <div className="wrap mt-12 grid grid-cols-2 items-start gap-x-3.5 gap-y-10 lg:grid-cols-4">
          {dijes.map((p, i) => (<div key={p.id} className={`reveal ${i % 2 ? "lg:mt-10" : ""}`} style={d(i * 80)}><ProductCard p={p} dark /></div>))}
        </div>
        <div className="mt-12 text-center"><Link href="/tienda?tipo=dije" className="btn btn--light w-full max-w-xs sm:w-auto sm:min-w-72">Ver dijes</Link></div>
      </section>

      {/* 7 — HERBARIO DE PIEDRAS */}
      <section className="paper section">
        <div className="wrap text-center">
          <p className="eyebrow reveal">Nuestras piedras · {STONES.length} variedades</p>
          <h2 className="display h2 reveal mt-3" style={d(60)}>El herbario de piedras</h2>
          <p className="lede reveal mt-4" style={d(120)}>Minerales naturales, fósiles y gemas orgánicas. Cada una con su historia geológica, y cada historia termina en plata.</p>
        </div>
        <div className="no-scrollbar mx-auto mt-10 flex max-w-[var(--maxw)] snap-x gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 sm:mt-12 sm:grid sm:grid-cols-5 sm:gap-x-4 sm:gap-y-8 sm:overflow-visible lg:grid-cols-7">
          {STONES.map((s, i) => {
            const src = media[s.img]?.src ?? s.img;
            return (
              <Link key={s.slug} href={`/piedras#${s.slug}`} className="reveal group w-[92px] shrink-0 snap-start text-center sm:w-auto" style={d((i % 7) * 50)}>
                <span className="relative mx-auto block aspect-square w-full max-w-[120px] overflow-hidden rounded-full ring-1 ring-black/10">
                  <Image src={src} alt={s.name} fill sizes="120px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span className="mt-2.5 block text-[13px]">{s.name}</span>
                <span className="block text-[11px] opacity-50">{stoneCount(s.name)} piezas</span>
              </Link>
            );
          })}
        </div>
        <div className="mt-12 text-center"><Link href="/piedras" className="btn w-full max-w-xs sm:w-auto sm:min-w-72">Conoce las piedras</Link></div>
      </section>

      {/* 8 — DETRÁS DE METAL AMORFO */}
      <section className="dark relative overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="wrap flex flex-col justify-center py-14 md:py-28 md:pl-[max(var(--gutter),calc((100vw-var(--maxw))/2+var(--gutter)))] md:pr-16">
            <p className="eyebrow reveal text-salvia">Inspirada en la naturaleza · Taller propio · México</p>
            <h2 className="display h2 reveal mt-4" style={d(60)}>Detrás de Metal Amorfo</h2>
            <p className="reveal mt-6 text-salvia" style={d(120)}>Soy Mandi. Desde la secundaria amo la plata, y las piedras siempre me siguieron los pasos. En 2022 tomé mi primera clase de joyería y desde entonces no he parado: hoy forjo cada pieza en mi propio taller.</p>
            <blockquote className="serif-i reveal mt-8 max-w-md text-[1.6rem] leading-snug" style={d(180)}>“En el arte no hay excesos: cada pieza es diferente, hay alma, intención e inspiración.”</blockquote>
            <div className="reveal mt-10 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 sm:gap-4" style={d(240)}>
              {[["Hecho a mano", "en mi taller"], ["Plata .950", "y .925"], ["Piezas únicas", "piedras naturales"]].map(([a, b]) => (
                <div key={a}><p className="font-display text-xl leading-tight">{a}</p><p className="text-xs text-salvia">{b}</p></div>
              ))}
            </div>
            <Link href="/nosotros" className="btn btn--light reveal mt-10 w-full sm:w-auto sm:self-start" style={d(300)}>Conoce la historia</Link>
          </div>
          <div className="relative order-first aspect-[4/5] max-h-[70svh] w-full md:order-none md:aspect-auto md:max-h-none md:min-h-[60vh]">
            <Image src={media["mandi-piedras"].src} alt="Mandi frente a su colección de piedras" fill sizes="(min-width:768px) 50vw, 100vw" className="reveal-img object-cover" />
            <div className="absolute inset-y-0 left-0 hidden w-40 bg-gradient-to-r from-musgo to-transparent md:block" />
          </div>
        </div>
      </section>

      {/* 9 — PLATIQUEMOS */}
      <section className="section pb-0">
        <div className="wrap">
          <div className="reveal relative isolate overflow-hidden rounded-[10px] bg-tierra text-hueso">
            <Image src={media["fundicion"].src} alt="" fill sizes="100vw" className="-z-10 object-cover object-right opacity-60" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#43392c_30%,rgba(67,57,44,.2))]" />
            <div className="max-w-xl p-6 sm:p-14">
              <p className="eyebrow flex items-center gap-2 text-salvia"><Chat size={16} /> Sin compromiso · Respondo yo</p>
              <h2 className="display h2 mt-4">Platiquemos antes de decidir</h2>
              <p className="mt-4 text-salvia">Una conversación real sobre piedras, tallas y diseños, o sobre esa idea que traes en la cabeza.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={SITE.dm} target="_blank" rel="noopener" className="btn btn--light">Escríbeme por Instagram</a>
                <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn btn--outline">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 — EN MANOS DE QUIEN LAS ELIGE */}
      <section className="section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display h2 reveal">En manos de quien las elige</h2>
              <p className="reveal mt-3 opacity-70" style={d(80)}>Así se ven puestas. Síguenos en <a className="link-u" href={SITE.instagram} target="_blank" rel="noopener">@metal_amorfo</a></p>
            </div>
          </div>
          <div className="no-scrollbar mt-10 flex snap-x gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-6">
            {hands.map((p, i) => (
              <Link key={p.id} href={`/pieza/${p.slug}`} className="reveal group relative aspect-square w-[42vw] shrink-0 snap-start overflow-hidden rounded-[4px] sm:w-[28vw] lg:w-auto" style={d(i * 60)}>
                <Image src={p.images[p.images.length > 1 ? 1 : 0].src} alt={p.name} fill sizes="(min-width:1024px) 16vw, 42vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/70 p-3 text-sm text-white transition-transform duration-500 group-hover:translate-y-0">{p.name}</span>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center"><a href={SITE.instagram} target="_blank" rel="noopener" className="btn btn--outline w-full max-w-xs sm:w-auto sm:min-w-72">Ver Instagram</a></div>
        </div>
      </section>

      {/* 11 — FAQ */}
      <section id="faq" className="section bg-hueso [box-shadow:inset_0_1px_0_var(--line)]">
        <div className="wrap">
          <h2 className="display h2 reveal mb-10 text-center">Preguntas frecuentes</h2>
          <Faq />
        </div>
      </section>
    </>
  );
}

