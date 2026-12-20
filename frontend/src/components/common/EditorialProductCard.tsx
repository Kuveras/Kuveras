import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import type { Product } from '../../types';
import { formatINR } from '../../utils/pricing';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';
import { SafeImage } from './SafeImage';

interface EditorialProductCardProps {
  product: Product;
  aspectRatio?: string;
}

export const EditorialProductCard: React.FC<EditorialProductCardProps> = ({
  product,
  aspectRatio = 'aspect-[4/5]',
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { setQuickViewProduct, showToast } = useUI();

  const isWishlisted = isInWishlist(product.id);
  const secondaryImage = product.images[1] || product.images[0];
  const currentImage = isHovered && product.images.length > 1 ? secondaryImage : product.images[0];

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    showToast(
      isWishlisted
        ? `Removed '${product.name}' from Wishlist`
        : `Added '${product.name}' to Wishlist`
    );
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div
      className="group relative flex flex-col h-full bg-[#FAF6EF] transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame */}
      <div className={`relative ${aspectRatio} w-full bg-[#FAF6EF] overflow-hidden cursor-pointer mb-4 border border-[#C6A15B]/30 group-hover:border-[#C6A15B] transition-colors`}>
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <SafeImage
            src={currentImage}
            alt={product.seoTitle || product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.discount > 0 && (
            <span className="bg-[#4A291C] text-[#C6A15B] text-[10px] font-semibold uppercase px-2 py-0.5 tracking-widest border border-[#C6A15B]/40 shadow-xs">
              {product.discount}% OFF
            </span>
          )}
          {product.bestseller && (
            <span className="bg-[#70432E] text-[#FAF6EF] text-[9px] font-medium uppercase px-2 py-0.5 tracking-widest shadow-xs">
              Bestseller
            </span>
          )}
          {product.newArrival && !product.bestseller && (
            <span className="bg-[#C6A15B] text-[#4A291C] text-[9px] font-semibold uppercase px-2 py-0.5 tracking-widest shadow-xs">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#FAF6EF]/90 backdrop-blur-xs border border-[#C6A15B]/35 flex items-center justify-center text-[#4A291C] hover:bg-[#70432E] hover:text-[#C6A15B] transition-colors duration-200 shadow-xs"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#C6A15B] text-[#C6A15B]' : 'stroke-[1.5]'
            }`}
          />
        </button>

        {/* Subtle Quick View hover action */}
        <div className="absolute bottom-3 left-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto">
          <button
            onClick={handleQuickView}
            className="w-full py-2 bg-[#70432E] hover:bg-[#4A291C] text-[#C6A15B] text-[11px] font-medium uppercase tracking-[0.15em] border border-[#C6A15B]/60 transition-all duration-200 flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Eye className="w-3.5 h-3.5 text-[#C6A15B]" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex-1 flex flex-col justify-between text-center px-1 pb-1">
        <div>
          <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#C6A15B] block mb-1">
            {product.category}
          </span>
          <Link
            to={`/product/${product.slug}`}
            className="font-serif text-base sm:text-lg text-[#4A291C] font-normal hover:text-[#C6A15B] transition-colors line-clamp-1 mb-1.5 block"
          >
            {product.name}
          </Link>

          {/* Pricing */}
          <div className="flex items-center justify-center gap-2">
            <span className="font-sans text-sm sm:text-base font-semibold text-[#4A291C]">
              {formatINR(product.salePrice)}
            </span>
            {product.price > product.salePrice && (
              <span className="font-sans text-xs text-[#70432E] line-through font-normal">
                {formatINR(product.price)}
              </span>
            )}
          </div>
        </div>

        {/* View Details Link */}
        <Link
          to={`/product/${product.slug}`}
          className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#70432E] group-hover:text-[#C6A15B] transition-colors flex items-center justify-center gap-1 pt-2 border-t border-[#C6A15B]/25"
        >
          <span>View Details</span>
          <span className="text-xs transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  );
};
