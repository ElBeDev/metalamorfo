import { products, stoneSlug } from "./catalog";

export type Stone = {
  name: string;
  slug: string;
  img: string; // media key
  color: string;
  note: string;
};

/** "El Herbario de Piedras": notes condensed from Mandi's own captions. */
export const STONES: Stone[] = [
  { name: "Ópalo", img: "opalos-mano", color: "#d9c3b0", note: "Sílice hidratada de estructura amorfa: no cristaliza, por eso juega con la luz en cada ángulo." },
  { name: "Turquesa", img: "turquesas", color: "#3fb3b0", note: "Agua de lluvia que disuelve cobre y aluminio en la roca madre y cristaliza durante millones de años." },
  { name: "Peridoto", img: "/piezas/anillo-peridoto-hojitas-0.webp", color: "#9fb43c", note: "Idiocromático: su verde viene de su propia composición. Un abrazo del bosque." },
  { name: "Labradorita", img: "/piezas/anillo-labradorita-azul-0.webp", color: "#5b84a8", note: "Parece gris hasta que la giras y aparece su destello azul: la labradorescencia." },
  { name: "Labradorita blanca", img: "/piezas/anillos-piedra-luna-0.webp", color: "#dfe6ee", note: "También llamada piedra luna. Reflejo azul flotante sobre un blanco lechoso." },
  { name: "Ágata musgosa", img: "/piezas/dije-agata-musgosa-0.webp", color: "#5f7d63", note: "Inclusiones verdes que parecen musgo atrapado dentro de una calcedonia translúcida." },
  { name: "Jade", img: "jade-piedras", color: "#2f6b4c", note: "La gema ancestral: para los mayas simbolizaba la inmortalidad. Valía más que el oro." },
  { name: "Amatista", img: "amatistas", color: "#7a4e9a", note: "Cuarzo violeta por el hierro y la radiación natural de la tierra. Piedra protectora." },
  { name: "Granate", img: "/piezas/anillo-granate-gota-0.webp", color: "#8c1c2a", note: "Del latín granatum, por los granos de la granada. Se usa desde la Edad de Bronce." },
  { name: "Ámbar", img: "ambar-piedras", color: "#d08a1e", note: "Resina fosilizada de árboles de hace millones de años. No es mineral: es una gema orgánica." },
  { name: "Lapislázuli", img: "/piezas/anillo-lapislazuli-oval-0.webp", color: "#1f3f9a", note: "Extraído desde el siglo VII a. C.; los egipcios lo veneraban por su azul." },
  { name: "Prehnita", img: "prehnitas", color: "#b9cf8c", note: "El verde es el color que el ojo procesa con menos esfuerzo: mirarla da calma." },
  { name: "Malaquita", img: "malaquita", color: "#14795a", note: "Su verde se debe al cobre. Pocos minerales son tan reconocibles a simple vista." },
  { name: "Crisocola", img: "/piezas/anillo-crisocola-entorchado-0.webp", color: "#2a9d9b", note: "La piedra de las emociones. Nace en zonas de oxidación de yacimientos de cobre." },
].map((s) => ({ ...s, slug: stoneSlug(s.name) }));

export const stoneCount = (name: string) => products.filter((p) => p.stones.includes(name)).length;
