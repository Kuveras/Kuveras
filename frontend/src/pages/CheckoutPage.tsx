import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Truck,
  Calendar,
  CreditCard,
  Banknote,
  ShoppingBag,
} from 'lucide-react';
import { useCart, getCartItemKey } from '../context/CartContext';
import { useUI } from '../context/UIContext';
import { formatINR, formatDisplayDate } from '../utils/pricing';
import { SafeImage } from '../components/common/SafeImage';
import { CartItemDetails } from '../components/cart/CartItemDetails';

interface ConfirmedOrderItem {
  productId: string;
  name: string;
  purchaseType: 'BUY' | 'RENT';
  isRental: boolean;
  price: number;
  rentalFee: number;
  extraDayCharges: number;
  securityDeposit: number;
  rentalStartDate?: string;
  rentalEndDate?: string;
  returnDate?: string;
  rentalDays?: number;
  quantity: number;
  lineTotal: number;
}

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city?: string;
  pincode?: string;
  paymentMethod: string;
  items: ConfirmedOrderItem[];
  buySubtotal: number;
  rentalSubtotal: number;
  depositTotal: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  totalAmount: number;
  paymentStatus: string;
}

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    buySubtotal,
    rentalSubtotal,
    depositTotal,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    activeCoupon,
    clearCart,
  } = useCart();
  const { showToast } = useUI();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Online' | 'COD'>('Online');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const hasRentalItems = cart.some((item) => item.isRental);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!customerName.trim() || !email.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg('Please fill in all required delivery details.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customerName: customerName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        pincode: pincode.trim(),
        paymentMethod,
        couponCode: activeCoupon?.code || null,
        items: cart.map((item) => ({
          productId: item.product.id,
          slug: item.product.slug,
          name: item.product.name,
          quantity: item.quantity,
          isRental: Boolean(item.isRental),
          purchaseType: item.isRental ? 'RENT' : 'BUY',
          rentalStartDate: item.isRental ? item.rentalStartDate : undefined,
          rentalEndDate: item.isRental ? item.rentalEndDate : undefined,
          returnDate: item.isRental ? item.returnDate || item.rentalEndDate : undefined,
          rentalDays: item.isRental ? item.rentalDays : undefined,
        })),
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Unable to place order. Please review your details.');
      }

      setConfirmedOrder(data.data);
      clearCart();
      showToast('Order confirmed! Thank you for choosing KUVERAS.');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="py-12 bg-[#FAF8F5] min-h-screen animate-fade-in">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFFDF9] border border-[#C89B3C]/60 p-6 sm:p-10 shadow-md space-y-6">
            <div className="text-center space-y-3 border-b border-[#E8E2D9] pb-6">
              <div className="w-14 h-14 rounded-full bg-[#0B5D3B]/10 border border-[#0B5D3B]/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#0B5D3B]" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C89B3C] block">
                Order Confirmed
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl text-[#111111] font-bold">
                Thank You, {confirmedOrder.customerName}
              </h1>
              <p className="text-xs sm:text-sm text-[#6F675E]">
                Order Reference: <strong className="text-[#7A1010]">{confirmedOrder.orderNumber}</strong>
              </p>
            </div>

            {/* Preserved Order Items */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg font-bold text-[#111111]">
                Confirmed Items &amp; Schedule
              </h2>
              <div className="divide-y divide-[#E8E2D9] border border-[#E8E2D9] bg-white">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={`${item.productId}-${idx}`} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white ${
                              item.isRental ? 'bg-[#0B5D3B]' : 'bg-[#7A1010]'
                            }`}
                          >
                            {item.purchaseType}
                          </span>
                          <span className="font-serif text-base font-bold text-[#111111]">
                            {item.name}
                          </span>
                          <span className="text-xs text-[#6F675E]">× {item.quantity}</span>
                        </div>
                        {item.isRental && (
                          <div className="text-xs text-[#6F675E] flex flex-wrap gap-x-4 gap-y-1 pt-1">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" />
                              Start: <strong className="text-[#111111]">{formatDisplayDate(item.rentalStartDate)}</strong>
                            </span>
                            <span>
                              End: <strong className="text-[#111111]">{formatDisplayDate(item.rentalEndDate)}</strong>
                            </span>
                            <span>
                              Expected Return: <strong className="text-[#0B5D3B]">{formatDisplayDate(item.returnDate)}</strong>
                            </span>
                          </div>
                        )}
                      </div>
                      <span className="font-sans text-sm font-bold text-[#111111] shrink-0">
                        {formatINR(item.lineTotal)}
                      </span>
                    </div>

                    {item.isRental && (
                      <div className="text-[11px] text-[#6F675E] bg-[#FAF7F0] px-3 py-2 border border-[#E8E2D9] flex flex-wrap justify-between gap-2">
                        <span>
                          Rental Fee: <strong className="text-[#111111]">{formatINR((item.rentalFee + (item.extraDayCharges || 0)) * item.quantity)}</strong>
                        </span>
                        <span>
                          Refundable Security Deposit: <strong className="text-[#0B5D3B]">{formatINR(item.securityDeposit * item.quantity)}</strong>
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Totals Breakdown */}
            <div className="bg-[#FAF7F0] border border-[#E8E2D9] p-4 space-y-2 text-xs text-[#6F675E]">
              {confirmedOrder.buySubtotal > 0 && (
                <div className="flex justify-between">
                  <span>Purchase Subtotal (BUY)</span>
                  <span className="font-semibold text-[#111111]">{formatINR(confirmedOrder.buySubtotal)}</span>
                </div>
              )}
              {confirmedOrder.rentalSubtotal > 0 && (
                <div className="flex justify-between">
                  <span>Rental Fee Subtotal (RENT)</span>
                  <span className="font-semibold text-[#111111]">{formatINR(confirmedOrder.rentalSubtotal)}</span>
                </div>
              )}
              {confirmedOrder.depositTotal > 0 && (
                <div className="flex justify-between text-[#0B5D3B] font-semibold">
                  <span>Refundable Security Deposit</span>
                  <span>{formatINR(confirmedOrder.depositTotal)}</span>
                </div>
              )}
              {confirmedOrder.discountAmount > 0 && (
                <div className="flex justify-between text-[#7A1010] font-semibold">
                  <span>Coupon Discount</span>
                  <span>- {formatINR(confirmedOrder.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Insured Express Shipping</span>
                <span className="font-semibold text-[#111111]">
                  {confirmedOrder.shippingFee === 0 ? 'FREE' : formatINR(confirmedOrder.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-serif font-bold text-[#111111] pt-2 border-t border-[#E8E2D9]">
                <span>Total Payable ({confirmedOrder.paymentStatus})</span>
                <span>{formatINR(confirmedOrder.totalAmount)}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/shop"
                className="flex-1 py-3.5 bg-[#7A1010] hover:bg-[#540808] text-white text-xs font-bold uppercase tracking-widest text-center transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                to="/"
                className="flex-1 py-3.5 border border-[#C89B3C] text-[#111111] hover:bg-[#FAF7F0] text-xs font-bold uppercase tracking-widest text-center transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="py-16 bg-[#FAF8F5] min-h-screen">
        <div className="max-w-lg mx-auto px-4">
          <div className="bg-[#FFFDF9] border border-[#E8E2D9] p-10 text-center space-y-4 shadow-sm">
            <ShoppingBag className="w-12 h-12 text-[#C89B3C] mx-auto" />
            <h1 className="font-serif text-2xl font-bold text-[#111111]">Your Bag is Empty</h1>
            <p className="text-xs text-[#6F675E]">
              Add jewellery to purchase or rent before proceeding to checkout.
            </p>
            <Link
              to="/shop"
              className="inline-block px-8 py-3 bg-[#7A1010] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#540808] transition-colors"
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 bg-[#FAF8F5] min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-4 mb-8">
          <div>
            <Link
              to="/cart"
              className="inline-flex items-center gap-1.5 text-xs text-[#7A1010] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Shopping Bag
            </Link>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#111111] font-bold">
              Secure Checkout
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#0B5D3B] font-semibold">
            <Lock className="w-4 h-4" />
            <span>Server-Validated Pricing &amp; Rental Terms</span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Delivery & Payment Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFFDF9] border border-[#E8E2D9] p-6 shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#111111] border-b border-[#E8E2D9] pb-3">
                1. Delivery &amp; Contact Information
              </h2>

              {errorMsg && (
                <div className="p-3 bg-[#7A1010]/10 border border-[#7A1010]/30 text-xs text-[#7A1010] font-medium">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111111] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full bg-white border border-[#E8E2D9] px-3 py-2.5 text-xs focus:outline-none focus:border-[#C89B3C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111111] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full bg-white border border-[#E8E2D9] px-3 py-2.5 text-xs focus:outline-none focus:border-[#C89B3C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  className="w-full bg-white border border-[#E8E2D9] px-3 py-2.5 text-xs focus:outline-none focus:border-[#C89B3C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111111] mb-1">
                  Complete Delivery Address *
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat No., Street, Landmark"
                  className="w-full bg-white border border-[#E8E2D9] px-3 py-2.5 text-xs focus:outline-none focus:border-[#C89B3C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111111] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New Delhi"
                    className="w-full bg-white border border-[#E8E2D9] px-3 py-2.5 text-xs focus:outline-none focus:border-[#C89B3C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111111] mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="110001"
                    className="w-full bg-white border border-[#E8E2D9] px-3 py-2.5 text-xs focus:outline-none focus:border-[#C89B3C]"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-[#FFFDF9] border border-[#E8E2D9] p-6 shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#111111] border-b border-[#E8E2D9] pb-3">
                2. Payment Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Online')}
                  className={`p-4 border-2 text-left flex items-start gap-3 transition-colors cursor-pointer ${
                    paymentMethod === 'Online'
                      ? 'border-[#7A1010] bg-[#FAF0F0]/50'
                      : 'border-[#E8E2D9] bg-white'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-[#7A1010] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                      UPI / Card / NetBanking
                    </p>
                    <p className="text-[11px] text-[#6F675E] mt-0.5">
                      Instant confirmation &amp; insured dispatch
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-4 border-2 text-left flex items-start gap-3 transition-colors cursor-pointer ${
                    paymentMethod === 'COD'
                      ? 'border-[#7A1010] bg-[#FAF0F0]/50'
                      : 'border-[#E8E2D9] bg-white'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-[#0B5D3B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                      Pay on Delivery
                    </p>
                    <p className="text-[11px] text-[#6F675E] mt-0.5">
                      Pay via UPI or cash at doorstep delivery
                    </p>
                  </div>
                </button>
              </div>

              {hasRentalItems && (
                <div className="p-3 bg-[#FAF7F0] border border-[#C89B3C]/40 text-xs text-[#171512] flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0B5D3B] shrink-0 mt-0.5" />
                  <span>
                    <strong>Rental Policy:</strong> Your refundable security deposit ({formatINR(depositTotal)}) is returned within 24–48 hours after return pickup inspection.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Review & Totals */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFDF9] border border-[#E8E2D9] p-6 shadow-sm space-y-5 lg:sticky lg:top-24">
              <h2 className="font-serif text-xl font-bold text-[#111111] border-b border-[#E8E2D9] pb-3">
                Order Review ({cart.reduce((a, b) => a + b.quantity, 0)} items)
              </h2>

              <div className="divide-y divide-[#E8E2D9] max-h-[420px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={getCartItemKey(item)} className="py-4 flex gap-3">
                    <SafeImage
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-20 object-contain bg-[#FAF7F0] border border-[#E8E2D9] shrink-0 p-1"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-sm font-bold text-[#111111] mb-1">
                        {item.product.name}
                      </h3>
                      <CartItemDetails item={item} compact />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-xs text-[#6F675E] border-t border-[#E8E2D9] pt-4">
                {buySubtotal > 0 && (
                  <div className="flex justify-between">
                    <span>Purchase Subtotal (BUY)</span>
                    <span className="font-semibold text-[#111111]">{formatINR(buySubtotal)}</span>
                  </div>
                )}
                {rentalSubtotal > 0 && (
                  <div className="flex justify-between">
                    <span>Rental Fee Subtotal (RENT)</span>
                    <span className="font-semibold text-[#111111]">{formatINR(rentalSubtotal)}</span>
                  </div>
                )}
                {depositTotal > 0 && (
                  <div className="flex justify-between text-[#0B5D3B] font-semibold">
                    <span>Refundable Security Deposit</span>
                    <span>{formatINR(depositTotal)}</span>
                  </div>
                )}
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#7A1010] font-semibold">
                    <span>Coupon ({activeCoupon?.code})</span>
                    <span>- {formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="inline-flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#C89B3C]" />
                    Insured Express Shipping
                  </span>
                  <span className="font-semibold text-[#111111]">
                    {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-serif font-bold text-[#111111] pt-3 border-t border-[#E8E2D9]">
                  <span>Total Payable</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-[#7A1010] hover:bg-[#540808] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span>{submitting ? 'Validating & Placing Order...' : 'Complete Order'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
