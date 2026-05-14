export const aboutData = {
  hero: {
    index: "01",
    label: "HAKKIMIZDA",
    title: "Klinik pratiği akademik titizlikle yürüten bir enstitü.",
    description:
      "Mind Lab, 2017'de klinik psikoloji ve psikiyatri pratiğini araştırma kültürüyle birleştirmek amacıyla İstanbul'da kurulmuştur. Enstitü, kanıta dayalı psikoterapi yaklaşımlarını ulusal düzeyde standardize etmeyi ve danışan deneyimini şeffaf, ölçülebilir bir klinik süreç içinde sunmayı hedefler.",
  },
  mission: {
    index: "02",
    label: "KURULUŞ AMACI",
    items: [
      {
        n: "01",
        title: "Kanıta dayalı pratik",
        body: "Her tedavi protokolü, uluslararası klinik kılavuzlar (NICE, APA, WHO) referans alınarak yapılandırılır. Hiçbir yaklaşım vaat değil, ölçülebilir çıktıdır.",
      },
      {
        n: "02",
        title: "Şeffaf klinik süreç",
        body: "İlk görüşmeden bitiş seansına kadar her aşama danışanla birlikte planlanır. Hedefler, süreç ve sonlanma kriterleri yazılı olarak paylaşılır.",
      },
      {
        n: "03",
        title: "Süpervizyonlu kadro",
        body: "Tüm klinisyenler aktif bireysel ve grup süpervizyonu altında çalışır; vaka tartışmaları haftalık ekip toplantılarında ele alınır.",
      },
      {
        n: "04",
        title: "Akademik üretim",
        body: "Enstitü kadrosu hakemli dergilerde yayınlar yapar, ulusal kongrelerde sunum verir, akredite eğitim ve süpervizyon programları yürütür.",
      },
    ],
  },
  team: {
    index: "03",
    label: "KADRO",
    title: "Uzman ekip.",
    members: [
      {
        name: "Dr. Selin Aydın",
        role: "Klinik Psikolog · Enstitü Direktörü",
        education: [
          "Boğaziçi Üniversitesi, Psikoloji (Lisans)",
          "Hacettepe Üniversitesi, Klinik Psikoloji (Doktora)",
          "Beck Institute, BDT İleri Sertifikasyon",
        ],
        memberships: ["Türk Psikologlar Derneği", "EMDR Türkiye", "European Association for Behavioural and Cognitive Therapies"],
        publications: "18 hakemli makale · 2 kitap bölümü",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80&auto=format&fit=crop",
      },
      {
        name: "Uzm. Psk. Mert Yıldırım",
        role: "Klinik Psikolog · EMDR & Travma",
        education: [
          "ODTÜ, Psikoloji (Lisans)",
          "İstanbul Üniversitesi, Klinik Psikoloji (Yüksek Lisans)",
          "EMDR Türkiye, 1. ve 2. Düzey Sertifikasyon",
        ],
        memberships: ["Türk Psikologlar Derneği", "EMDR Türkiye", "ESTD (European Society for Trauma and Dissociation)"],
        publications: "9 hakemli makale · TPD Kongresi davetli konuşmacı",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80&auto=format&fit=crop",
      },
      {
        name: "Dr. Elif Karaca",
        role: "Psikiyatrist",
        education: [
          "İstanbul Tıp Fakültesi (MD)",
          "Bakırköy RSHEAH, Psikiyatri Uzmanlığı",
          "ISTSS Travma Sertifikasyonu",
        ],
        memberships: ["Türkiye Psikiyatri Derneği", "ECNP (European College of Neuropsychopharmacology)"],
        publications: "12 hakemli makale · Anksiyete bozuklukları üzerine ulusal proje yürütücüsü",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80&auto=format&fit=crop",
      },
      {
        name: "Uzm. Psk. Burak Demir",
        role: "Klinik Psikolog · Şema Terapi & ACT",
        education: [
          "Koç Üniversitesi, Psikoloji (Lisans)",
          "Bahçeşehir Üniversitesi, Klinik Psikoloji (Yüksek Lisans)",
          "ISST Şema Terapi İleri Sertifikasyon",
        ],
        memberships: ["Türk Psikologlar Derneği", "ISST (International Society of Schema Therapy)", "ACBS Türkiye"],
        publications: "6 hakemli makale · Şema terapi süpervizörü",
        image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=600&q=80&auto=format&fit=crop",
      },
    ],
  },
} as const;
