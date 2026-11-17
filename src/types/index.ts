export type PackageId = 'basic' | 'business' | 'premium';

export interface ValueProp {
  id: string;
  title: string;
  description: string;
  icon: 'receipt' | 'smartphone' | 'search' | 'message';
}

export interface Service {
  id: string;
  title: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface PricingPackage {
  id: PackageId;
  name: string;
  tagline: string;
  price: number; // rupiah, sekali bayar
  priceNote: string;
  featured: boolean;
  highlights: string[];
}

export type CellValue = string | boolean;

export interface ComparisonRow {
  group: string;
  label: string;
  values: [CellValue, CellValue, CellValue]; // urutan: basic, business, premium
}

export interface AddOn {
  label: string;
  price: string;
  note: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  isSample?: boolean; // true = data contoh, tampil dengan Badge "Contoh"
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  layout: 'hero' | 'catalog' | 'article';
  isSample?: boolean; // true = data contoh, tampil dengan Badge "Contoh"
}
