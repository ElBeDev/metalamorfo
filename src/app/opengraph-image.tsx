import { ImageResponse } from "next/og";
import { C, OG_SIZE, ogFonts, photo } from "@/lib/og";

export const alt = "Metal Amorfo: joyería en plata hecha a mano con piedras naturales";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const [fonts, a, b] = await Promise.all([
    ogFonts(),
    photo("/piezas/anillo-turquesa-entorchado-0.webp", 560, 680),
    photo("/piezas/anillo-galaxia-0.webp", 440, 540),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.musgo, fontFamily: "Sans", position: "relative" }}>
        {/* polaroids */}
        <div style={{ position: "absolute", left: 44, top: 58, display: "flex", flexDirection: "column", background: C.crema, padding: "12px 12px 44px", transform: "rotate(-5deg)", boxShadow: "0 24px 50px rgba(0,0,0,.45)" }}>
          <img src={a} width={280} height={340} style={{ objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 18, bottom: 8, fontFamily: "Hand", fontSize: 26, color: "#4a4a44" }}>turquesa · plata .950</div>
        </div>
        <div style={{ position: "absolute", left: 300, top: 236, display: "flex", flexDirection: "column", background: C.crema, padding: "11px 11px 40px", transform: "rotate(6deg)", boxShadow: "0 24px 50px rgba(0,0,0,.5)" }}>
          <img src={b} width={220} height={270} style={{ objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 16, bottom: 6, fontFamily: "Hand", fontSize: 24, color: "#4a4a44" }}>ópalo con cantera</div>
        </div>

        {/* text */}
        <div style={{ position: "absolute", left: 610, top: 0, bottom: 0, right: 56, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 19, letterSpacing: 4, color: C.salvia, textTransform: "uppercase" }}>México · Hecho a mano</div>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Serif", fontSize: 128, lineHeight: 0.86, color: C.hueso, marginTop: 22, letterSpacing: 1 }}>
            <span>METAL</span>
            <span>AMORFO</span>
          </div>
          <div style={{ width: 70, height: 2, background: C.laton, marginTop: 30 }} />
          <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 38, lineHeight: 1.15, color: C.hueso, marginTop: 26, maxWidth: 440 }}>
            Un tributo a la belleza indómita de la naturaleza
          </div>
          <div style={{ fontSize: 21, color: C.salvia, marginTop: 30, letterSpacing: 2, textTransform: "uppercase" }}>
            Joyería en plata .950 · Piedras naturales
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
