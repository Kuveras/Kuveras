import type { Coupon } from '../types';

/**
 * Standard Jewellery Rental Percentage: 30% of the bold discounted/selling price
 */
export const RENTAL_PERCENTAGE = 0.30;

/**
 * Standard Refundable Security Deposit: 40% of the bold selling price (within 30-50% policy)
 */
export const SECURITY_DEPOSIT_PERCENTAGE = 0.40;

/**
 * Extra day rental fee beyond standard 3-day window: 10% of selling price per extra day
 */
export const EXTRA_DAY_RENTAL_PERCENTAGE = 0.10;

export const STANDARD_RENTAL_DAYS = 3;

/**
 * Calculate jewellery rental price: exactly 30% of the bold discounted/selling price.
 * Formula: Rental Price = Bold Selling Price × 0.30
 * Example:
 *   Original MRP (strikethrough): ₹11,710
 *   Bold Selling Price: ₹8,197
 *   Rental Price: ₹8,197 × 0.30 = ₹2,459.10 -> ₹2,459 (rounded to nearest rupee)
 */
export const calculateRentalPrice = (sellingPrice: number): number => {
  if (!sellingPrice || isNaN(sellingPrice)) return 0;
  return Math.round(sellingPrice * RENTAL_PERCENTAGE);
};

/**
 * Calculate refundable security deposit: 40% of the bold selling price.
 */
export const calculateSecurityDeposit = (sellingPrice: number): number => {
  if (!sellingPrice || isNaN(sellingPrice)) return 0;
  return Math.round(sellingPrice * SECURITY_DEPOSIT_PERCENTAGE);
};

/**
 * Calculate inclusive rental days between two YYYY-MM-DD dates (minimum 3 days).
 */
export const calculateRentalDays = (startDate: string, endDate: string): number => {
  if (!startDate || !endDate) return STANDARD_RENTAL_DAYS;
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return STANDARD_RENTAL_DAYS;
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(STANDARD_RENTAL_DAYS, diffDays);
};

/**
 * Calculate extra rental charges for days beyond the standard 3-day window.
 */
export const calculateExtraRentalCharges = (sellingPrice: number, rentalDays: number): number => {
  if (!sellingPrice || isNaN(sellingPrice) || rentalDays <= STANDARD_RENTAL_DAYS) return 0;
  return Math.round(sellingPrice * EXTRA_DAY_RENTAL_PERCENTAGE) * (rentalDays - STANDARD_RENTAL_DAYS);
};

/**
 * Add days to an ISO YYYY-MM-DD date string.
 */
export const addDaysToISO = (isoDate: string, days: number): string => {
  const date = new Date(`${isoDate}T00:00:00`);
  if (isNaN(date.getTime())) return isoDate;
  date.setDate(date.getDate() + days);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

/**
 * Format YYYY-MM-DD as readable Indian date (e.g. "12 Dec 2026")
 */
export const formatDisplayDate = (isoDate?: string): string => {
  if (!isoDate) return '—';
  const date = new Date(`${isoDate}T00:00:00`);
  if (isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Format a number as Indian Rupee currency (e.g. ₹12,499)
 */
export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Calculate coupon discount savings amount
 */
export const calculateDiscount = (subtotal: number, coupon: Coupon | null): number => {
  if (!coupon) return 0;
  if (coupon.minAmount && subtotal < coupon.minAmount) return 0;

  if (coupon.discountType === 'percent') {
    return Math.round((subtotal * coupon.value) / 100);
  } else {
    return Math.min(coupon.value, subtotal);
  }
};

/**
 * Generate encoded WhatsApp link for product rental or purchase inquiry
 */
export const generateWhatsAppLink = (
  productName: string,
  sellingPrice: number,
  rentalPrice: number,
  type: 'rental' | 'general' = 'rental',
  whatsappNumber: string = '919910204680',
  rentalPeriod: string = '1 Day'
): string => {
  const calculatedRental = rentalPrice || calculateRentalPrice(sellingPrice);
  const text = type === 'rental'
    ? `Hi Kuveras! I am interested in renting the *${productName}* (Rental Price: ${formatINR(calculatedRental)}) with doorstep delivery across Delhi. Please share rental availability, security deposit details, and booking procedure.`
    : `Hi Kuveras! I have an inquiry regarding *${productName}* (Price: ${formatINR(sellingPrice)}) with doorstep delivery across Delhi. Could you please assist me with more details?`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
};
