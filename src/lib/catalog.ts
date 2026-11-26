import productsJson from "@/data/products.json";
import mediaJson from "@/data/media.json";

export type Img = { src: string; w: number; h: number };
export type ProductType = "anillo" | "dije" | "brazalete" | "otros";
export type Product = {
  id: number;
  slug: string;
  name: string;
  type: ProductType;
  stones: string[];
  collections: string[];
  silver: string;
  size: string | null;
  adjustable: boolean;
  techniques: string[];
  lead: string;
  lore: string;
  price: number;
  /** price taken from the WhatsApp Business catalog (vs. estimated) */
  priceConfirmed: boolean;
  /** currently listed in the WhatsApp Business catalog = available now */
  inWhatsappCatalog: boolean;
  status: "disponible" | "vendido";
  featured: boolean;
  date: string;
  likes: number | null;
  ig: string;
  images: Img[];
};

export const products = productsJson as Product[];
export const media = mediaJson as Record<string, Img & { hi: boolean }>;

export const TYPE_LABEL: Record<ProductType, string> = {
  anillo: "Anillo",
  dije: "Dije",
  brazalete: "Brazalete",
  otros: "Pieza especial",
};

export const COLLECTIONS: Record<string, { name: string; blurb: string }> = {
  opalos: { name: "Ópalos", blurb: "Sílice amorfa que juega con la luz: cantera, fuego, negro y etíope." },
  turquesas: { name: "Turquesas", blurb: "Agua, cobre y millones de años convertidos en azul verdoso." },
  verdes: { name: "Verdes", blurb: "Peridoto, prehnita, jade, ágata musgosa, malaquita y crisocola." },
  lunares: { name: "Lunares", blurb: "Labradorita, piedra luna, aguamarina: reflejos fríos y azules." },
  fuego: { name: "Fuego", blurb: "Granate, rubí, ámbar y cuarzo rosa: piedras cálidas." },
  violetas: { name: "Violetas", blurb: "Amatista, tanzanita y lapislázuli." },
  fosiles: { name: "Fósiles y sombras", blurb: "Amonite, obsidiana y ágata negra: la tierra antigua." },
};

export const fmt = (n: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);

export const availableNow = () => products.filter((p) => p.inWhatsappCatalog);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const byLikes = () =>
  [...products].filter((p) => p.status === "disponible").sort((a, b) => (b.likes ?? 0) - (a.likes ?? 0));

export const related = (p: Product, n = 4) => {
  const same = products.filter((x) => x.id !== p.id && x.stones.some((s) => p.stones.includes(s)));
  const rest = products.filter((x) => x.id !== p.id && x.collections.some((c) => p.collections.includes(c)));
  return [...new Set([...same, ...rest])].slice(0, n);
};

export const stoneSlug = (s: string) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Remove emoji clutter from Instagram captions while keeping the text voice. */
export const tidy = (t: string) =>
  t
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
