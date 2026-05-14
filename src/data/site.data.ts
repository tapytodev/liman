export const siteData = {
  brand: "Liman Psikoloji",
  tagline: "Konuşmak iyileştirir.",
  phone: "0555 111 00 11",
  phoneIntl: "905551110011",
  email: "merhaba@limanpsikoloji.com",
  address: "Bağdat Caddesi No:88, Caddebostan / İstanbul",
  instagram: "@limanpsikoloji",
  instagramUrl: "https://instagram.com/limanpsikoloji",
  whatsappMessage: "Merhaba, ilk görüşme için randevu almak istiyorum.",
  hours: [
    { day: "Hafta içi", time: "09:00 – 20:00" },
    { day: "Cumartesi", time: "10:00 – 17:00" },
    { day: "Pazar", time: "Kapalı" },
  ],
} as const;

export const whatsappHref = `https://wa.me/${siteData.phoneIntl}?text=${encodeURIComponent(siteData.whatsappMessage)}`;
