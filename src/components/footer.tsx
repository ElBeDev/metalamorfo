import Link from "next/link";
import { SITE } from "@/lib/site";
import { Bag, Chat, Insta } from "./icons";

const COLS = [
  { t: "Tienda", l: [["Todas las piezas", "/tienda"], ["Anillos", "/tienda?tipo=anillo"], ["Dijes y amuletos", "/tienda?tipo=dije"], ["Brazaletes", "/tienda?tipo=brazalete"], ["Archivo de piezas", "/tienda?estado=vendido"]] },
  { t: "Metal Amorfo", l: [["Nuestra historia", "/nosotros"], ["Herbario de piedras", "/piedras"], ["Encargos", "/encargos"]] },
  { t: "Ayuda", l: [["Preguntas frecuentes", "/#faq"], ["Guía de tallas", "/encargos#tallas"], ["Cuidados de la plata", "/encargos#cuidados"]] },
];

export function Footer() {
  return (
    <footer className="dark">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.2fr_2fr]">
        <div>
          <p className="display text-5xl leading-none">Metal<br />Amorfo</p>
          <p className="eyebrow mt-3 text-salvia">Joyería en plata · Hecha a mano en México</p>
          <p className="mt-6 max-w-xs text-salvia">Un tributo a la belleza indómita de la naturaleza. Cada pieza está trabajada artesanalmente, con un estilo rústico y texturas orgánicas.</p>
          <div className="mt-6 flex flex-col items-start gap-2.5 uppercase">
            <a href={SITE.instagram} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-laton"><Insta /> @metal_amorfo</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-laton"><Chat /> {SITE.phone}</a>
            <a href={SITE.catalog} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-laton"><Bag /> Catálogo en WhatsApp</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLS.map((c) => (
            <div key={c.t}>
              <p className="eyebrow mb-4 text-salvia">{c.t}</p>
              <ul className="space-y-2.5 text-[15px] uppercase">
                {c.l.map(([l, h]) => (<li key={h}><Link href={h} className="hover:text-laton">{l}</Link></li>))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap flex flex-col justify-between gap-2 border-t border-white/10 py-6 text-xs uppercase tracking-wider text-salvia sm:flex-row">
        <span>© 2026 Metal Amorfo · Mandi Land</span>
        <span>Plata .950 y .925 · Piedras naturales</span>
      </div>
    </footer>
  );
}
