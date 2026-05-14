export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: {
    email?: string;
    telephone?: string;
    address?: string;
  };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: {
    handle?: string;
    card?: 'summary' | 'summary_large_image';
  };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Mind Lab',
  title: 'Mind Lab — Bilimsel Temelli, Kişiye Özel Terapi',
  titleTemplate: '%s · Mind Lab',
  description:
    'Mind Lab Psikoloji ve Terapi Enstitüsü. BDT, EMDR, Şema Terapi ve ACT temelli, kanıta dayalı psikoterapi. İstanbul Şişli ve online seans.',
  keywords: [
    'psikolog istanbul',
    'bdt terapi',
    'emdr istanbul',
    'şema terapi',
    'act kabul ve kararlılık terapisi',
    'çift terapisi',
    'online terapi',
    'psikiyatri',
  ],
  siteUrl: 'https://mindlab.tapy.dev',
  locale: 'tr_TR',
  author: 'Mind Lab',
  themeColor: '#1a2547',
  twitter: {
    card: 'summary_large_image',
  },
  organization: {
    name: 'Mind Lab Psikoloji ve Terapi Enstitüsü',
    logo: '/icon',
    description:
      'Kanıta dayalı yaklaşımlarla yetişkin, çift, çocuk ve ergen psikoterapisi sunan klinik enstitü.',
    sameAs: ['https://instagram.com/mindlab.tr'],
    contact: {
      email: 'info@mindlab.com.tr',
      telephone: '+90 555 222 00 22',
      address: 'Büyükdere Caddesi No:127, Şişli / İstanbul',
    },
  },
  routes: ['/', '/hakkimizda', '/iletisim'],
};
