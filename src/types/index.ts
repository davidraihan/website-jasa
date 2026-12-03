export type PackageId = 'basic' | 'business' | 'premium';

export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled';

export type ConsultationStatus = 'new' | 'reviewed' | 'archived';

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
  price: number;
  priceNote: string;
  featured: boolean;
  highlights: string[];
  discountAmount?: number;
}

export type CellValue = string | boolean;

export interface ComparisonRow {
  group: string;
  label: string;
  values: [CellValue, CellValue, CellValue];
}

export interface AddOn {
  id?: string;
  label: string;
  price: string;
  note: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  isSample?: boolean;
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
  isSample?: boolean;
}

export interface PromoSettings {
  enabled: boolean;
  durationDays: number;
  updatedAt: number;
}

export interface OrderRecord {
  id: string;
  orderCode: string;
  userId: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  packageId: PackageId;
  packageName: string;
  basePrice: number;
  discountAmount: number;
  finalPrice: number;
  voucherCode: string | null;
  addons: string[];
  notes: string;
  status: OrderStatus;
  adminNote: string;
  createdAt: number;
  updatedAt: number;
}

export interface ConsultationRecord {
  id: string;
  nama: string;
  email: string;
  phone: string;
  jenisKebutuhan: string;
  paket: string;
  kesiapanMateri: string;
  pesan: string;
  voucherCode: string | null;
  status: ConsultationStatus;
  createdAt: number;
}
