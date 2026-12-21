import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/common/ProductCard';
import { SafeImage } from '../components/common/SafeImage';
import { ProductLightboxModal } from '../components/modals/ProductLightboxModal';
import { Accordion } from '../components/common/Accordion';
import { StarRating } from '../components/common/StarRating';
import { SeoHead } from '../components/common/SeoHead';
import {
  formatINR,
  generateWhatsAppLink,
  calculateRentalPrice,
  calculateSecurityDeposit,
  calculateRentalDays,
  calculateExtraRentalCharges,
  addDaysToISO,
  formatDisplayDate,
} from '../utils/pricing';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUI } from '../context/UIContext';
import {
  Heart,
  ShoppingBag,
  MessageCircle,
  Truck,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  CheckCircle2,
  Share2,
  ZoomIn,
  Images,
  ShieldCheck,
  Sparkles,
  Repeat,
  Package,
  Calendar,
  Lock,
  Award,
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast, openCart } = useUI();

  const { getProductBySlug, products } = useProducts();
  const product = getProductBySlug(slug || '') || products[0];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [pdpHoverZoom, setPdpHoverZoom] = useState({ isHovered: false, x: 50, y: 50 });
  const [pdpTouchScale, setPdpTouchScale] = useState(1);
  const [pdpTouchTranslate, setPdpTouchTranslate] = useState({ x: 0, y: 0 });
  const pdpTouchRef = useRef({ dist: 0, x: 0, y: 0, scale: 1, tx: 0, ty: 0, lastTap: 0 });
  const [shoppingMode, setShoppingMode] = useState<'buy' | 'rent'>('buy');

  const getTodayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const todayISO = getTodayISO();
  const defaultStartISO = addDaysToISO(todayISO, 1);
  const [rentalStartDate, setRentalStartDate] = useState<string>(defaultStartISO);
  const [rentalEndDate, setRentalEndDate] = useState<string>(addDaysToISO(defaultStartISO, 2));
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
      setPincodeResult({ ok: false, msg: 'Please enter a valid 6-digit Indian pincode.' });
      return;
    }
    if (/^(110|121|122|201)/.test(cleaned)) {
      setPincodeResult({
        ok: true,
        msg: `Delivery to ${cleaned}: Delhi NCR Express Doorstep Delivery in 1–2 days (Free on rentals & orders ≥ ₹3,000).`,
      });
    } else if (/^(400|560|500|600|700|411|380|302|160)/.test(cleaned)) {
      setPincodeResult({
        ok: true,
        msg: `Delivery to ${cleaned}: Insured Express Courier in 2–4 business days (Free above ₹3,000).`,
      });
    } else {
      setPincodeResult({
        ok: true,
        msg: `Delivery to ${cleaned}: Insured Pan-India Courier in 4–6 business days via Bluedart/Delhivery.`,
      });
    }
  };

  const handlePdpMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (pdpTouchScale > 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPdpHoverZoom({ isHovered: true, x, y });
  };

  const handlePdpMouseLeave = () => {
    setPdpHoverZoom({ isHovered: false, x: 50, y: 50 });
  };

  const handlePdpTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (e.touches.length === 1) {
      if (now - pdpTouchRef.current.lastTap < 300) {
        if (pdpTouchScale > 1) {
          setPdpTouchScale(1);
          setPdpTouchTranslate({ x: 0, y: 0 });
        } else {
          setPdpTouchScale(2);
        }
        pdpTouchRef.current.lastTap = 0;
        return;
      }
      pdpTouchRef.current.lastTap = now;
      if (pdpTouchScale > 1) {
        pdpTouchRef.current.x = e.touches[0].clientX;
        pdpTouchRef.current.y = e.touches[0].clientY;
        pdpTouchRef.current.tx = pdpTouchTranslate.x;
        pdpTouchRef.current.ty = pdpTouchTranslate.y;
      }
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      pdpTouchRef.current.dist = dist;
      pdpTouchRef.current.scale = pdpTouchScale;
    }
  };

  const handlePdpTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pdpTouchRef.current.dist > 0) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const nextScale = Math.max(1, Math.min(3.2, pdpTouchRef.current.scale * (dist / pdpTouchRef.current.dist)));
      setPdpTouchScale(nextScale);
      if (nextScale === 1) setPdpTouchTranslate({ x: 0, y: 0 });
    } else if (e.touches.length === 1 && pdpTouchScale > 1) {
      const dx = e.touches[0].clientX - pdpTouchRef.current.x;
      const dy = e.touches[0].clientY - pdpTouchRef.current.y;
      setPdpTouchTranslate({
        x: pdpTouchRef.current.tx + dx,
        y: pdpTouchRef.current.ty + dy,
      });
    }
  };

  const handlePdpTouchEnd = () => {
    if (pdpTouchScale <= 1.05) {
      setPdpTouchScale(1);
      setPdpTouchTranslate({ x: 0, y: 0 });
    }
  };

  useEffect(() => {
    if (
      window.location.hash === '#product-information' ||
      window.location.hash === '#rental-terms'
    ) {
      setTimeout(() => {
        const el = document.getElementById('product-information');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
    setSelectedImageIndex(0);
    setQuantity(1);
    setLightboxOpen(false);
  }, [slug]);

  const totalImages = product.images.length;

  const goNext = useCallback(() => {
    setSelectedImageIndex((i) => (i + 1) % totalImages);
  }, [totalImages]);

  const goPrev = useCallback(() => {
    setSelectedImageIndex((i) => (i - 1 + totalImages) % totalImages);
  }, [totalImages]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  const handleScrollToProductInfo = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('product-information');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, false);
    showToast(`Added ${quantity} x '${product.name}' (BUY) to Bag`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, false);
    openCart();
  };

  const sellingPrice = product.salePrice ?? product.price;
  const computedRentalPrice = calculateRentalPrice(sellingPrice);
  const computedSecurityDeposit = calculateSecurityDeposit(sellingPrice);
  const computedRentalDays = calculateRentalDays(rentalStartDate, rentalEndDate);
  const computedExtraCharges = calculateExtraRentalCharges(sellingPrice, computedRentalDays);

  const handleRentalStartChange = (newStart: string) => {
    setRentalStartDate(newStart);
    const minEnd = addDaysToISO(newStart, 2);
    if (!rentalEndDate || rentalEndDate < minEnd) {
      setRentalEndDate(minEnd);
    }
  };

  const handleAddRentalToCart = (openDrawerAfter: boolean = false) => {
    if (!rentalStartDate || !rentalEndDate) {
      showToast('Please select your rental start and return dates.');
      return;
    }
    if (rentalEndDate < addDaysToISO(rentalStartDate, 2)) {
      showToast('Minimum rental window is 3 days (Delivery, Event, Return).');
      return;
    }
    addToCart(product, quantity, true, {
      rentalStartDate,
      rentalEndDate,
      returnDate: rentalEndDate,
      rentalDays: computedRentalDays,
      securityDeposit: computedSecurityDeposit,
      extraDayCharges: computedExtraCharges,
    });
    showToast(`Added ${quantity} x '${product.name}' (RENT) to Bag`);
    if (openDrawerAfter) openCart();
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
    showToast(
      isWishlisted
        ? `Removed '${product.name}' from Wishlist`
        : `Added '${product.name}' to Wishlist`
    );
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!');
    }
  };

  // Structured inquiry whatsapp URL
  const whatsappUrl = generateWhatsAppLink(
    product.name,
    product.salePrice,
    product.rentalPrice,
    'rental',
    '919910204680',
    product.rentalPeriod || '1 Day'
  );

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  // Extract included items
  const setIncludes = product.specifications['Set Includes'] || 'Necklace & Matching Earrings';

  const accordionItems = [
    {
      id: 'specifications',
      title: 'Product Information & Jewellery Craftsmanship',
      content: (
        <div className="space-y-4 font-sans text-xs sm:text-sm text-[#70432E] leading-relaxed">
          <p className="text-[#70432E] font-serif text-base font-semibold tracking-wide">
            "KUVERAS — Jewellery that Carries a Legacy"
          </p>
          <p>{product.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FAF6EF] p-4 border border-[#C6A15B]/35">
            <div className="space-y-1">
              <strong className="text-[#4A291C] block">Set Includes:</strong>
              <span>{setIncludes}</span>
            </div>
            {Object.entries(product.specifications).map(([key, val]) => (
              <div key={key} className="space-y-1">
                <strong className="text-[#4A291C] block">{key}:</strong>
                <span>{val}</span>
              </div>
            ))}
          </div>

          <div className="p-3 bg-[#FAF6EF] border border-[#70432E]/20 text-xs text-[#70432E] space-y-1">
            <p className="font-semibold">Authenticity Guarantee:</p>
            <p className="text-[#4A291C]">
              Handcrafted in India with premium alloys, finished in authentic 22K Gold Tone Polish, AAA Cubic Zirconia crystals, and uncut Kundan/Polki work.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'rental',
      title: 'WhatsApp Rental Terms & Security Deposit Breakdown',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#70432E] leading-relaxed font-sans">
          <p>
            <strong>Standard Rental Window (3 Days):</strong> Day 1 — Sanitized Doorstep Delivery across Delhi NCR; Day 2 — Your Occasion / Event; Day 3 — Scheduled Pickup from your address.
          </p>
          <p>
            <strong>Rental Fee Calculation:</strong> Exactly 30% of the bold discounted selling price ({formatINR(product.rentalPrice)}).
          </p>
          <p>
            <strong>100% Refundable Security Deposit:</strong> A standard refundable deposit is collected prior to dispatch and released back to your bank account/UPI within 24–48 hours of return inspection.
          </p>
          <p>
            <strong>Hygiene & Protection:</strong> Every set undergoes 100% medical-grade UV-C light sterilization and ultrasonic cleaning prior to sealing in tamper-evident velvet boxes.
          </p>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'Doorstep Delivery & Insured Pan-India Dispatch',
      content: (
        <div className="space-y-2 text-xs sm:text-sm text-[#70432E] leading-relaxed font-sans">
          <p>
            <strong>Delhi NCR (Delhi, Dwarka, Gurgaon, Faridabad, Noida):</strong> Free doorstep delivery and scheduled pickup by our dedicated courier.
          </p>
          <p>
            <strong>Pan-India:</strong> All purchase orders above ₹3,000 receive <strong>FREE Insured Express Shipping</strong> via Bluedart/Delhivery. Rental courier dispatch available with 5–7 days advance booking.
          </p>
        </div>
      ),
    },
    {
      id: 'care',
      title: 'Jewellery Care Guidelines',
      content: (
        <p className="text-xs sm:text-sm text-[#70432E] leading-relaxed font-sans">
          To maintain the brilliant gold luster and uncut Kundan stone setting, store in the provided soft microfiber pouch away from direct humidity, perfumes, hairsprays, and harsh chemicals. Clean gently with a soft dry cotton cloth after wearing.
        </p>
      ),
    },
  ];

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://kuverasshop.com';
  const productUrl = `${origin}/product/${product.slug}`;
  const productImages = (product.images || []).map((img) =>
    img.startsWith('http') ? img : `${origin}${img.startsWith('/') ? img : `/${img}`}`
  );
  const seoTitle = product.seoTitle || `${product.name} | Kuveras Fine Jewellery`;
  const seoDescription = product.metaDescription || product.shortDescription || product.description;

  const productSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: productImages,
    description: product.description || product.shortDescription,
    sku: product.sku || product.id,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: 'Kuveras',
    },
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'INR',
      price: product.salePrice,
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  if (product.reviewCount > 0) {
    productSchema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: Number(product.rating.toFixed(1)),
      reviewCount: product.reviewCount,
    };
  }

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${origin}/shop` },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.category,
        item: `${origin}/shop?category=${encodeURIComponent(product.category)}`,
      },
      { '@type': 'ListItem', position: 4, name: product.name, item: productUrl },
    ],
  };

  return (
    <div className="py-8 bg-[#FAF6EF] min-h-screen animate-fade-in text-[#4A291C]">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalPath={`/product/${product.slug}`}
        ogType="product"
        ogImage={product.images?.[0]}
        jsonLd={[productSchema, breadcrumbSchema]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-[#70432E] mb-6 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-[#70432E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-[#70432E]">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#70432E]"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#4A291C] font-semibold truncate">{product.name}</span>
        </div>

        {/* Product Showcase Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-[#FAF6EF] border border-[#C6A15B]/35 p-6 sm:p-10 shadow-xs mb-16">

          {/* Left: Gallery (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* ─── Main Image Frame ─── */}
            <div
              className="aspect-4/5 w-full bg-[#FAF6EF] border border-[#C6A15B]/35 overflow-hidden relative group cursor-zoom-in select-none"
              style={{ touchAction: pdpTouchScale > 1 ? 'none' : 'pan-y' }}
              onClick={() => {
                if (pdpTouchScale <= 1) setLightboxOpen(true);
              }}
              onMouseMove={handlePdpMouseMove}
              onMouseLeave={handlePdpMouseLeave}
              onTouchStart={handlePdpTouchStart}
              onTouchMove={handlePdpTouchMove}
              onTouchEnd={handlePdpTouchEnd}
            >
              <div
                className="w-full h-full will-change-transform flex items-center justify-center p-2 sm:p-4"
                style={{
                  transformOrigin: pdpTouchScale > 1 ? '50% 50%' : `${pdpHoverZoom.x}% ${pdpHoverZoom.y}%`,
                  transform:
                    pdpTouchScale > 1
                      ? `scale(${pdpTouchScale}) translate(${pdpTouchTranslate.x / pdpTouchScale}px, ${pdpTouchTranslate.y / pdpTouchScale}px)`
                      : pdpHoverZoom.isHovered
                      ? 'scale(1.85)'
                      : 'scale(1)',
                  transition:
                    pdpHoverZoom.isHovered || pdpTouchScale > 1
                      ? 'transform 0.12s ease-out, transform-origin 0.04s linear'
                      : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform-origin 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <SafeImage
                  src={product.images[selectedImageIndex] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-contain object-center"
                />
              </div>

              {/* Discount / Bestseller Badge */}
              <div className="absolute top-4 left-4 flex flex-col gap-1 z-10 pointer-events-none">
                {product.discount > 0 && (
                  <span className="bg-[#70432E] text-white text-xs font-bold uppercase px-3 py-1 tracking-wider shadow-xs">
                    {product.discount}% OFF
                  </span>
                )}
                <span className="bg-[#FAF6EF] text-[#70432E] border border-[#70432E]/30 text-[10px] font-bold uppercase px-2.5 py-0.5 tracking-wider">
                  Rent &amp; Buy Available
                </span>
              </div>

              {/* Image counter badge */}
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1.5 flex items-center gap-1.5 z-10 pointer-events-none">
                <Images className="w-3.5 h-3.5 text-[#C6A15B]" />
                <span className="font-semibold">{selectedImageIndex + 1}</span>
                <span className="text-white/50">/</span>
                <span className="text-white/70">{totalImages}</span>
              </div>

              {/* Zoom hint */}
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-xs text-white text-[11px] px-2.5 py-1.5 flex items-center gap-1.5 z-10 pointer-events-none sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-3.5 h-3.5 text-[#C6A15B]" />
                <span className="hidden sm:inline">Hover to zoom · Click to expand</span>
                <span className="sm:hidden">Pinch to zoom · Tap to expand</span>
              </div>

              {/* Prev / Next Chevrons */}
              {totalImages > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      goPrev();
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-[#70432E] hover:text-white border border-[#C6A15B]/35 flex items-center justify-center shadow-md z-10 opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      goNext();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-[#70432E] hover:text-white border border-[#C6A15B]/35 flex items-center justify-center shadow-md z-10 opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* ─── Thumbnail Strip ─── */}
            {totalImages > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-[70px] h-[86px] border-2 overflow-hidden shrink-0 transition-all duration-200 cursor-pointer ${
                      selectedImageIndex === idx
                        ? 'border-[#70432E] ring-1 ring-[#70432E]'
                        : 'border-[#C6A15B]/35 opacity-60 hover:opacity-100 hover:border-[#C6A15B]'
                    }`}
                    aria-label={`View angle ${idx + 1}`}
                  >
                    <SafeImage src={img} alt="" className="w-full h-full object-contain bg-[#FAF6EF] p-0.5" />
                    {selectedImageIndex === idx && (
                      <div className="absolute bottom-0 inset-x-0 h-1 bg-[#70432E]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Distinction (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              {/* Category & Share */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                  {product.category} • {product.occasion}
                </span>
                <button
                  onClick={handleShare}
                  className="text-xs text-[#70432E] hover:text-[#70432E] flex items-center gap-1 cursor-pointer"
                  title="Share product"
                >
                  <Share2 className="w-3.5 h-3.5" /> Share
                </button>
              </div>

              {/* Title */}
              <h1 className="font-serif text-2xl sm:text-4xl text-[#4A291C] font-normal mb-2 leading-snug">
                {product.name}
              </h1>

              {/* Slogan Identity */}
              <p className="text-xs font-serif italic text-[#70432E] mb-3">
                "Crafted for Eternal Elegance • Jewellery that Carries a Legacy"
              </p>

              {/* Rating & Stock */}
              <div className="flex items-center gap-3 mb-4 border-b border-[#FAF6EF] pb-3">
                <StarRating rating={product.rating} count={product.reviewCount} size="md" />
                <span className="text-xs text-[#70432E] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> In Stock ({product.stock} sets left)
                </span>
              </div>

              {/* What's In The Box Pills */}
              <div className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-3 mb-5 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4A291C]">
                  <Package className="w-4 h-4 text-[#C6A15B]" />
                  <span>Set Includes:</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  <span className="bg-white border border-[#C6A15B]/35 text-[11px] font-medium text-[#4A291C] px-2.5 py-1">
                    ✓ {setIncludes}
                  </span>
                  <span className="bg-white border border-[#C6A15B]/35 text-[11px] font-medium text-[#4A291C] px-2.5 py-1">
                    ✓ Adjustable Gold Dori
                  </span>
                  <span className="bg-white border border-[#C6A15B]/35 text-[11px] font-medium text-[#4A291C] px-2.5 py-1">
                    ✓ Tamper-proof Velvet Box
                  </span>
                </div>
              </div>

              {/* ─── DUAL RENT VS BUY INTERACTIVE SELECTOR ─── */}
              <div className="space-y-3 mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#70432E] block">
                  Choose Your Option:
                </span>

                <div className="grid grid-cols-2 gap-3">
                  {/* Buy Option Tab */}
                  <button
                    type="button"
                    onClick={() => setShoppingMode('buy')}
                    className={`p-3.5 text-left border-2 transition-all cursor-pointer ${
                      shoppingMode === 'buy'
                        ? 'border-[#70432E] bg-[#FAF6EF]/60 shadow-xs'
                        : 'border-[#C6A15B]/35 bg-[#FAF6EF] hover:border-[#C6A15B]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#70432E]">
                        Option 1: Buy to Own
                      </span>
                      {shoppingMode === 'buy' && (
                        <span className="w-2 h-2 rounded-full bg-[#70432E]" />
                      )}
                    </div>
                    <div className="font-sans text-xl font-bold text-[#4A291C]">
                      {formatINR(product.salePrice)}
                    </div>
                    {product.price > product.salePrice && (
                      <div className="text-[10px] text-[#70432E] line-through font-sans">
                        MRP {formatINR(product.price)}
                      </div>
                    )}
                    <span className="text-[10px] text-[#70432E] font-semibold block mt-1">
                      Heirloom to keep forever
                    </span>
                  </button>

                  {/* Rent Option Tab */}
                  <button
                    type="button"
                    onClick={() => setShoppingMode('rent')}
                    className={`p-3.5 text-left border-2 transition-all cursor-pointer ${
                      shoppingMode === 'rent'
                        ? 'border-[#70432E] bg-[#FAF6EF] shadow-xs'
                        : 'border-[#C6A15B]/35 bg-[#FAF6EF] hover:border-[#C6A15B]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B5D3B]">
                        Option 2: Rent (30%)
                      </span>
                      {shoppingMode === 'rent' && (
                        <span className="w-2 h-2 rounded-full bg-[#0B5D3B]" />
                      )}
                    </div>
                    <div className="font-sans text-xl font-bold text-[#4A291C]">
                      {formatINR(product.rentalPrice)}
                    </div>
                    <div className="text-[10px] text-[#70432E]">
                      Standard 3-Day Window
                    </div>
                    <span className="text-[10px] text-[#C6A15B] font-semibold block mt-1">
                      Doorstep Delivery Delhi NCR
                    </span>
                  </button>
                </div>
              </div>

              {/* Specific Details based on Selected Mode */}
              {shoppingMode === 'buy' ? (
                <div className="space-y-4">
                  {/* Quantity */}
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#4A291C]">
                      Quantity:
                    </span>
                    <div className="flex items-center border border-[#C6A15B]/35 bg-white">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="px-3 py-2 text-[#4A291C] hover:bg-[#FAF6EF] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm font-bold text-[#4A291C]">{quantity}</span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="px-3 py-2 text-[#4A291C] hover:bg-[#FAF6EF] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Buy Buttons */}
                  <div className="space-y-2.5 pt-2">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleAddToCart}
                        className="flex-1 py-3.5 bg-[#C6A15B] hover:bg-[#B18B48] border border-[#AD8748] text-[#4A291C] hover:text-[#4A291C] text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4 text-[#4A291C]" />
                        <span>Add To Bag</span>
                      </button>
                      <button
                        onClick={handleWishlistToggle}
                        className={`p-3.5 border transition-colors cursor-pointer ${
                          isWishlisted
                            ? 'border-[#70432E] bg-[#FAF6EF] text-[#70432E]'
                            : 'border-[#C6A15B]/35 hover:border-[#70432E] text-[#4A291C]'
                        }`}
                        title="Save to Wishlist"
                      >
                        <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#70432E]' : ''}`} />
                      </button>
                    </div>

                    <button
                      onClick={handleBuyNow}
                      className="w-full py-3.5 bg-[#C6A15B] hover:bg-[#C6A15B] text-[#4A291C] text-xs font-bold uppercase tracking-widest transition-colors shadow-sm cursor-pointer"
                    >
                      Buy Now (Instant Checkout)
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 bg-[#FAF6EF] p-4 border border-[#70432E]/35">
                  <div className="space-y-1.5 text-xs text-[#70432E]">
                    <div className="flex items-center gap-2 text-[#70432E] font-semibold">
                      <Calendar className="w-4 h-4" />
                      <span>3-Day Rental: Day 1 Delivery · Day 2 Occasion · Day 3 Return</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#4A291C]">
                      <Lock className="w-4 h-4 text-[#C6A15B]" />
                      <span>100% Refundable Security Deposit Released Within 48 Hrs</span>
                    </div>
                  </div>

                  {/* Rental Dates Picker */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label
                        htmlFor="rental-start-date"
                        className="block text-[11px] font-bold uppercase tracking-wider text-[#4A291C] mb-1"
                      >
                        Rental Start Date
                      </label>
                      <input
                        id="rental-start-date"
                        type="date"
                        min={todayISO}
                        value={rentalStartDate}
                        onChange={(e) => handleRentalStartChange(e.target.value)}
                        className="w-full bg-white border border-[#C6A15B]/35 px-3 py-2 text-xs text-[#4A291C] focus:outline-none focus:border-[#70432E]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="rental-end-date"
                        className="block text-[11px] font-bold uppercase tracking-wider text-[#4A291C] mb-1"
                      >
                        Return Date (Min 3 Days)
                      </label>
                      <input
                        id="rental-end-date"
                        type="date"
                        min={addDaysToISO(rentalStartDate, 2)}
                        value={rentalEndDate}
                        onChange={(e) => setRentalEndDate(e.target.value)}
                        className="w-full bg-white border border-[#C6A15B]/35 px-3 py-2 text-xs text-[#4A291C] focus:outline-none focus:border-[#70432E]"
                      />
                    </div>
                  </div>

                  {/* Live Rental Fee & Deposit Summary */}
                  <div className="bg-white border border-[#C6A15B]/35 p-3 text-xs space-y-1.5">
                    <div className="flex justify-between text-[#70432E]">
                      <span>Rental Window ({computedRentalDays} Days)</span>
                      <span className="font-semibold text-[#4A291C]">
                        {formatDisplayDate(rentalStartDate)} – {formatDisplayDate(rentalEndDate)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#0B5D3B]">
                      <span className="font-semibold">Rental Fee (30% of Selling Price)</span>
                      <span className="font-semibold text-[#4A291C]">
                        {formatINR(computedRentalPrice)}
                      </span>
                    </div>
                    {computedExtraCharges > 0 && (
                      <div className="flex justify-between text-[#70432E]">
                        <span>Extended Days Charge</span>
                        <span className="font-semibold text-[#4A291C]">
                          {formatINR(computedExtraCharges)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#70432E]">
                      <span>Refundable Security Deposit (40%)</span>
                      <span className="font-semibold">{formatINR(computedSecurityDeposit)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#4A291C] pt-1.5 border-t border-[#C6A15B]/35">
                      <span>Total Rental Payable (incl. Deposit)</span>
                      <span className="text-[#70432E]">
                        {formatINR(computedRentalPrice + computedExtraCharges + computedSecurityDeposit)}
                      </span>
                    </div>
                  </div>

                  {/* Rent Cart & Instant Checkout Buttons */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleAddRentalToCart(false)}
                        className="flex-1 py-3.5 bg-[#C6A15B] hover:bg-[#B18B48] border border-[#AD8748] text-[#4A291C] hover:text-[#4A291C] text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4 text-[#4A291C]" />
                        <span>Add Rental to Bag</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleWishlistToggle}
                        className={`p-3.5 border transition-colors cursor-pointer bg-white ${
                          isWishlisted
                            ? 'border-[#70432E] bg-[#FAF6EF] text-[#70432E]'
                            : 'border-[#C6A15B]/35 hover:border-[#70432E] text-[#4A291C]'
                        }`}
                        title="Save to Wishlist"
                      >
                        <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#70432E]' : ''}`} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddRentalToCart(true)}
                      className="w-full py-3.5 bg-[#C6A15B] hover:bg-[#C6A15B] text-[#4A291C] text-xs font-bold uppercase tracking-widest transition-colors shadow-sm cursor-pointer"
                    >
                      Rent Now (Instant Bag)
                    </button>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-[#70432E] hover:bg-[#4A291C] border border-[#C6A15B]/50 text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Rent Via WhatsApp Concierge</span>
                  </a>

                  <p className="text-[11px] text-center text-[#70432E]">
                    Our Delhi concierge will also assist on WhatsApp for custom date or sizing requests.
                  </p>
                </div>
              )}

              {/* Pincode Delivery Check */}
              <div className="mt-5 pt-4 border-t border-[#C6A15B]/35">
                <form onSubmit={handleCheckPincode} className="flex items-center gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => {
                      setPincode(e.target.value.replace(/\D/g, '').slice(0, 6));
                      if (pincodeResult) setPincodeResult(null);
                    }}
                    placeholder="Enter 6-digit pincode for delivery"
                    aria-label="Delivery pincode"
                    className="flex-1 px-3 py-2 text-xs bg-[#FAF6EF] border border-[#C6A15B]/35 focus:border-[#C6A15B] outline-none text-[#4A291C]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#4A291C] hover:bg-[#70432E] text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Check
                  </button>
                </form>
                {pincodeResult && (
                  <p className={`mt-2 text-xs font-medium ${pincodeResult.ok ? 'text-[#70432E]' : 'text-[#70432E]'}`}>
                    {pincodeResult.msg}
                  </p>
                )}
              </div>

              {/* Trust Strip */}
              <div className="mt-4 pt-4 border-t border-[#C6A15B]/35 space-y-2 text-xs text-[#70432E]">
                <div className="flex items-center gap-2 text-[#4A291C] font-semibold">
                  <Truck className="w-4 h-4 text-[#C6A15B]" />
                  <span>Doorstep Delivery Across Delhi NCR &amp; Insured Pan-India</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#70432E]" />
                  <span>100% UV-C Sterilization &amp; Authenticity Guaranteed</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#product-information"
                  onClick={handleScrollToProductInfo}
                  className="text-xs font-semibold text-[#70432E] hover:text-[#C6A15B] underline tracking-wider cursor-pointer"
                >
                  View Complete Specifications &amp; Rental Terms ↓
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications & Rental Terms Accordion */}
        <div
          id="product-information"
          className="bg-[#FAF6EF] border border-[#C6A15B]/35 p-6 sm:p-10 shadow-xs mb-16 scroll-mt-24"
        >
          <div className="flex items-center justify-between border-b border-[#C6A15B]/35 pb-4 mb-6">
            <h2 className="font-serif text-2xl font-normal text-[#4A291C]">
              Product Details &amp; Rental Policies
            </h2>
            <span className="text-xs font-sans text-[#70432E] font-semibold uppercase tracking-wider">
              Jewellery that Carries a Legacy
            </span>
          </div>
          <Accordion items={accordionItems} defaultOpenId="specifications" allowMultiple={true} />
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B] block mb-1">
                  COMPLETE YOUR ENSEMBLE
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#4A291C] font-normal">
                  Matching &amp; Related Sets
                </h3>
              </div>
              <Link
                to={`/shop?category=${encodeURIComponent(product.category)}`}
                className="text-xs font-bold uppercase tracking-wider text-[#70432E] hover:underline"
              >
                View More {product.category}
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Full Screen Lightbox Modal */}
      <ProductLightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={product.images}
        currentIndex={selectedImageIndex}
        onIndexChange={setSelectedImageIndex}
        productName={product.name}
        category={product.category}
      />
    </div>
  );
};
