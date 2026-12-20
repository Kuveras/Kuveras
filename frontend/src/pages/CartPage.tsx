import React from 'react';
import { useCart, getCartItemKey } from '../context/CartContext';
import { formatINR } from '../utils/pricing';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Truck, Tag } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useWishlist } from '../context/WishlistContext';
import { SafeImage } from '../components/common/SafeImage';
import { CartItemDetails } from '../components/cart/CartItemDetails';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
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
  const { showToast } = useUI();
  const [couponInput, setCouponInput] = React.useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    showToast(res.message);
    if (res.success) setCouponInput('');
  };

  const handleMoveToWishlist = (itemKey: string, product: any) => {
    toggleWishlist(product);
    removeFromCart(itemKey);
    showToast(`Moved '${product.name}' to Wishlist`);
  };

  return (
    <div className="py-12 bg-[#FAF6EF] min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A291C] font-bold mb-8 border-b border-[#C6A15B]/35 pb-4">
          Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
        </h1>

        {cart.length === 0 ? (
          <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-12 text-center space-y-4 max-w-lg mx-auto shadow-sm">
            <ShoppingBag className="w-12 h-12 text-[#C6A15B] mx-auto" />
            <h2 className="font-serif text-2xl text-[#4A291C] font-bold">Your Bag is Empty</h2>
            <p className="text-xs text-[#70432E]">
              Discover our latest Kundan, Rajwadi, and Bridal collections.
            </p>
            <Link
              to="/shop"
              className="inline-block px-8 py-3 bg-[#4A291C] text-white text-xs uppercase tracking-widest font-bold hover:bg-[#C6A15B] transition-colors"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Items List */}
            <div className="lg:col-span-8 space-y-4">
              {/* Free Shipping Alert */}
              <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-4 text-xs">
                {amountNeededForFreeShipping > 0 ? (
                  <div className="flex items-center gap-2 text-[#4A291C]">
                    <Truck className="w-4 h-4 text-[#C6A15B]" />
                    <span>
                      Add <strong className="text-[#70432E]">{formatINR(amountNeededForFreeShipping)}</strong> more to unlock <strong>FREE Express Shipping</strong>
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-[#C6A15B] font-semibold">
                    <Truck className="w-4 h-4 text-[#C6A15B]" />
                    <span>You have unlocked Complimentary Insured Express Shipping!</span>
                  </div>
                )}
              </div>

              <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 divide-y divide-[#C6A15B]/25 shadow-sm">
                {cart.map((item) => {
                  const itemKey = getCartItemKey(item);
                  return (
                  <div key={itemKey} className="p-6 flex flex-col sm:flex-row items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0 w-full">
                      <SafeImage
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-24 object-contain bg-[#FAF6EF] border border-[#C6A15B]/35 shrink-0 p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-lg font-bold text-[#4A291C] mb-1">
                          {item.product.name}
                        </h3>
                        <CartItemDetails item={item} />
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full sm:w-auto gap-6 pt-2 sm:pt-0">
                      <div className="flex items-center border border-[#C6A15B]/35 bg-white">
                        <button
                          onClick={() => updateQuantity(itemKey, item.quantity - 1)}
                          className="px-2.5 py-1 text-[#4A291C]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(itemKey, item.quantity + 1)}
                          className="px-2.5 py-1 text-[#4A291C]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => handleMoveToWishlist(itemKey, item.product)}
                        className="text-xs text-[#C6A15B] hover:underline"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => removeFromCart(itemKey)}
                        className="text-[#70432E] hover:text-[#70432E]"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-4 bg-[#FAF6EF] border border-[#C6A15B]/35 p-6 shadow-sm space-y-6 h-fit">
              <h2 className="font-serif text-xl font-bold text-[#4A291C] border-b border-[#C6A15B]/35 pb-3">
                Order Summary
              </h2>

              {/* Coupon */}
              <div>
                {activeCoupon ? (
                  <div className="flex items-center justify-between bg-[#FAF6EF] border border-[#C6A15B]/40 p-3 text-xs">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-[#C6A15B]" />
                      <span>Code <strong>{activeCoupon.code}</strong> Applied</span>
                    </div>
                    <button onClick={removeCoupon} className="text-[#70432E] font-bold">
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
                      className="flex-1 bg-white border border-[#C6A15B]/35 px-3 py-2 text-xs uppercase focus:outline-none focus:border-[#C6A15B]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#4A291C] text-white text-xs font-bold uppercase hover:bg-[#C6A15B]"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>

              {/* Calculations */}
              <div className="space-y-2 text-xs text-[#70432E] border-t border-[#C6A15B]/35 pt-4">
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
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#4A291C] font-semibold">{formatINR(subtotal)}</span>
                </div>
                {depositTotal > 0 && (
                  <div className="flex justify-between text-[#70432E] font-semibold">
                    <span>Refundable Security Deposit</span>
                    <span>{formatINR(depositTotal)}</span>
                  </div>
                )}
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#70432E] font-semibold">
                    <span>Discount</span>
                    <span>- {formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insured Shipping</span>
                  <span className="text-[#4A291C] font-semibold">
                    {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-serif font-bold text-[#4A291C] pt-3 border-t border-[#C6A15B]/35">
                  <span>Total Payable</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-[#4A291C] hover:bg-[#C6A15B] text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span>Checkout Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
