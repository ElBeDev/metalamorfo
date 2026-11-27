export const SITE = {
  name: "Metal Amorfo",
  url: "https://metalamorfo.cloud",
  tagline: "Joyería en plata hecha a mano",
  instagram: "https://www.instagram.com/metal_amorfo/",
  dm: "https://ig.me/m/metal_amorfo",
  // WhatsApp Business de Metal Amorfo (+52 1 427 167 7381, San Juan del Río, Qro.)
  whatsapp: "https://wa.me/5214271677381",
  catalog: "https://wa.me/c/5214271677381",
  phone: "+52 427 167 7381",
};

export const waLink = (text: string) => `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
