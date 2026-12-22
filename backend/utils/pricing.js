import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const RENTAL_PERCENTAGE = 0.30;
export const SECURITY_DEPOSIT_PERCENTAGE = 0.40;
export const EXTRA_DAY_RENTAL_PERCENTAGE = 0.10;
export const STANDARD_RENTAL_DAYS = 3;
export const FREE_SHIPPING_THRESHOLD = 3000;
export const STANDARD_SHIPPING_FEE = 250;
export const FULL_ONLINE_DELIVERY_DISCOUNT = 70;
export const PARTIAL_ADVANCE_AMOUNT = 350;

export const AVAILABLE_COUPONS = [
  { code: 'GET20', discountType: 'percent', value: 20, minAmount: 2999 },
  { code: 'KUVERAS400', discountType: 'fixed', value: 400, minAmount: 10000 },
  { code: 'ROYAL10', discountType: 'percent', value: 10 },
];

export const calculateRentalPrice = (sellingPrice) => {
  if (!sellingPrice || Number.isNaN(sellingPrice)) return 0;
  return Math.round(sellingPrice * RENTAL_PERCENTAGE);
};

export const calculateSecurityDeposit = (sellingPrice) => {
  if (!sellingPrice || Number.isNaN(sellingPrice)) return 0;
  return Math.round(sellingPrice * SECURITY_DEPOSIT_PERCENTAGE);
};

export const calculateRentalDays = (startDate, endDate) => {
  if (!startDate || !endDate) return STANDARD_RENTAL_DAYS;
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return STANDARD_RENTAL_DAYS;
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(STANDARD_RENTAL_DAYS, diffDays);
};

export const calculateExtraRentalCharges = (sellingPrice, rentalDays) => {
  if (!sellingPrice || Number.isNaN(sellingPrice) || rentalDays <= STANDARD_RENTAL_DAYS) return 0;
  return Math.round(sellingPrice * EXTRA_DAY_RENTAL_PERCENTAGE) * (rentalDays - STANDARD_RENTAL_DAYS);
};

export const calculateDiscount = (subtotal, couponCode) => {
  if (!couponCode) return { discountAmount: 0, appliedCoupon: null };
  const cleanCode = String(couponCode).trim().toUpperCase();
  const coupon = AVAILABLE_COUPONS.find((c) => c.code === cleanCode);
  if (!coupon) return { discountAmount: 0, appliedCoupon: null };
  if (coupon.minAmount && subtotal < coupon.minAmount) {
    return { discountAmount: 0, appliedCoupon: null };
  }
  const discountAmount =
    coupon.discountType === 'percent'
      ? Math.round((subtotal * coupon.value) / 100)
      : Math.min(coupon.value, subtotal);
  return { discountAmount, appliedCoupon: coupon.code };
};

let cachedCatalogMap = null;

/**
 * Load canonical product catalog from frontend/src/data/products.ts as a fallback
 * when MongoDB is not seeded or not connected.
 */
export const getCanonicalProductMap = () => {
  if (cachedCatalogMap) return cachedCatalogMap;
  const map = new Map();
  try {
    const productsTsPath = path.resolve(__dirname, '../../frontend/src/data/products.ts');
    const content = fs.readFileSync(productsTsPath, 'utf-8');
    const startMarker = 'const RAW_PRODUCTS: Product[] = [';
    const nextExportIdx = content.indexOf('export const PRODUCTS');
    const startIdx = content.indexOf(startMarker);
    const endIdx = nextExportIdx !== -1 ? content.lastIndexOf('];', nextExportIdx) : -1;
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      const jsonArrayStr = content.slice(startIdx + 'const RAW_PRODUCTS: Product[] = '.length, endIdx + 1);
      const parsed = JSON.parse(jsonArrayStr);
      for (const p of parsed) {
        if (p.id) map.set(p.id, p);
        if (p.slug) map.set(p.slug, p);
      }
    }
  } catch (err) {
    console.warn('[Pricing] Could not load fallback product catalog:', err.message);
  }
  cachedCatalogMap = map;
  return map;
};
