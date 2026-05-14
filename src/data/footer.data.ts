export const footerData = {
  brand: "Mind Lab",
  tagline: "Psikoloji ve Terapi Enstitüsü",
  address: "Büyükdere Caddesi No:127, Şişli / İstanbul",
  columns: [
    {
      title: "ENSTİTÜ",
      links: [
        { label: "Anasayfa", href: "/" },
        { label: "Hakkımızda", href: "/hakkimizda" },
        { label: "İletişim", href: "/iletisim" },
      ],
    },
    {
      title: "YAKLAŞIMLAR",
      links: [
        { label: "BDT", href: "/#yaklasimlar" },
        { label: "EMDR", href: "/#yaklasimlar" },
        { label: "Şema Terapi", href: "/#yaklasimlar" },
        { label: "ACT", href: "/#yaklasimlar" },
      ],
    },
    {
      title: "İLETİŞİM",
      links: [
        { label: "0555 222 00 22", href: "tel:+905552220022" },
        { label: "info@mindlab.com.tr", href: "mailto:info@mindlab.com.tr" },
        { label: "@mindlab.tr", href: "https://instagram.com/mindlab.tr" },
      ],
    },
  ],
  legal: "Bu site sağlık tavsiyesi içermez. Acil durumlarda 112'yi arayınız.",
} as const;
