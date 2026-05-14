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
  siteName: 'Liman Psikoloji',
  title: 'Liman Psikoloji — Konuşmak iyileştirir',
  titleTemplate: '%s · Liman Psikoloji',
  description:
    'Caddebostan’da bireysel, çift, aile ve ergen terapisi. Sıcak, gizliliğe saygılı ve güvenli bir alanda uzman psikologlarla yüz yüze veya online seanslar.',
  keywords: [
    'psikolog caddebostan',
    'bireysel terapi istanbul',
    'çift terapisi',
    'aile danışmanlığı',
    'online terapi',
    'ergen psikoloğu',
    'kaygı depresyon terapi',
  ],
  siteUrl: 'https://limanpsikoloji.tapy.dev',
  locale: 'tr_TR',
  author: 'Liman Psikoloji',
  themeColor: '#9C5B3F',
  twitter: {
    card: 'summary_large_image',
  },
  organization: {
    name: 'Liman Psikoloji',
    logo: '/icon',
    description: 'Caddebostan’da sıcak, güvenli ve gizliliğe saygılı psikolojik danışmanlık merkezi.',
    sameAs: ['https://instagram.com/limanpsikoloji'],
    contact: {
      email: 'merhaba@limanpsikoloji.com',
      telephone: '+905551110011',
      address: 'Bağdat Caddesi No:88, Caddebostan / İstanbul',
    },
  },
  routes: ['/', '/hakkimizda', '/iletisim'],
};
