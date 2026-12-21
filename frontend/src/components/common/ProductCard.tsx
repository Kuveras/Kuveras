import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, MessageCircle } from 'lucide-react';
import type { Product } from '../../types';
import { formatINR, generateWhatsAppLink } from '../../utils/pricing';
import { StarRating } from './StarRating';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { setQuickViewProduct, showToast } = useUI();

  const isWishlisted = isInWishlist(product.id);
  const secondaryImage = product.images[1] || product.images[0];
  const currentImage = isHovered && product.images.length > 1 ? secondaryImage : product.images[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`Added '${product.name}' to your Shopping Bag`);
  };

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

  const whatsappUrl = generateWhatsAppLink(
    product.name,
    product.salePrice,
    product.rentalPrice,
    'rental',
    '919910204680',
    product.rentalPeriod || '1 Day'
  );

  return (
    <div
      className="group relative bg-[#FAF6EF] border border-[#C6A15B]/35 rounded-none overflow-hidden flex flex-col transition-all duration-300 hover:border-[#C6A15B] hover:shadow-md"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-4/5 w-full bg-[#FAF6EF] overflow-hidden cursor-pointer">
        <Link to={`/product/${product.slug}`}>
          <SafeImage
            src={currentImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Discount / Category Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 pointer-events-none">
          {product.discount > 0 && (
            <span className="bg-[#4A291C] text-[#C6A15B] text-[11px] font-bold uppercase px-2.5 py-1 tracking-wider border border-[#C6A15B]/50 shadow-2xs">
              {product.discount}% OFF
            </span>
          )}
          {product.bestseller && (
            <span className="bg-[#FAF6EF] text-[#70432E] text-[10px] font-bold uppercase px-2.5 py-0.5 tracking-wider border border-[#C6A15B]/60 shadow-2xs">
              Bestseller
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={handleWishlistToggle}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 z-10 w-9 h-9 bg-[#FAF6EF]/95 backdrop-blur-xs rounded-full flex items-center justify-center text-[#4A291C] border border-[#C6A15B]/40 hover:bg-[#70432E] hover:text-[#C6A15B] transition-colors duration-200 shadow-xs cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#C6A15B] text-[#C6A15B]' : ''
            }`}
          />
        </button>

        {/* Quick View Button */}
        <div className="absolute bottom-3 left-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
          <button
            onClick={handleQuickView}
            className="w-full py-2 bg-[#FAF6EF]/95 backdrop-blur-md text-[#4A291C] text-xs font-semibold uppercase tracking-widest hover:bg-[#70432E] hover:text-[#C6A15B] transition-colors shadow-md border border-[#C6A15B]/60 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#C6A15B]" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col justify-between text-center bg-[#FAF6EF]">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C6A15B] block mb-1">
            {product.category}
          </span>
          <Link
            to={`/product/${product.slug}`}
            className="font-serif text-lg text-[#4A291C] font-normal hover:text-[#70432E] transition-colors line-clamp-1 mb-1.5 block cursor-pointer"
          >
            {product.name}
          </Link>

          {/* Rating */}
          <div className="flex justify-center mb-2">
            <StarRating rating={product.rating} count={product.reviewCount} />
          </div>

          {/* Price Block: Keeps original/actual jewellery price visible and clearly displays rental price next to it */}
          <div className="flex flex-col items-center justify-center gap-0.5 mb-2.5">
            <div className="flex items-center justify-center gap-2">
              <span className="font-sans text-base font-bold text-[#4A291C]">
                {formatINR(product.salePrice)}
              </span>
              {product.price > product.salePrice && (
                <span className="font-sans text-xs text-[#70432E] line-through">
                  {formatINR(product.price)}
                </span>
              )}
            </div>
            <div className="text-[11px] font-medium text-[#0B5D3B] flex items-center justify-center gap-1">
              <span className="text-[#0B5D3B] font-semibold">Rent (30%):</span>
              <span className="font-bold text-[#4A291C]">{formatINR(product.rentalPrice)}</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-2 pt-2 border-t border-[#C6A15B]/25">
          {/* Primary Button: Champagne Gold with Deep Chestnut Brown Text */}
          <button
            onClick={handleAddToCart}
            className="w-full py-2.5 bg-[#C6A15B] hover:bg-[#B18B48] text-[#4A291C] hover:text-[#4A291C] border border-[#AD8748] text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#4A291C]" />
            Add To Cart
          </button>

          {/* Secondary Button: Warm Ivory with Gold Border & Chestnut Hover */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-full py-2 bg-[#FAF6EF] border border-[#C6A15B] text-[#4A291C] hover:bg-[#70432E] hover:text-[#C6A15B] text-[11px] font-bold uppercase tracking-wider transition-all duration-300 flex flex-col items-center justify-center gap-0.5 cursor-pointer group/rent"
          >
            <span className="flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-[#C6A15B]" />
              Rent Via WhatsApp
            </span>
            <span className="flex items-center gap-1.5 justify-center text-[10px]">
              <span className="font-bold text-[#0B5D3B] bg-[#0B5D3B]/10 group-hover/rent:bg-[#FAF6EF] px-1.5 py-0.5 tracking-wider transition-colors">30% RENTAL</span>
              <span className="font-bold text-xs text-[#4A291C] group-hover/rent:text-[#C6A15B]">{formatINR(product.rentalPrice)}</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};
