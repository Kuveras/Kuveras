import React, { createContext, useContext, useState, useEffect } from 'react';
import type { CartItem, Product, Coupon, RentalDetails } from '../types';
import { AVAILABLE_COUPONS } from '../data/products';
import {
  calculateDiscount,
  calculateRentalPrice,
  calculateSecurityDeposit,
  calculateRentalDays,
  calculateExtraRentalCharges,
  STANDARD_RENTAL_DAYS,
} from '../utils/pricing';

export const getCartItemKey = (item: Pick<CartItem, 'product' | 'isRental' | 'rentalStartDate' | 'returnDate'>): string =>
  `${item.product.id}::${item.isRental ? 'RENT' : 'BUY'}::${item.rentalStartDate || ''}::${item.returnDate || ''}`;

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, isRental?: boolean, rentalDetails?: RentalDetails) => void;
  removeFromCart: (itemKeyOrProductId: string) => void;
  updateQuantity: (itemKeyOrProductId: string, quantity: number) => void;
  clearCart: () => void;
  activeCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  buySubtotal: number;
  rentalSubtotal: number;
  depositTotal: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
  totalItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'kuveras_cart_v1';
const COUPON_STORAGE_KEY = 'kuveras_coupon_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed: CartItem[] = JSON.parse(saved);
      // Auto-recalculate rental prices & deposits for all rental items in stored cart
      return parsed.map((item) => {
        if (item.isRental && item.product) {
          const selling = item.product.salePrice ?? item.product.price;
          const rentalPrice = calculateRentalPrice(selling);
          const securityDeposit = item.securityDeposit ?? calculateSecurityDeposit(selling);
          const rentalDays =
            item.rentalStartDate && item.rentalEndDate
              ? calculateRentalDays(item.rentalStartDate, item.rentalEndDate)
              : item.rentalDays || STANDARD_RENTAL_DAYS;
          const extraDayCharges = calculateExtraRentalCharges(selling, rentalDays);
          return {
            ...item,
            isRental: true,
            rentalDays,
            securityDeposit,
            extraDayCharges,
            product: {
              ...item.product,
              rentalPrice,
              originalRentalPrice: selling,
            },
          };
        }
        return { ...item, isRental: false };
      });
    } catch (e) {
      return [];
    }
  });

  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(() => {
    try {
      const saved = localStorage.getItem(COUPON_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (activeCoupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(activeCoupon));
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch (e) {
      console.error('Failed to save coupon', e);
    }
  }, [activeCoupon]);

  const addToCart = (
    product: Product,
    quantity: number = 1,
    isRental: boolean = false,
    rentalDetails?: RentalDetails
  ) => {
    const selling = product.salePrice ?? product.price;
    const rentalPrice = calculateRentalPrice(selling);
    const enrichedProduct: Product = {
      ...product,
      rentalPrice,
      originalRentalPrice: selling,
    };

    const normalizedRentalDays = isRental
      ? rentalDetails?.rentalStartDate && rentalDetails?.rentalEndDate
        ? calculateRentalDays(rentalDetails.rentalStartDate, rentalDetails.rentalEndDate)
        : rentalDetails?.rentalDays || STANDARD_RENTAL_DAYS
      : undefined;

    const securityDeposit = isRental
      ? rentalDetails?.securityDeposit ?? calculateSecurityDeposit(selling)
      : undefined;

    const extraDayCharges = isRental
      ? calculateExtraRentalCharges(selling, normalizedRentalDays || STANDARD_RENTAL_DAYS)
      : undefined;

    const newItem: CartItem = {
      product: enrichedProduct,
      quantity,
      isRental,
      ...(isRental
        ? {
            rentalStartDate: rentalDetails?.rentalStartDate,
            rentalEndDate: rentalDetails?.rentalEndDate,
            returnDate: rentalDetails?.returnDate || rentalDetails?.rentalEndDate,
            rentalDays: normalizedRentalDays,
            securityDeposit,
            extraDayCharges,
          }
        : {}),
    };

    const targetKey = getCartItemKey(newItem);

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => getCartItemKey(item) === targetKey);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          product: enrichedProduct,
        };
        return updated;
      }
      return [...prevCart, newItem];
    });
  };

  const removeFromCart = (itemKeyOrProductId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          getCartItemKey(item) !== itemKeyOrProductId && item.product.id !== itemKeyOrProductId
      )
    );
  };

  const updateQuantity = (itemKeyOrProductId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemKeyOrProductId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        getCartItemKey(item) === itemKeyOrProductId || item.product.id === itemKeyOrProductId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setActiveCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const found = AVAILABLE_COUPONS.find((c) => c.code === cleanCode);
    if (!found) {
      return { success: false, message: 'Invalid promo code' };
    }
    setActiveCoupon(found);
    return { success: true, message: `Promo code '${found.code}' applied successfully!` };
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
  };

  const buySubtotal = cart.reduce((acc, item) => {
    if (item.isRental) return acc;
    return acc + item.product.salePrice * item.quantity;
  }, 0);

  const rentalSubtotal = cart.reduce((acc, item) => {
    if (!item.isRental) return acc;
    const selling = item.product.salePrice ?? item.product.price;
    const baseRental = calculateRentalPrice(selling);
    const extraCharges = calculateExtraRentalCharges(
      selling,
      item.rentalDays || STANDARD_RENTAL_DAYS
    );
    return acc + (baseRental + extraCharges) * item.quantity;
  }, 0);

  const depositTotal = cart.reduce((acc, item) => {
    if (!item.isRental) return acc;
    const selling = item.product.salePrice ?? item.product.price;
    const deposit = item.securityDeposit ?? calculateSecurityDeposit(selling);
    return acc + deposit * item.quantity;
  }, 0);

  const subtotal = buySubtotal + rentalSubtotal;
  const discountAmount = calculateDiscount(subtotal, activeCoupon);
  const freeShippingThreshold = 3000; // Free shipping strictly above ₹3,000
  const isFreeShipping = subtotal > freeShippingThreshold;
  const shippingFee = isFreeShipping || subtotal === 0 ? 0 : 250;
  const amountNeededForFreeShipping = isFreeShipping ? 0 : freeShippingThreshold + 1 - subtotal;
  const total = Math.max(0, subtotal - discountAmount + shippingFee + depositTotal);
  const totalItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        activeCoupon,
        applyCoupon,
        removeCoupon,
        buySubtotal,
        rentalSubtotal,
        depositTotal,
        subtotal,
        discountAmount,
        shippingFee,
        total,
        freeShippingThreshold,
        amountNeededForFreeShipping,
        totalItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
