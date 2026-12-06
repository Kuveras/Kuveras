import React from 'react';
import { Calendar, ShieldCheck, Lock } from 'lucide-react';
import type { CartItem } from '../../types';
import {
  formatINR,
  formatDisplayDate,
  calculateRentalPrice,
  calculateSecurityDeposit,
  calculateExtraRentalCharges,
  STANDARD_RENTAL_DAYS,
} from '../../utils/pricing';

interface CartItemDetailsProps {
  item: CartItem;
  compact?: boolean;
}

export const CartItemDetails: React.FC<CartItemDetailsProps> = ({ item, compact = false }) => {
  const sellingPrice = item.product.salePrice ?? item.product.price;

  if (!item.isRental) {
    const lineTotal = sellingPrice * item.quantity;
    return (
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] bg-[#7A1010] text-white">
            BUY
          </span>
          <span className="text-[11px] text-[#6F675E]">{item.product.category}</span>
        </div>

        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="text-[#6F675E]">
            Purchase Price: <strong className="text-[#171512]">{formatINR(sellingPrice)}</strong>
            {item.quantity > 1 && <span className="ml-1">× {item.quantity}</span>}
          </span>
          {!compact && (
            <span className="text-sm font-bold text-[#171512]">
              {formatINR(lineTotal)}
            </span>
          )}
        </div>
        {compact && (
          <div className="text-xs font-bold text-[#171512]">
            Total Payable: {formatINR(lineTotal)}
          </div>
        )}
      </div>
    );
  }

  const baseRentalFee = calculateRentalPrice(sellingPrice);
  const rentalDays = item.rentalDays || STANDARD_RENTAL_DAYS;
  const extraCharges = calculateExtraRentalCharges(sellingPrice, rentalDays);
  const securityDeposit = item.securityDeposit ?? calculateSecurityDeposit(sellingPrice);
  const unitRentalTotal = baseRentalFee + extraCharges;
  const lineRentalFee = unitRentalTotal * item.quantity;
  const lineDeposit = securityDeposit * item.quantity;
  const lineTotalPayable = lineRentalFee + lineDeposit;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] bg-[#0B5D3B] text-white">
          <ShieldCheck className="w-3 h-3" />
          RENT
        </span>
        <span className="text-[10px] font-semibold text-[#0B5D3B] bg-[#0B5D3B]/10 px-2 py-0.5 border border-[#0B5D3B]/20">
          {rentalDays}-Day Rental Window
        </span>
      </div>

      {/* Rental Dates Box */}
      <div className="bg-[#FAF7F0] border border-[#E8E1D8] p-2.5 text-[11px] space-y-1 text-[#171512]">
        <div className="flex items-center gap-1.5 text-[#7A1010] font-semibold">
          <Calendar className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
          <span>Rental Schedule</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-3 gap-y-0.5 text-[11px]">
          <div>
            <span className="text-[#6F675E]">Start Date: </span>
            <strong className="text-[#171512]">{formatDisplayDate(item.rentalStartDate)}</strong>
          </div>
          <div>
            <span className="text-[#6F675E]">End Date: </span>
            <strong className="text-[#171512]">{formatDisplayDate(item.rentalEndDate)}</strong>
          </div>
          <div>
            <span className="text-[#6F675E]">Return Date: </span>
            <strong className="text-[#0B5D3B]">
              {formatDisplayDate(item.returnDate || item.rentalEndDate)}
            </strong>
          </div>
        </div>
      </div>

      {/* Rental Fee & Deposit Breakdown */}
      <div className="text-[11px] space-y-1 text-[#6F675E] pt-0.5">
        <div className="flex justify-between gap-2">
          <span>
            Rental Fee (30%{item.quantity > 1 ? ` × ${item.quantity}` : ''}):
          </span>
          <span className="font-semibold text-[#171512]">
            {formatINR(baseRentalFee * item.quantity)}
          </span>
        </div>

        {extraCharges > 0 && (
          <div className="flex justify-between gap-2">
            <span>
              Extended Days ({rentalDays - STANDARD_RENTAL_DAYS} extra day
              {rentalDays - STANDARD_RENTAL_DAYS > 1 ? 's' : ''}):
            </span>
            <span className="font-semibold text-[#171512]">
              {formatINR(extraCharges * item.quantity)}
            </span>
          </div>
        )}

        <div className="flex justify-between gap-2">
          <span className="inline-flex items-center gap-1">
            <Lock className="w-3 h-3 text-[#C89B3C]" />
            Refundable Security Deposit{item.quantity > 1 ? ` (× ${item.quantity})` : ''}:
          </span>
          <span className="font-semibold text-[#171512]">{formatINR(lineDeposit)}</span>
        </div>

        <div className="flex justify-between gap-2 pt-1 border-t border-[#EDE3D4] text-xs font-bold text-[#171512]">
          <span>Item Total Payable:</span>
          <span className="text-[#0B5D3B]">{formatINR(lineTotalPayable)}</span>
        </div>
      </div>
    </div>
  );
};
