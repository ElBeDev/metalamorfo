export const SITE = {
  name: "Metal Amorfo",
  tagline: "Joyería en plata hecha a mano",
  instagram: "https://www.instagram.com/metal_amorfo/",
  dm: "https://ig.me/m/metal_amorfo",
  // TODO: confirmar número real con la dueña (docs/01-marca-contenido.md §7)
  whatsapp: "https://wa.me/520000000000",
};

export const waLink = (text: string) => `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
