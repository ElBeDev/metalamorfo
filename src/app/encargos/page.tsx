import type { Metadata } from "next";
import Image from "next/image";
import { media } from "@/lib/catalog";
import { SITE, waLink } from "@/lib/site";
import { Faq } from "@/components/faq";

export const metadata: Metadata = { title: "Encargos", description: "Encarga tu pieza de plata personalizada: elige la piedra, el diseño y tu talla." };

const STEPS = [
  { n: "01", t: "Escríbeme tu idea", d: "Cuéntame qué pieza quieres (anillo, dije, brazalete), para quién es y qué colores te gustan.", img: "boceto" },
  { n: "02", t: "Elegimos la piedra", d: "Te mando fotos de las piedras disponibles en el taller: ópalos, turquesas, labradoritas, jades…", img: "opalos-disp" },
  { n: "03", t: "Diseño y cotización", d: "Definimos el estilo (sencillo, con detalle o ancho), la ley de la plata y tu talla. Te paso precio y tiempo.", img: "taller-mesa" },
  { n: "04", t: "La forjo a mano", d: "Fundición, alambre, bisel y pavonado. Te comparto fotos del proceso y la enviamos a tu casa.", img: "fundicion" },
];

const SIZES = [["4", "14.9"], ["5", "15.7"], ["6", "16.5"], ["7", "17.3"], ["8", "18.1"], ["9", "18.9"], ["10", "19.8"], ["11", "20.6"], ["12", "21.4"]];

export default function EncargosPage() {
  return (
    <>
      <section className="dark section text-center">
        <div className="wrap">
          <p className="eyebrow reveal text-salvia">Piezas personalizadas</p>
          <h1 className="display h1 reveal mt-4">Tu pieza, hecha para ti</h1>
          <p className="lede reveal mt-6 text-salvia">Una piedra natural que eliges tú, una forma que dibujamos juntas y plata trabajada a mano. De 1 a 4 semanas.</p>
          <div className="reveal mx-auto mt-10 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
            <a href={waLink("Hola Metal Amorfo, quiero cotizar una pieza personalizada.")} target="_blank" rel="noopener" className="btn btn--light">Cotizar por WhatsApp</a>
            <a href={SITE.catalog} target="_blank" rel="noopener" className="btn btn--outline">Ver catálogo en WhatsApp</a>
            <a href={SITE.dm} target="_blank" rel="noopener" className="btn btn--outline">Escribir por Instagram</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-8 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.n} className="reveal" style={{ ["--d" as string]: `${i * 90}ms` }}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] sm:aspect-[4/5]"><Image src={media[s.img].src} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" /></div>
              <p className="mt-4 font-display text-4xl text-laton">{s.n}</p>
              <p className="text-xl font-medium">{s.t}</p>
              <p className="mt-1 opacity-75">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="tallas" className="paper section scroll-mt-28">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display h2 reveal">Guía de tallas</h2>
            <p className="reveal mt-5 opacity-80">Toma un anillo que te quede cómodo y mide su <b>diámetro interior</b> en milímetros. Busca el número más cercano en la tabla. Si estás entre dos tallas, elige la mayor. Muchas piezas son ajustables.</p>
            <p className="reveal mt-4 opacity-80">¿No tienes anillo? Rodea tu dedo con un hilo, marca dónde se junta y mide el largo: divídelo entre 3.14 para obtener el diámetro.</p>
          </div>
          <table className="reveal w-full text-left">
            <thead><tr className="border-b border-black/20 text-sm uppercase tracking-wider"><th className="py-3">Talla (MX/US)</th><th>Diámetro interior</th></tr></thead>
            <tbody>{SIZES.map(([t, d]) => (<tr key={t} className="border-b border-black/10"><td className="py-2.5 font-display text-2xl">{t}</td><td>{d} mm</td></tr>))}</tbody>
          </table>
        </div>
      </section>

      <section id="cuidados" className="section scroll-mt-28">
        <div className="wrap">
          <h2 className="display h2 reveal mb-10 text-center">Cuidados y dudas</h2>
          <Faq />
        </div>
      </section>
    </>
  );
}
