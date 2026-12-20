import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, ArrowRight } from 'lucide-react';

export const PromotionalBanner: React.FC = () => {
  return (
    <section className="py-16 bg-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#4A291C] text-white border border-[#C6A15B]/40 overflow-hidden shadow-2xl">
          {/* Subtle Yantra Decorative Line */}
          <div className="absolute top-0 right-0 w-80 h-80 border border-[#C6A15B]/10 rounded-full -mr-16 -mt-16 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 space-y-6 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C6A15B]/20 border border-[#C6A15B]/40 text-[#C6A15B] text-xs font-bold uppercase tracking-widest">
                <Gift className="w-4 h-4 text-[#C6A15B]" />
                <span>Royal Gifting & Bridal Edition</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#FAF6EF] font-bold leading-tight">
                TIMELESS JEWELLERY <br />
                <span className="italic font-normal text-[#C6A15B]">FOR YOUR SPECIAL MOMENTS</span>
              </h2>

              <p className="text-xs sm:text-sm text-[#FAF6EF]/80 leading-relaxed max-w-lg font-sans">
                From traditional elegance to contemporary grace. Whether selecting an heirloom gift or completing your bridal wedding day trousseau, Kuveras offers certified craftsmanship and express insured shipping.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/shop?category=Bridal+%2F+Wedding"
                  className="px-8 py-3.5 bg-[#C6A15B] hover:bg-[#C6A15B] text-[#4A291C] text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2 shadow-md"
                >
                  <span>EXPLORE COLLECTION</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/shop?category=Kundan"
                  className="px-6 py-3.5 border border-[#C6A15B] text-[#FAF6EF] hover:bg-[#C6A15B]/10 text-xs font-bold uppercase tracking-widest transition-colors"
                >
                  Shop Kundan Gifts
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative h-72 lg:h-full min-h-[360px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80"
                alt="Kuveras Bridal Jewellery Gift Campaign"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#4A291C] via-transparent to-transparent lg:w-1/2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
