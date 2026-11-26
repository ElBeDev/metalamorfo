import { ImageResponse } from "next/og";
import { fmt, getProduct, products, TYPE_LABEL } from "@/lib/catalog";
import { C, OG_SIZE, ogFonts, photo } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Pieza de Metal Amorfo";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug) ?? products[0];
  const sold = p.status === "vendido";
  const [fonts, img] = await Promise.all([ogFonts(), photo(p.images[0].src, 630, 630)]);
  const nameSize = p.name.length > 24 ? 70 : 84;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.musgo, fontFamily: "Sans" }}>
        <img src={img} width={630} height={630} style={{ objectFit: "cover" }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "52px 54px 46px", position: "relative" }}>
          <div style={{ fontSize: 18, letterSpacing: 4, color: C.salvia, textTransform: "uppercase" }}>
            {`${TYPE_LABEL[p.type]} · Plata .${p.silver}`}
          </div>
          <div style={{ fontFamily: "Serif", fontSize: nameSize, lineHeight: 0.95, color: C.hueso, marginTop: 22 }}>{p.name}</div>
          <div style={{ fontSize: 26, color: C.salvia, marginTop: 20 }}>{p.stones.join(" · ")}</div>

          <div style={{ display: "flex", alignItems: "center", marginTop: 34 }}>
            {!sold && <div style={{ fontSize: 46, fontWeight: 600, color: C.laton }}>{fmt(p.price)}</div>}
            {p.inWhatsappCatalog ? (
              <div style={{ marginLeft: 22, fontSize: 17, letterSpacing: 2, textTransform: "uppercase", color: "#fff", background: C.laton, padding: "8px 14px", borderRadius: 4 }}>Disponible ahora</div>
            ) : sold ? (
              <div style={{ fontSize: 22, fontFamily: "Serif", fontStyle: "italic", color: C.hueso }}>Vendida · encarga una similar</div>
            ) : (
              <div style={{ marginLeft: 22, fontSize: 17, letterSpacing: 2, textTransform: "uppercase", color: C.hueso, border: `1px solid ${C.salvia}`, padding: "7px 13px", borderRadius: 4 }}>Pieza única</div>
            )}
          </div>

          <div style={{ marginTop: "auto", display: "flex", alignItems: "flex-end", justifyContent: "space-between", borderTop: "1px solid rgba(237,235,224,.18)", paddingTop: 22 }}>
            <div style={{ fontFamily: "Serif", fontSize: 40, color: C.hueso, letterSpacing: 1 }}>METAL AMORFO</div>
            <div style={{ fontSize: 18, color: C.salvia, marginBottom: 6 }}>Hecho a mano en México</div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
