export const footerData = {
  brand: "Liman Psikoloji",
  tagline: "Konuşmak iyileştirir.",
  description:
    "Caddebostan’da bireysel, çift, aile ve ergen terapisi. Yüz yüze ve online seanslar.",
  columns: [
    {
      title: "Site",
      links: [
        { label: "Anasayfa", href: "/" },
        { label: "Hakkımızda", href: "/hakkimizda" },
        { label: "İletişim", href: "/iletisim" },
      ],
    },
    {
      title: "Çalışma alanları",
      links: [
        { label: "Bireysel terapi", href: "/#hizmetler" },
        { label: "Çift terapisi", href: "/#hizmetler" },
        { label: "Aile terapisi", href: "/#hizmetler" },
        { label: "Online seanslar", href: "/#hizmetler" },
      ],
    },
    {
      title: "İletişim",
      links: [
        { label: "0555 111 00 11", href: "tel:+905551110011" },
        { label: "merhaba@limanpsikoloji.com", href: "mailto:merhaba@limanpsikoloji.com" },
        { label: "@limanpsikoloji", href: "https://instagram.com/limanpsikoloji" },
      ],
    },
  ],
} as const;
