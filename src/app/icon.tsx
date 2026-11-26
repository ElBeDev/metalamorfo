import { ImageResponse } from "next/og";
import { C, ogFonts } from "@/lib/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Tab icon: "M" monogram in Instrument Serif on moss green, with a brass underline. */
export default async function Icon() {
  const fonts = await ogFonts();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: C.musgo, borderRadius: 12 }}>
        <div style={{ fontFamily: "Serif", fontSize: 50, lineHeight: 1, color: C.hueso, marginTop: 4 }}>M</div>
        <div style={{ width: 22, height: 3, background: C.laton, marginTop: 2 }} />
      </div>
    ),
    { ...size, fonts },
  );
}
