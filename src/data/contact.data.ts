export const contactData = {
  hero: {
    index: "01",
    label: "İLETİŞİM",
    title: "Ön görüşme için bize yazın.",
    description:
      "İlk randevudan önce kısa bir ön görüşme yaparız; talebinizi dinler, uygun klinisyeni öneririz. Bu ön görüşme ücretsizdir ve hiçbir bağlayıcılığı yoktur.",
  },
  whatsappCta: {
    label: "WhatsApp ile yazın",
    sub: "Genellikle 1 saat içinde yanıt veriyoruz",
    href: "https://wa.me/905552220022?text=Merhaba%2C%20%C3%B6n%20g%C3%B6r%C3%BC%C5%9Fme%20i%C3%A7in%20yazmak%20istiyorum.",
  },
  channels: [
    { k: "Telefon / WhatsApp", v: "0555 222 00 22", href: "tel:+905552220022" },
    { k: "E-posta", v: "info@mindlab.com.tr", href: "mailto:info@mindlab.com.tr" },
    { k: "Instagram", v: "@mindlab.tr", href: "https://instagram.com/mindlab.tr" },
  ],
  address: {
    line1: "Büyükdere Caddesi No:127",
    line2: "Şişli / İstanbul",
    mapEmbed:
      "https://www.openstreetmap.org/export/embed.html?bbox=28.985%2C41.058%2C29.005%2C41.072&layer=mapnik&marker=41.065%2C28.995",
    mapLink: "https://www.openstreetmap.org/?mlat=41.065&mlon=28.995#map=16/41.065/28.995",
  },
  hours: [
    { k: "Pazartesi – Cuma", v: "09:00 – 21:00" },
    { k: "Cumartesi", v: "10:00 – 18:00" },
    { k: "Pazar", v: "Kapalı" },
  ],
  online: {
    title: "Online Seans",
    body: "Yurt içi ve yurt dışından danışanlarımıza şifreli görüntülü görüşme platformu üzerinden seans veriyoruz. Online seanslar, yüz yüze seanslarla aynı klinik standartta yürütülür.",
  },
} as const;
