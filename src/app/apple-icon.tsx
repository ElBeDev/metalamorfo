import { ImageResponse } from "next/og";
import { C, ogFonts } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon (iOS): monogram + wordmark on moss green. */
export default async function AppleIcon() {
  const fonts = await ogFonts();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: C.musgo }}>
        <div style={{ fontFamily: "Serif", fontSize: 112, lineHeight: 0.9, color: C.hueso }}>M</div>
        <div style={{ width: 44, height: 3, background: C.laton, marginTop: 8 }} />
        <div style={{ fontFamily: "Sans", fontSize: 15, letterSpacing: 3, color: C.salvia, marginTop: 12 }}>AMORFO</div>
      </div>
    ),
    { ...size, fonts },
  );
}
