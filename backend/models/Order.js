import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String },
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String },
    pincode: { type: String },
    paymentMethod: { type: String, default: 'Online' },
    couponCode: { type: String, default: null },
    items: [
      {
        productId: { type: String, required: true },
        slug: { type: String },
        name: { type: String, required: true },
        purchaseType: { type: String, enum: ['BUY', 'RENT'], required: true },
        isRental: { type: Boolean, required: true, default: false },
        price: { type: Number, required: true },
        rentalFee: { type: Number, default: 0 },
        extraDayCharges: { type: Number, default: 0 },
        securityDeposit: { type: Number, default: 0 },
        rentalStartDate: { type: String },
        rentalEndDate: { type: String },
        returnDate: { type: String },
        rentalDays: { type: Number },
        quantity: { type: Number, default: 1, min: 1 },
        lineTotal: { type: Number, required: true }
      }
    ],
    buySubtotal: { type: Number, default: 0 },
    rentalSubtotal: { type: Number, default: 0 },
    depositTotal: { type: Number, default: 0 },
    subtotal: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    baseShippingFee: { type: Number, default: 0 },
    deliveryDiscount: { type: Number, default: 0 },
    shippingFee: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    advanceAmount: { type: Number, default: 0 },
    remainingBalance: { type: Number, default: 0 },
    paymentStatus: { type: String, default: 'Pending' },
    orderStatus: { type: String, default: 'Processing' }
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
