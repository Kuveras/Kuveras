import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Heart, ShoppingBag, MessageCircle, ExternalLink, Plus, Minus, ZoomIn } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatINR, generateWhatsAppLink } from '../../utils/pricing';
import { StarRating } from '../common/StarRating';
import { SafeImage } from '../common/SafeImage';
import { ProductLightboxModal } from './ProductLightboxModal';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, showToast } = useUI();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedImageIndex(0);
    setQuantity(1);
  }, [quickViewProduct]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (!lightboxOpen) {
          setQuickViewProduct(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setQuickViewProduct, lightboxOpen]);

  if (!quickViewProduct) return null;

  const isWishlisted = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity);
    showToast(`Added ${quantity} x '${quickViewProduct.name}' to Bag`);
    setQuickViewProduct(null);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(quickViewProduct);
    showToast(
      isWishlisted
        ? `Removed '${quickViewProduct.name}' from Wishlist`
        : `Added '${quickViewProduct.name}' to Wishlist`
    );
  };

  const handleViewFullProduct = () => {
    const slug = quickViewProduct.slug;
    setQuickViewProduct(null);
    navigate(`/product/${slug}#product-information`);
  };

  const whatsappUrl = generateWhatsAppLink(
    quickViewProduct.name,
    quickViewProduct.salePrice,
    quickViewProduct.rentalPrice,
    'rental',
    '919910204680',
    quickViewProduct.rentalPeriod || '1 Day'
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Overlay Backdrop */}
      <div
        onClick={() => setQuickViewProduct(null)}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-4xl bg-[#FAF6EF] border border-[#C6A15B]/35 shadow-2xl overflow-hidden animate-fade-in z-10 max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-3 right-3 z-20 p-2 bg-white/80 hover:bg-[#4A291C] hover:text-white rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Gallery */}
        <div className="w-full md:w-1/2 p-6 bg-[#FAF6EF] flex flex-col justify-between">
          <div
            className="aspect-4/5 w-full bg-white border border-[#C6A15B]/35 overflow-hidden mb-4 relative cursor-zoom-in group select-none"
            onClick={() => setLightboxOpen(true)}
          >
            <SafeImage
              src={quickViewProduct.images[selectedImageIndex] || quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
            />
            {quickViewProduct.discount > 0 && (
              <span className="absolute top-3 left-3 bg-[#70432E] text-white text-xs font-bold uppercase px-2.5 py-1 tracking-wider pointer-events-none z-10">
                {quickViewProduct.discount}% OFF
              </span>
            )}
            <div className="absolute bottom-3 right-3 bg-black/65 backdrop-blur-sm text-white text-[11px] px-2.5 py-1.5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-full z-10 shadow-md">
              <ZoomIn className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span>Full Screen Zoom</span>
            </div>
          </div>

          {/* Thumbnails */}
          {quickViewProduct.images.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {quickViewProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-14 h-16 border overflow-hidden shrink-0 ${
                    selectedImageIndex === idx
                      ? 'border-[#C6A15B] ring-1 ring-[#C6A15B]'
                      : 'border-[#C6A15B]/35 opacity-70 hover:opacity-100'
                  }`}
                >
                  <SafeImage src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#70432E] block mb-1">
              {quickViewProduct.category}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#4A291C] font-bold mb-2">
              {quickViewProduct.name}
            </h2>

            {/* Rating */}
            <div className="mb-4">
              <StarRating rating={quickViewProduct.rating} count={quickViewProduct.reviewCount} />
            </div>

            {/* Pricing */}
            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-sans text-2xl font-bold text-[#4A291C]">
                {formatINR(quickViewProduct.salePrice)}
              </span>
              {quickViewProduct.price > quickViewProduct.salePrice && (
                <span className="font-sans text-base text-[#70432E] line-through">
                  {formatINR(quickViewProduct.price)}
                </span>
              )}
            </div>

            {/* Rental Price banner */}
            <div className="flex items-center gap-2 mb-4 border-b border-[#FAF6EF] pb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B5D3B] bg-[#0B5D3B]/10 px-2 py-0.5 border border-[#0B5D3B]/20">
                Rent (30%):
              </span>
              <span className="font-sans text-base font-bold text-[#4A291C]">
                {formatINR(quickViewProduct.rentalPrice)}
              </span>
            </div>

            {/* Short Description */}
            <p className="text-xs text-[#70432E] leading-relaxed mb-6 font-sans">
              {quickViewProduct.shortDescription || quickViewProduct.description}
            </p>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A291C]">
                Quantity:
              </span>
              <div className="flex items-center border border-[#C6A15B]/35 bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-[#4A291C] hover:bg-[#FAF6EF]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-bold text-[#4A291C]">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1.5 text-[#4A291C] hover:bg-[#FAF6EF]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-4 border-t border-[#C6A15B]/35">
            <div className="flex items-center gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3 bg-[#C6A15B] hover:bg-[#B18B48] border border-[#AD8748] text-[#4A291C] hover:text-[#4A291C] text-xs font-semibold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#4A291C]" />
                Add To Bag
              </button>
              <button
                onClick={handleWishlistToggle}
                className={`p-3 border transition-colors ${
                  isWishlisted
                    ? 'border-[#70432E] bg-[#70432E]/10 text-[#70432E]'
                    : 'border-[#C6A15B]/35 hover:border-[#4A291C] text-[#4A291C]'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#70432E]' : ''}`} />
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#FAF6EF] border border-[#C6A15B] text-[#4A291C] hover:bg-[#70432E] hover:text-[#C6A15B] text-xs font-semibold uppercase tracking-wider transition-colors flex flex-col items-center justify-center gap-1 group"
            >
              <span className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#C6A15B]" />
                Rent via WhatsApp
              </span>
              <span className="flex items-center gap-2 justify-center text-xs">
                <span className="bg-[#0B5D3B]/10 text-[#0B5D3B] border border-[#0B5D3B]/25 group-hover:bg-[#FAF6EF] text-[10px] font-bold px-2 py-0.5 tracking-wider transition-colors">30% RENTAL</span>
                <span className="font-bold">{formatINR(quickViewProduct.rentalPrice)}</span>
              </span>
            </a>

            <button
              onClick={handleViewFullProduct}
              className="w-full text-center text-xs text-[#70432E] hover:text-[#4A291C] font-semibold tracking-wider uppercase pt-2 flex items-center justify-center gap-1"
            >
              <span>View Full Product Specifications</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Quick View */}
      <ProductLightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={quickViewProduct.images}
        currentIndex={selectedImageIndex}
        onIndexChange={setSelectedImageIndex}
        productName={quickViewProduct.name}
        category={quickViewProduct.category}
      />
    </div>
  );
};
