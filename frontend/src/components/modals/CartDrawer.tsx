import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, Tag, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCart, getCartItemKey } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';
import { formatINR } from '../../utils/pricing';
import { SafeImage } from '../common/SafeImage';
import { CartItemDetails } from '../cart/CartItemDetails';

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const { isCartOpen, closeCart, showToast } = useUI();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    buySubtotal,
    rentalSubtotal,
    depositTotal,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    activeCoupon,
    applyCoupon,
    removeCoupon,
    amountNeededForFreeShipping,
  } = useCart();
  const { toggleWishlist } = useWishlist();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const res = applyCoupon(couponInput);
    if (res.success) {
      showToast(res.message);
      setCouponInput('');
    } else {
      setCouponError(res.message);
    }
  };

  const handleMoveToWishlist = (itemKey: string, product: any) => {
    toggleWishlist(product);
    removeFromCart(itemKey);
    showToast(`Moved '${product.name}' to Wishlist`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-out Drawer */}
      <div className="relative w-full max-w-md bg-[#FAF6EF] h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-in z-10">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#C6A15B]/35 flex items-center justify-between bg-[#FAF6EF]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#70432E]" />
            <h3 className="font-serif text-xl font-bold uppercase tracking-wider text-[#4A291C]">
              Shopping Bag ({cart.reduce((acc, item) => acc + item.quantity, 0)})
            </h3>
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-[#4A291C] hover:text-[#C6A15B] transition-colors"
            aria-label="Close Shopping Bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-[#FAF6EF] px-5 py-3 border-b border-[#C6A15B]/35">
          {amountNeededForFreeShipping > 0 ? (
            <div className="space-y-1.5">
              <p className="text-xs text-[#4A291C] font-medium flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#C6A15B]" />
                <span>
                  Add <strong className="text-[#70432E]">{formatINR(amountNeededForFreeShipping)}</strong> more for <strong>FREE Express Shipping</strong>
                </span>
              </p>
              <div className="w-full bg-[#C6A15B] h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#C6A15B] h-full transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      100,
                      (subtotal / 3001) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#70432E] font-semibold flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#70432E]" />
              <span>You have unlocked Complimentary Insured Express Shipping!</span>
            </p>
          )}
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 divide-y divide-[#C6A15B]/25">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FAF6EF] border border-[#C6A15B]/35 flex items-center justify-center text-[#70432E]">
                <ShoppingBag className="w-8 h-8 text-[#C6A15B]" />
              </div>
              <p className="font-serif text-xl text-[#4A291C] font-semibold">Your Shopping Bag is Empty</p>
              <p className="text-xs text-[#70432E] max-w-xs font-sans">
                Explore our Royal Kundan, Rajwadi, and Bridal collections to curate your dream ensemble.
              </p>
              <button
                onClick={closeCart}
                className="mt-2 px-6 py-2.5 bg-[#C6A15B] hover:bg-[#C6A15B] text-[#4A291C] text-xs uppercase tracking-widest font-bold transition-colors"
              >
                Explore Jewellery
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const itemKey = getCartItemKey(item);
              return (
              <div key={itemKey} className="py-4 flex gap-4">
                <SafeImage
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 h-24 object-contain bg-[#FAF6EF] border border-[#C6A15B]/35 shrink-0 p-1"
                />

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-serif text-base font-medium text-[#4A291C]">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(itemKey)}
                        className="text-[#70432E] hover:text-[#70432E] p-1 shrink-0"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-1.5">
                      <CartItemDetails item={item} compact />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity controls */}
                    <div className="flex items-center border border-[#C6A15B]/35 bg-white">
                      <button
                        onClick={() => updateQuantity(itemKey, item.quantity - 1)}
                        className="p-1.5 text-[#4A291C] hover:bg-[#FAF6EF]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-[#4A291C]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(itemKey, item.quantity + 1)}
                        className="p-1.5 text-[#4A291C] hover:bg-[#FAF6EF]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => handleMoveToWishlist(itemKey, item.product)}
                      className="text-[11px] text-[#C6A15B] hover:underline font-medium"
                    >
                      Save to Wishlist
                    </button>
                  </div>
                </div>
              </div>
              );
            })
          )}
        </div>

        {/* Summary Footer */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 bg-[#FAF6EF] border-t border-[#C6A15B]/35 space-y-4">
            {/* Promo Code */}
            <div>
              {activeCoupon ? (
                <div className="flex items-center justify-between bg-[#FAF6EF] border border-[#C6A15B]/40 p-2.5 text-xs">
                  <div className="flex items-center gap-2 text-[#4A291C]">
                    <Tag className="w-4 h-4 text-[#C6A15B]" />
                    <span>Coupon <strong>{activeCoupon.code}</strong> Applied</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-[#70432E] font-bold text-xs hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Promo Code (GET20)"
                    className="flex-1 bg-white border border-[#C6A15B]/35 px-3 py-2 text-xs uppercase placeholder-gray-400 focus:outline-none focus:border-[#C6A15B]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#C6A15B] hover:bg-[#C6A15B] text-[#4A291C] text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && (
                <p className="text-[11px] text-[#70432E] mt-1">{couponError}</p>
              )}
            </div>

            {/* Calculations */}
            <div className="space-y-1.5 text-xs text-[#70432E] border-t border-[#C6A15B]/35 pt-3">
              {buySubtotal > 0 && (
                <div className="flex justify-between">
                  <span>Purchase Subtotal (BUY)</span>
                  <span className="text-[#4A291C] font-semibold">{formatINR(buySubtotal)}</span>
                </div>
              )}

              {rentalSubtotal > 0 && (
                <div className="flex justify-between">
                  <span>Rental Fee Subtotal (RENT)</span>
                  <span className="text-[#4A291C] font-semibold">{formatINR(rentalSubtotal)}</span>
                </div>
              )}

              {depositTotal > 0 && (
                <div className="flex justify-between text-[#70432E]">
                  <span>Refundable Security Deposit</span>
                  <span className="font-semibold">{formatINR(depositTotal)}</span>
                </div>
              )}

              {discountAmount > 0 && (
                <div className="flex justify-between text-[#70432E] font-semibold">
                  <span>Coupon Savings</span>
                  <span>- {formatINR(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Insured Express Shipping</span>
                <span className="text-[#4A291C] font-semibold">
                  {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                </span>
              </div>

              <div className="flex justify-between text-base font-serif font-bold text-[#4A291C] pt-2 border-t border-[#C6A15B]/35">
                <span>Total Payable</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={() => {
                closeCart();
                navigate('/checkout');
              }}
              className="w-full py-3.5 bg-[#C6A15B] hover:bg-[#C6A15B] text-[#4A291C] text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-luxury-sm cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
