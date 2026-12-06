export type ProductCategory =
  | 'Kundan'
  | 'Cubic Zirconia'
  | 'Choker'
  | 'Rajwadi'
  | 'Temple'
  | 'Earrings'
  | 'Bracelets'
  | 'Bangles'
  | 'Rings'
  | 'Bridal / Wedding'
  | 'Head Jewellery'
  | 'Necklace';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categories?: ProductCategory[];
  subcategory?: string;
  occasion: 'Daily Wear' | 'Festive' | 'Bridal' | 'Party Wear' | 'Office Wear' | 'Date Night' | 'Day Out';
  price: number; // Original/Actual jewellery price INR
  salePrice: number; // Discounted purchase price INR
  discount: number; // Percentage off for purchase (e.g., 20, 35, 50)
  rating: number;
  reviewCount: number;
  description: string;
  shortDescription: string;
  images: string[];
  tags: string[];
  specifications: Record<string, string>;
  rentalPrice: number; // Rental price: exactly 30% of bold discounted/selling price (salePrice * 0.30)
  originalRentalPrice?: number; // Bold selling price INR (for rental reference)
  rentalPeriod?: string;
  stock: number;
  featured?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  popular?: boolean;
  budgetCategory?: 'under-3000' | 'under-4500' | 'under-7000' | 'under-10000';
  sku?: string;
  material?: string;
  stone?: string;
  color?: string;
  seoTitle?: string;
  metaDescription?: string;
}

export interface RentalDetails {
  rentalStartDate: string; // YYYY-MM-DD (Day 1: Delivery)
  rentalEndDate: string;   // YYYY-MM-DD (Last day of rental)
  returnDate: string;      // YYYY-MM-DD (Expected pickup/return date)
  rentalDays: number;      // Total days in window (standard 3 days)
  securityDeposit: number; // Refundable security deposit per unit
  extraDayCharges?: number; // Any extra charges beyond standard 3-day window
}

export interface CartItem {
  product: Product;
  quantity: number;
  isRental?: boolean;
  rentalDays?: number;
  rentalStartDate?: string;
  rentalEndDate?: string;
  returnDate?: string;
  securityDeposit?: number;
  extraDayCharges?: number;
}

export interface Coupon {
  code: string;
  discountType: 'percent' | 'fixed';
  value: number;
  minAmount?: number;
  description: string;
}

export interface FilterState {
  category: string;
  subcategory: string;
  occasion: string;
  priceRange: [number, number];
  sortBy: 'featured' | 'newest' | 'price-low' | 'price-high' | 'rating';
  searchQuery: string;
  budgetTag: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  review: string;
  verified: boolean;
  location?: string;
}
