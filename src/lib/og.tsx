import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { cacheLife } from "next/cache";

export const OG_SIZE = { width: 1200, height: 630 };

export const C = {
  musgo: "#2f3529",
  musgo2: "#262b21",
  hueso: "#edebe0",
  crema: "#f2ece0",
  salvia: "#c9c4b4",
  laton: "#b39a63",
};

const FONT_FILES = [
  ["instrument-serif", "instrument-serif-latin-400-normal.woff"],
  ["instrument-serif", "instrument-serif-latin-400-italic.woff"],
  ["source-sans-3", "source-sans-3-latin-400-normal.woff"],
  ["source-sans-3", "source-sans-3-latin-600-normal.woff"],
  ["caveat", "caveat-latin-400-normal.woff"],
] as const;

/** Cached so the OG images can be prerendered at build time (fs reads are otherwise "uncached data"). */
async function loadFontsB64() {
  "use cache";
  cacheLife("max");
  const bufs = await Promise.all(FONT_FILES.map(([pkg, file]) => readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file))));
  return bufs.map((b) => b.toString("base64"));
}

export async function ogFonts() {
  const [serif, serifItalic, sans, sansBold, hand] = (await loadFontsB64()).map((b) => Buffer.from(b, "base64"));
  return [
    { name: "Serif", data: serif, style: "normal" as const, weight: 400 as const },
    { name: "Serif", data: serifItalic, style: "italic" as const, weight: 400 as const },
    { name: "Sans", data: sans, style: "normal" as const, weight: 400 as const },
    { name: "Sans", data: sansBold, style: "normal" as const, weight: 600 as const },
    { name: "Hand", data: hand, style: "normal" as const, weight: 400 as const },
  ];
}

/** Reads a WebP from /public and returns a JPEG data URL cropped to w×h (Satori can't read WebP). */
export async function photo(publicSrc: string, w: number, h: number, position: "centre" | "attention" = "attention") {
  "use cache";
  cacheLife("max");
  const buf = await sharp(join(process.cwd(), "public", publicSrc))
    .resize(w, h, { fit: "cover", position: position === "attention" ? sharp.strategy.attention : "centre" })
    .jpeg({ quality: 86 })
    .toBuffer();
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}
