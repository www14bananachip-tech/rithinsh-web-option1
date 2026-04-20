export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  karat: '18K' | '22K' | '24K';
  purity: '916' | '750';
  weight: number; // in grams
  makingCharge: number; // per gram
  wastage: number; // percentage
  images: string[];
  description: string;
  isFeatured: boolean;
  isTrending: boolean;
  stockStatus: 'In Stock' | 'Made to Order' | 'Out of Stock';
  sku: string;
}

export interface GoldRates {
  gold18k: number;
  gold22k: number;
  gold24k: number;
  purity916: number;
  lastUpdated: string;
}
