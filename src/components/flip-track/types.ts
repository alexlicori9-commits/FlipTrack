export type ProductCategory = 'iphone' | 'ipad' | 'macbook' | 'watch' | 'airpods' | 'other';
export type ProductStatus = 'available' | 'listed' | 'sold';
export type Condition = 'Sealed' | 'Open Box' | 'Used - Like New' | 'Used - Good' | 'Used - Fair';
export type ExpenseCategory = 'shipping' | 'fees' | 'travel' | 'storage' | 'marketing' | 'repairs' | 'other';

export interface StorageVariant {
  id: string;
  storage: string; // "64GB", "128GB", "256GB", "512GB", "1TB"
  color: string; // "Space Black", "Silver", "Gold", etc.
  quantity: number;
  imei?: string; // Optional IMEI for tracking
}

export interface Product {
  id: string;
  name: string; // "iPhone 15 Pro Max"
  brand: string; // Always "Apple" but keep for flexibility
  category: ProductCategory;
  purchasePrice: number;
  targetSellPrice: number;
  condition: Condition;
  purchaseSource: string; // "Apple Store", "Best Buy", "Facebook Marketplace", etc.
  dateAcquired: Date;
  photoUrl?: string;
  notes: string;
  status: ProductStatus;
  variants: StorageVariant[];
  batteryHealth?: number; // For used devices, e.g., 87
  warrantyExpiry?: Date;
  originalBox: boolean;
  accessories: string[]; // ["Charger", "Cable", "EarPods"]
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  variantSold: string; // "256GB Space Black"
  salePrice: number;
  platformSold: string;
  platformFeePercent: number;
  shippingCost: number;
  saleDate: Date;
  isPaid: boolean;
  buyerInfo?: string;
  trackingNumber?: string;
  notes: string;
  netProfit: number;
  marginPercent: number;
  purchasePrice: number; // Store for reference
}

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  date: Date;
  description: string;
  receiptUrl?: string;
  relatedProductId?: string;
}
