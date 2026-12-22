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
  baseShippingFee?: number;
  deliveryDiscount?: number;
  shippingFee: number;
  totalAmount: number;
  advanceAmount?: number;
  remainingBalance?: number;
  paymentStatus: string;
}

const FULL_ONLINE_DELIVERY_DISCOUNT = 70;
const PARTIAL_ADVANCE_AMOUNT = 350;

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
  const [paymentMethod, setPaymentMethod] = useState<'Online' | 'Advance350'>('Online');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const hasRentalItems = cart.some((item) => item.isRental);

  // Dynamic delivery discount & split-payment calculations
  const baseShippingFee = shippingFee;
  const deliveryDiscount =
    paymentMethod === 'Online' && baseShippingFee > 0
      ? Math.min(FULL_ONLINE_DELIVERY_DISCOUNT, baseShippingFee)
      : 0;
  const effectiveShippingFee = Math.max(0, baseShippingFee - deliveryDiscount);
  const finalTotal = Math.max(0, total - deliveryDiscount);
  const advancePayableNow =
    paymentMethod === 'Online'
      ? finalTotal
      : Math.min(PARTIAL_ADVANCE_AMOUNT, finalTotal);
  const remainingOnDelivery = Math.max(0, finalTotal - advancePayableNow);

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
      <div className="py-12 bg-[#FAF6EF] min-h-screen animate-fade-in">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF6EF] border border-[#C6A15B]/60 p-6 sm:p-10 shadow-md space-y-6">
            <div className="text-center space-y-3 border-b border-[#C6A15B]/35 pb-6">
              <div className="w-14 h-14 rounded-full bg-[#70432E]/10 border border-[#70432E]/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#70432E]" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C6A15B] block">
                Order Confirmed
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl text-[#4A291C] font-bold">
                Thank You, {confirmedOrder.customerName}
              </h1>
              <p className="text-xs sm:text-sm text-[#70432E]">
                Order Reference: <strong className="text-[#70432E]">{confirmedOrder.orderNumber}</strong>
              </p>
            </div>

            {/* Preserved Order Items */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg font-bold text-[#4A291C]">
                Confirmed Items &amp; Schedule
              </h2>
              <div className="divide-y divide-[#C6A15B]/25 border border-[#C6A15B]/35 bg-white">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={`${item.productId}-${idx}`} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white ${
                              item.isRental ? 'bg-[#70432E]' : 'bg-[#70432E]'
                            }`}
                          >
                            {item.purchaseType}
                          </span>
                          <span className="font-serif text-base font-bold text-[#4A291C]">
                            {item.name}
                          </span>
                          <span className="text-xs text-[#70432E]">× {item.quantity}</span>
                        </div>
                        {item.isRental && (
                          <div className="text-xs text-[#70432E] flex flex-wrap gap-x-4 gap-y-1 pt-1">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#C6A15B]" />
                              Start: <strong className="text-[#4A291C]">{formatDisplayDate(item.rentalStartDate)}</strong>
                            </span>
                            <span>
                              End: <strong className="text-[#4A291C]">{formatDisplayDate(item.rentalEndDate)}</strong>
                            </span>
                            <span>
                              Expected Return: <strong className="text-[#70432E]">{formatDisplayDate(item.returnDate)}</strong>
                            </span>
                          </div>
                        )}
                      </div>
                      <span className="font-sans text-sm font-bold text-[#4A291C] shrink-0">
                        {formatINR(item.lineTotal)}
                      </span>
                    </div>

                    {item.isRental && (
                      <div className="text-[11px] text-[#70432E] bg-[#FAF6EF] px-3 py-2 border border-[#C6A15B]/35 flex flex-wrap justify-between gap-2">
                        <span>
                          Rental Fee: <strong className="text-[#4A291C]">{formatINR((item.rentalFee + (item.extraDayCharges || 0)) * item.quantity)}</strong>
                        </span>
                        <span>
                          Refundable Security Deposit: <strong className="text-[#70432E]">{formatINR(item.securityDeposit * item.quantity)}</strong>
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Totals Breakdown */}
            <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-4 space-y-2 text-xs text-[#70432E]">
              {confirmedOrder.buySubtotal > 0 && (
                <div className="flex justify-between">
                  <span>Purchase Subtotal (BUY)</span>
                  <span className="font-semibold text-[#4A291C]">{formatINR(confirmedOrder.buySubtotal)}</span>
                </div>
              )}
              {confirmedOrder.rentalSubtotal > 0 && (
                <div className="flex justify-between">
                  <span>Rental Fee Subtotal (RENT)</span>
                  <span className="font-semibold text-[#4A291C]">{formatINR(confirmedOrder.rentalSubtotal)}</span>
                </div>
              )}
              {confirmedOrder.depositTotal > 0 && (
                <div className="flex justify-between text-[#70432E] font-semibold">
                  <span>Refundable Security Deposit</span>
                  <span>{formatINR(confirmedOrder.depositTotal)}</span>
                </div>
              )}
              {confirmedOrder.discountAmount > 0 && (
                <div className="flex justify-between text-[#70432E] font-semibold">
                  <span>Coupon Discount</span>
                  <span>- {formatINR(confirmedOrder.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Insured Express Shipping</span>
                <span className="font-semibold text-[#4A291C]">
                  {confirmedOrder.shippingFee === 0 ? (
                    'FREE'
                  ) : (confirmedOrder.deliveryDiscount ?? 0) > 0 ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="line-through text-[#70432E]/70">
                        {formatINR(confirmedOrder.baseShippingFee ?? confirmedOrder.shippingFee + (confirmedOrder.deliveryDiscount ?? 0))}
                      </span>
                      <span>{formatINR(confirmedOrder.shippingFee)}</span>
                    </span>
                  ) : (
                    formatINR(confirmedOrder.shippingFee)
                  )}
                </span>
              </div>
              {(confirmedOrder.deliveryDiscount ?? 0) > 0 && (
                <div className="flex justify-between text-[#0B5D3B] font-semibold">
                  <span>Full Online Payment Incentive (₹70 OFF on Delivery)</span>
                  <span>- {formatINR(confirmedOrder.deliveryDiscount ?? 0)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-serif font-bold text-[#4A291C] pt-2 border-t border-[#C6A15B]/35">
                <span>Order Total ({confirmedOrder.paymentStatus})</span>
                <span>{formatINR(confirmedOrder.totalAmount)}</span>
              </div>
              {confirmedOrder.paymentMethod === 'Advance350' && (
                <div className="pt-2 border-t border-[#C6A15B]/25 space-y-1 text-xs">
                  <div className="flex justify-between font-semibold text-[#4A291C]">
                    <span>Advance Paid Online</span>
                    <span>{formatINR(confirmedOrder.advanceAmount ?? PARTIAL_ADVANCE_AMOUNT)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#70432E]">
                    <span>Remaining Balance on Delivery</span>
                    <span>{formatINR(confirmedOrder.remainingBalance ?? 0)}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/shop"
                className="flex-1 py-3.5 bg-[#70432E] hover:bg-[#4A291C] text-white text-xs font-bold uppercase tracking-widest text-center transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                to="/"
                className="flex-1 py-3.5 border border-[#C6A15B] text-[#4A291C] hover:bg-[#FAF6EF] text-xs font-bold uppercase tracking-widest text-center transition-colors"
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
      <div className="py-16 bg-[#FAF6EF] min-h-screen">
        <div className="max-w-lg mx-auto px-4">
          <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-10 text-center space-y-4 shadow-sm">
            <ShoppingBag className="w-12 h-12 text-[#C6A15B] mx-auto" />
            <h1 className="font-serif text-2xl font-bold text-[#4A291C]">Your Bag is Empty</h1>
            <p className="text-xs text-[#70432E]">
              Add jewellery to purchase or rent before proceeding to checkout.
            </p>
            <Link
              to="/shop"
              className="inline-block px-8 py-3 bg-[#70432E] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#4A291C] transition-colors"
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 bg-[#FAF6EF] min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-b border-[#C6A15B]/35 pb-4 mb-8">
          <div>
            <Link
              to="/cart"
              className="inline-flex items-center gap-1.5 text-xs text-[#70432E] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Shopping Bag
            </Link>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#4A291C] font-bold">
              Secure Checkout
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#70432E] font-semibold">
            <Lock className="w-4 h-4" />
            <span>Server-Validated Pricing &amp; Rental Terms</span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Delivery & Payment Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-6 shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#4A291C] border-b border-[#C6A15B]/35 pb-3">
                1. Delivery &amp; Contact Information
              </h2>

              {errorMsg && (
                <div className="p-3 bg-[#70432E]/10 border border-[#70432E]/30 text-xs text-[#70432E] font-medium">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A291C] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full bg-white border border-[#C6A15B]/35 px-3 py-2.5 text-xs focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A291C] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full bg-white border border-[#C6A15B]/35 px-3 py-2.5 text-xs focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A291C] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  className="w-full bg-white border border-[#C6A15B]/35 px-3 py-2.5 text-xs focus:outline-none focus:border-[#C6A15B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A291C] mb-1">
                  Complete Delivery Address *
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat No., Street, Landmark"
                  className="w-full bg-white border border-[#C6A15B]/35 px-3 py-2.5 text-xs focus:outline-none focus:border-[#C6A15B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A291C] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New Delhi"
                    className="w-full bg-white border border-[#C6A15B]/35 px-3 py-2.5 text-xs focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A291C] mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="110001"
                    className="w-full bg-white border border-[#C6A15B]/35 px-3 py-2.5 text-xs focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-6 shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#4A291C] border-b border-[#C6A15B]/35 pb-3">
                2. Payment Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Online')}
                  className={`p-4 border-2 text-left flex items-start gap-3 transition-colors cursor-pointer relative ${
                    paymentMethod === 'Online'
                      ? 'border-[#70432E] bg-[#FAF6EF]'
                      : 'border-[#C6A15B]/35 bg-white hover:border-[#C6A15B]'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-[#70432E] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="text-xs font-bold text-[#4A291C] uppercase tracking-wider">
                        Full Online Payment
                      </p>
                      <span className="bg-[#0B5D3B]/10 text-[#0B5D3B] border border-[#0B5D3B]/25 text-[10px] font-bold px-1.5 py-0.5 uppercase tracking-wider">
                        ₹70 OFF on Delivery Charges
                      </span>
                    </div>
                    <p className="text-[11px] text-[#70432E]">
                      Pay full order amount via UPI / Card / NetBanking &amp; save ₹70 on delivery.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Advance350')}
                  className={`p-4 border-2 text-left flex items-start gap-3 transition-colors cursor-pointer ${
                    paymentMethod === 'Advance350'
                      ? 'border-[#70432E] bg-[#FAF6EF]'
                      : 'border-[#C6A15B]/35 bg-white hover:border-[#C6A15B]'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-[#70432E] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#4A291C] uppercase tracking-wider">
                      Pay ₹350 Advance + Rest on Delivery
                    </p>
                    <p className="text-[11px] text-[#70432E]">
                      Pay ₹350 upfront now · Remaining {formatINR(Math.max(0, total - Math.min(PARTIAL_ADVANCE_AMOUNT, total)))} on delivery.
                    </p>
                  </div>
                </button>
              </div>

              {hasRentalItems && (
                <div className="p-3 bg-[#FAF6EF] border border-[#C6A15B]/40 text-xs text-[#4A291C] flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#70432E] shrink-0 mt-0.5" />
                  <span>
                    <strong>Rental Policy:</strong> Your refundable security deposit ({formatINR(depositTotal)}) is returned within 24–48 hours after return pickup inspection.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Review & Totals */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-6 shadow-sm space-y-5 lg:sticky lg:top-24">
              <h2 className="font-serif text-xl font-bold text-[#4A291C] border-b border-[#C6A15B]/35 pb-3">
                Order Review ({cart.reduce((a, b) => a + b.quantity, 0)} items)
              </h2>

              <div className="divide-y divide-[#C6A15B]/25 max-h-[420px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={getCartItemKey(item)} className="py-4 flex gap-3">
                    <SafeImage
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-20 object-contain bg-[#FAF6EF] border border-[#C6A15B]/35 shrink-0 p-1"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-sm font-bold text-[#4A291C] mb-1">
                        {item.product.name}
                      </h3>
                      <CartItemDetails item={item} compact />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-xs text-[#70432E] border-t border-[#C6A15B]/35 pt-4">
                {buySubtotal > 0 && (
                  <div className="flex justify-between">
                    <span>Purchase Subtotal (BUY)</span>
                    <span className="font-semibold text-[#4A291C]">{formatINR(buySubtotal)}</span>
                  </div>
                )}
                {rentalSubtotal > 0 && (
                  <div className="flex justify-between">
                    <span>Rental Fee Subtotal (RENT)</span>
                    <span className="font-semibold text-[#4A291C]">{formatINR(rentalSubtotal)}</span>
                  </div>
                )}
                {depositTotal > 0 && (
                  <div className="flex justify-between text-[#70432E] font-semibold">
                    <span>Refundable Security Deposit</span>
                    <span>{formatINR(depositTotal)}</span>
                  </div>
                )}
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#70432E] font-semibold">
                    <span>Coupon ({activeCoupon?.code})</span>
                    <span>- {formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="inline-flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#C6A15B]" />
                    Insured Express Shipping
                  </span>
                  <span className="font-semibold text-[#4A291C]">
                    {effectiveShippingFee === 0 ? (
                      'FREE'
                    ) : deliveryDiscount > 0 ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="line-through text-[#70432E]/70">{formatINR(baseShippingFee)}</span>
                        <span>{formatINR(effectiveShippingFee)}</span>
                      </span>
                    ) : (
                      formatINR(effectiveShippingFee)
                    )}
                  </span>
                </div>
                {deliveryDiscount > 0 && (
                  <div className="flex justify-between text-[#0B5D3B] font-semibold">
                    <span>₹70 OFF on Delivery Charges (Full Online)</span>
                    <span>- {formatINR(deliveryDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-serif font-bold text-[#4A291C] pt-3 border-t border-[#C6A15B]/35">
                  <span>Order Total</span>
                  <span>{formatINR(finalTotal)}</span>
                </div>
                {paymentMethod === 'Advance350' ? (
                  <div className="pt-2 border-t border-[#C6A15B]/25 space-y-1.5 bg-[#C6A15B]/10 p-3">
                    <div className="flex justify-between text-xs font-bold text-[#4A291C]">
                      <span>Pay Now (₹350 Advance)</span>
                      <span>{formatINR(advancePayableNow)}</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold text-[#70432E]">
                      <span>Remaining Balance on Delivery</span>
                      <span>{formatINR(remainingOnDelivery)}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between text-xs font-bold text-[#4A291C] pt-1">
                    <span>Payable Online Now</span>
                    <span>{formatINR(advancePayableNow)}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-[#70432E] hover:bg-[#4A291C] disabled:opacity-60 text-[#C6A15B] border border-[#C6A15B]/60 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span>
                  {submitting
                    ? 'Validating & Placing Order...'
                    : paymentMethod === 'Advance350'
                    ? `Pay ${formatINR(advancePayableNow)} Advance & Place Order`
                    : `Pay ${formatINR(advancePayableNow)} Online & Place Order`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
