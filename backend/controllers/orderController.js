import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import {
  calculateRentalPrice,
  calculateSecurityDeposit,
  calculateRentalDays,
  calculateExtraRentalCharges,
  calculateDiscount,
  getCanonicalProductMap,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  FULL_ONLINE_DELIVERY_DISCOUNT,
  PARTIAL_ADVANCE_AMOUNT,
} from '../utils/pricing.js';

const isValidISODate = (str) => typeof str === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(str);

// @desc    Create new order with strict server-side BUY/RENT & pricing validation
// @route   POST /api/orders
// @access  Public
export const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      email,
      phone,
      address,
      city,
      pincode,
      paymentMethod,
      couponCode,
      items,
    } = req.body;

    if (!customerName || !email || !phone || !address) {
      return res.status(400).json({
        success: false,
        message: 'Customer name, email, phone, and address are required.',
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item.',
      });
    }

    const catalogMap = getCanonicalProductMap();
    const isDbConnected = mongoose.connection.readyState === 1;

    const validatedItems = [];
    let buySubtotal = 0;
    let rentalSubtotal = 0;
    let depositTotal = 0;

    for (const rawItem of items) {
      const quantity = Number(rawItem.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: `Invalid quantity for item ${rawItem.name || rawItem.productId || 'unknown'}.`,
        });
      }

      const isRental = Boolean(rawItem.isRental);
      const purchaseType = isRental ? 'RENT' : 'BUY';

      // Look up canonical product from MongoDB (if connected) or canonical catalog
      let canonicalProduct = null;
      if (isDbConnected && rawItem.productId && mongoose.Types.ObjectId.isValid(rawItem.productId)) {
        canonicalProduct = await Product.findById(rawItem.productId).lean();
      }
      if (!canonicalProduct) {
        canonicalProduct =
          catalogMap.get(rawItem.productId) ||
          (rawItem.slug ? catalogMap.get(rawItem.slug) : null);
      }

      if (!canonicalProduct) {
        return res.status(400).json({
          success: false,
          message: `Product not found on server: ${rawItem.productId || rawItem.name}`,
        });
      }

      const sellingPrice = Number(canonicalProduct.salePrice ?? canonicalProduct.price);
      if (!sellingPrice || Number.isNaN(sellingPrice) || sellingPrice <= 0) {
        return res.status(400).json({
          success: false,
          message: `Invalid server price for product: ${canonicalProduct.name}`,
        });
      }

      if (isRental) {
        const { rentalStartDate, rentalEndDate, returnDate } = rawItem;
        const effectiveReturnDate = returnDate || rentalEndDate;

        if (!isValidISODate(rentalStartDate) || !isValidISODate(rentalEndDate) || !isValidISODate(effectiveReturnDate)) {
          return res.status(400).json({
            success: false,
            message: `Rental dates (start, end, return) are required for rented item: ${canonicalProduct.name}`,
          });
        }

        if (effectiveReturnDate < rentalStartDate || rentalEndDate < rentalStartDate) {
          return res.status(400).json({
            success: false,
            message: `Return date cannot be earlier than rental start date for: ${canonicalProduct.name}`,
          });
        }

        const rentalDays = calculateRentalDays(rentalStartDate, rentalEndDate);
        const rentalFee = calculateRentalPrice(sellingPrice);
        const extraDayCharges = calculateExtraRentalCharges(sellingPrice, rentalDays);
        const securityDeposit = calculateSecurityDeposit(sellingPrice);
        const unitRentalCost = rentalFee + extraDayCharges;
        const lineTotal = (unitRentalCost + securityDeposit) * quantity;

        rentalSubtotal += unitRentalCost * quantity;
        depositTotal += securityDeposit * quantity;

        validatedItems.push({
          productId: canonicalProduct.id || String(canonicalProduct._id),
          slug: canonicalProduct.slug || rawItem.slug,
          name: canonicalProduct.name,
          purchaseType,
          isRental: true,
          price: unitRentalCost,
          rentalFee,
          extraDayCharges,
          securityDeposit,
          rentalStartDate,
          rentalEndDate,
          returnDate: effectiveReturnDate,
          rentalDays,
          quantity,
          lineTotal,
        });
      } else {
        const lineTotal = sellingPrice * quantity;
        buySubtotal += lineTotal;

        validatedItems.push({
          productId: canonicalProduct.id || String(canonicalProduct._id),
          slug: canonicalProduct.slug || rawItem.slug,
          name: canonicalProduct.name,
          purchaseType,
          isRental: false,
          price: sellingPrice,
          rentalFee: 0,
          extraDayCharges: 0,
          securityDeposit: 0,
          quantity,
          lineTotal,
        });
      }
    }

    const normalizedPaymentMethod =
      paymentMethod === 'Advance350' || paymentMethod === 'COD' ? paymentMethod : 'Online';

    const subtotal = buySubtotal + rentalSubtotal;
    const { discountAmount, appliedCoupon } = calculateDiscount(subtotal, couponCode);
    const baseShippingFee = subtotal > FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
    const deliveryDiscount =
      normalizedPaymentMethod === 'Online' && baseShippingFee > 0
        ? Math.min(FULL_ONLINE_DELIVERY_DISCOUNT, baseShippingFee)
        : 0;
    const shippingFee = Math.max(0, baseShippingFee - deliveryDiscount);
    const totalAmount = Math.max(0, subtotal - discountAmount + shippingFee + depositTotal);
    const advanceAmount =
      normalizedPaymentMethod === 'Online'
        ? totalAmount
        : normalizedPaymentMethod === 'Advance350'
        ? Math.min(PARTIAL_ADVANCE_AMOUNT, totalAmount)
        : 0;
    const remainingBalance = Math.max(0, totalAmount - advanceAmount);
    const orderNumber = `KVR-${Date.now().toString().slice(-6)}`;

    const paymentStatusLabel =
      normalizedPaymentMethod === 'Online'
        ? 'Paid Full Online'
        : normalizedPaymentMethod === 'Advance350'
        ? `₹${PARTIAL_ADVANCE_AMOUNT} Advance · Rest on Delivery`
        : 'Pay on Delivery';

    const orderPayload = {
      orderNumber,
      customerName: String(customerName).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      address: String(address).trim(),
      city: city ? String(city).trim() : '',
      pincode: pincode ? String(pincode).trim() : '',
      paymentMethod: normalizedPaymentMethod,
      couponCode: appliedCoupon,
      items: validatedItems,
      buySubtotal,
      rentalSubtotal,
      depositTotal,
      subtotal,
      discountAmount,
      baseShippingFee,
      deliveryDiscount,
      shippingFee,
      totalAmount,
      advanceAmount,
      remainingBalance,
      paymentStatus: paymentStatusLabel,
      orderStatus: 'Processing',
    };

    if (isDbConnected) {
      const order = await Order.create(orderPayload);
      return res.status(201).json({ success: true, persisted: true, data: order });
    }

    return res.status(201).json({
      success: true,
      persisted: false,
      data: {
        _id: orderNumber,
        ...orderPayload,
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Fetch all orders
// @route   GET /api/orders
// @access  Public (or Admin)
export const getOrders = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, count: 0, data: [] });
    }
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
