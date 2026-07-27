export interface Artwork {
  id: string;
  title: { eu: string; es: string; en: string; fr: string };
  description?: { eu: string; es: string; en: string; fr: string };
  year: number;
  category: string;
  technique: string;
  dimensions: string;
  imageUrl: string;
  status: 'available' | 'private';
  wallapopUrl?: string;
}

export type Language = 'eu' | 'es' | 'en' | 'fr';

export interface TranslationMap {
  [key: string]: { eu: string; es: string; en: string; fr: string } | string;
}
