import { Plus } from "./icons";

export const FAQS = [
  { q: "¿Las piezas son únicas?", a: "Sí. Cada piedra es natural e irrepetible y cada pieza se forja a mano, así que no existen dos iguales. Si una pieza ya se vendió, podemos hacer una similar con otra piedra." },
  { q: "¿Qué diferencia hay entre plata .950 y .925?", a: "La plata .950 tiene 95 % de plata pura: es más blanda y brillante, ideal para texturas y detalles a mano. La .925 (plata esterlina) lleva un poco más de aleación y es más rígida. Trabajamos ambas." },
  { q: "¿Cuánto tarda un encargo?", a: "Un anillo sencillo tarda de 1 a 2 semanas; las piezas con mucho detalle (alambre entorchado, hojas, doble piedra) de 2 a 4 semanas. Te mandamos fotos del proceso." },
  { q: "¿Cómo sé mi talla?", a: "Mide el diámetro interior de un anillo que te quede bien o la circunferencia de tu dedo; en la guía de tallas te decimos cómo hacerlo. Muchas piezas son ajustables." },
  { q: "¿Hacen envíos?", a: "Sí, a todo México por paquetería con número de guía. También puedes recogerla en ferias y eventos donde estemos." },
  { q: "¿Cómo cuido mi pieza de plata?", a: "Guárdala seca y separada, evita perfumes y cloro, y límpiala con un paño para plata. El pavonado (oscuro en los relieves) es intencional: no lo talles." },
];

export function Faq({ items = FAQS }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl">
      {items.map((f, i) => (
        <details key={f.q} className="acc reveal" style={{ ["--d" as string]: `${i * 60}ms` }}>
          <summary>{f.q}<span className="ico"><Plus size={12} /></span></summary>
          <div className="body"><div><p className="pb-5 pr-10 opacity-75">{f.a}</p></div></div>
        </details>
      ))}
    </div>
  );
}
