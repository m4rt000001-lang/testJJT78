// Club-wide constants. Replace the WhatsApp number / socials with the real ones.
export const SITE = {
  name: "JJT78",
  slogan: "Plus qu'un club, une famille",
  city: "Trappes (78190), Yvelines",
  whatsapp: "33600000000", // international format, no "+" — wa.me requirement
  phoneDisplay: "+33 6 00 00 00 00",
  email: "contact@jjt78.fr",
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
  registrationFile: "/dossier-inscription-jjt78.pdf",
};

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1564415315949-7a0c4c73aab4?crop=entropy&cs=srgb&fm=jpg&w=1920&q=80",
  judo: "https://images.unsplash.com/photo-1656653121475-e33829581294?crop=entropy&cs=srgb&fm=jpg&w=1400&q=80",
  jjb: "https://images.unsplash.com/photo-1676220672943-5100a727ba36?crop=entropy&cs=srgb&fm=jpg&w=1400&q=80",
  dojo: "https://images.unsplash.com/photo-1788550524007-f52e0bacd630?crop=entropy&cs=srgb&fm=jpg&w=1400&q=80",
  group: "https://images.unsplash.com/photo-1616447285364-f1461103ee36?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80",
  nogi: "https://images.unsplash.com/photo-1780476870650-5f5ef733c78e?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80",
  stance: "https://images.unsplash.com/photo-1656653424873-8491cd7bf5f8?crop=entropy&cs=srgb&fm=jpg&w=1400&q=80",
  portrait: "https://images.unsplash.com/photo-1598518619776-eae3f8a34eac?crop=entropy&cs=srgb&fm=jpg&w=1400&q=80",
  openMat: "https://images.unsplash.com/photo-1585537884613-1a9bcd024983?crop=entropy&cs=srgb&fm=jpg&w=1400&q=80",
  belt: "https://images.pexels.com/photos/38718035/pexels-photo-38718035.jpeg?auto=compress&cs=tinysrgb&w=1400",
};

export function whatsappUrl(text: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function openWhatsApp(text: string): void {
  window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
}

const MONTHS = ["Jan", "Fév", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"];

// Pure formatting of a stored YYYY-MM-DD string (no "today" math on the client).
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export function dayMonth(iso: string): { day: string; month: string } {
  const [, m, d] = iso.split("-");
  return { day: d ?? "", month: MONTHS[Number(m) - 1] ?? "" };
}
