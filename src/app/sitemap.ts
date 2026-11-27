import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tienda", "/piedras", "/encargos", "/nosotros"].map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const pieces = products.map((p) => ({
    url: `${SITE.url}/pieza/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: p.inWhatsappCatalog ? 0.9 : p.status === "disponible" ? 0.7 : 0.4,
    images: [`${SITE.url}${p.images[0].src}`],
  }));
  return [...pages, ...pieces];
}
