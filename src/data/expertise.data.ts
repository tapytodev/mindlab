export const expertiseData = {
  index: "02",
  label: "YAKLAŞIMLAR",
  title: "Kanıta dayalı dört temel çerçeve.",
  description:
    "Klinik pratiğimiz, uluslararası literatürde etkililiği defalarca doğrulanmış dört ana psikoterapi yaklaşımı üzerine kuruludur. Her danışan için en uygun çerçeve, ilk değerlendirme görüşmesinde belirlenir.",
  items: [
    {
      code: "BDT",
      title: "Bilişsel Davranışçı Terapi",
      summary:
        "Düşünce, duygu ve davranış arasındaki ilişkiyi yapılandırılmış protokollerle çalışan, kısa-orta süreli ve etkililiği en çok kanıtlanmış yaklaşım.",
      conditions: "Anksiyete · Depresyon · OKB · Panik",
    },
    {
      code: "EMDR",
      title: "Göz Hareketleriyle Duyarsızlaştırma",
      summary:
        "Travmatik anıların işlenmesi için geliştirilmiş, sekiz fazlı standart protokol. WHO ve APA tarafından travma için önerilen tedavilerden.",
      conditions: "Travma · PTSD · Fobi · Yas",
    },
    {
      code: "ŞT",
      title: "Şema Terapi",
      summary:
        "Erken dönem uyumsuz şemalara odaklanan, kişilik düzleminde derinleşen bütünleştirici uzun süreli yaklaşım.",
      conditions: "İlişki örüntüleri · Kişilik · Kronik depresyon",
    },
    {
      code: "ACT",
      title: "Kabul ve Kararlılık Terapisi",
      summary:
        "Psikolojik esnekliği artırmak için kabul, bilinçli farkındalık ve değer odaklı eylem süreçlerini kullanan üçüncü dalga davranışçı yaklaşım.",
      conditions: "Kronik stres · Kaygı · Yaşam geçişleri",
    },
  ],
} as const;
