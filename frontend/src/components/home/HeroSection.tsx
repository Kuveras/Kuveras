import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play, ShieldCheck, Repeat, Sparkles } from 'lucide-react';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  tagline: string;
  productName: string;
  image: string;
  link: string;
  alt: string;
  themeColor: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'bridal-heirlooms',
    eyebrow: 'RENT OR OWN',
    headline: 'Bridal Heirlooms',
    tagline: 'Rent from 30% of the selling price',
    productName: 'Bridal Heirlooms Collection',
    image: '/banners/Kuveras-New-1-Bridal-Heirlooms-button-1920x1080.png',
    link: '/shop?category=Bridal%20%2F%20Wedding',
    alt: 'KUVERAS Bridal Heirlooms — Rent or Own from 30% of the selling price',
    themeColor: '#4A291C',
  },
  {
    id: 'royal-kundan',
    eyebrow: 'THE WEDDING COLLECTION',
    headline: 'Royal Kundan',
    tagline: 'Handcrafted sets for your grandest day',
    productName: 'Royal Kundan Collection',
    image: '/banners/Kuveras-New-2-Royal-Kundan-button-1920x1080.png',
    link: '/shop?category=Kundan',
    alt: 'KUVERAS Royal Kundan — The Wedding Collection, Rent or Own',
    themeColor: '#4A291C',
  },
  {
    id: 'festive-glow',
    eyebrow: 'RENT ROYAL JEWELLERY',
    headline: 'Festive Glow',
    tagline: 'Free doorstep delivery across Delhi NCR & Pan-India',
    productName: 'Festive Jewellery Collection',
    image: '/banners/Kuveras-New-3-Festive-Glow-button-1920x1080.png',
    link: '/shop?occasion=Festive',
    alt: 'KUVERAS Festive Glow — Rent Royal Jewellery with Free Doorstep Delivery',
    themeColor: '#4A291C',
  },
  {
    id: 'buy-vs-rent-ishvika',
    eyebrow: 'BUY OR RENT',
    headline: 'Wear the royal look for far less.',
    tagline: 'Ishvika Chandrakanta Set · Cubic Zirconia',
    productName: 'Ishvika Chandrakanta Set',
    image: '/banners/Kuveras-Rent-Creative-2-Buy-vs-Rent-1920x1080.png',
    link: '/product/ishvika-chandrakanta-set',
    alt: 'KUVERAS Buy or Rent — Ishvika Chandrakanta Set at 30% Rental Price',
    themeColor: '#4A291C',
  },
  {
    id: 'rental-benefits',
    eyebrow: 'JEWELLERY RENTAL',
    headline: 'Rent royal jewellery.',
    tagline: '30% of selling price · Free doorstep delivery · UV-C sanitized',
    productName: 'Rental Guide & Benefits',
    image: '/banners/Kuveras-Rent-Creative-3-Benefits-1920x1080_1.png',
    link: '/rent-info',
    alt: 'KUVERAS Jewellery Rental — 30% of Selling Price, Free Doorstep Delivery & UV-C Sanitized',
    themeColor: '#4A291C',
  },
];

export const HeroSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Autoplay timer: advances slide every 5.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  };

  const handleTouchStart = (e: React.TouchEvent) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    setTouchStartX(null);
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      ref={containerRef}
      aria-label="Kuveras Luxury Jewellery Campaign Showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ backgroundColor: currentSlide.themeColor }}
      className="relative w-full overflow-hidden select-none outline-none border-b border-[#C6A15B]/35 transition-colors duration-700 ease-in-out"
    >
      {/* ─── Ambient Glow Backdrop for High-Res Displays ─── */}
      <div
        className="absolute inset-0 opacity-40 blur-3xl transition-all duration-1000 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${currentSlide.themeColor} 0%, #000000 100%)`,
        }}
      />

      {/* ─── Carousel Stage (Constrained to max width with exact 1920:1080 banner aspect ratio) ─── */}
      <div className="relative max-w-[1520px] mx-auto w-full">
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: '16 / 9' }}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
                  isActive
                    ? 'opacity-100 translate-x-0 z-10 pointer-events-auto'
                    : 'opacity-0 translate-x-4 pointer-events-none z-0'
                }`}
              >
                <Link
                  to={slide.link}
                  className="block w-full h-full relative cursor-pointer group"
                  aria-label={slide.alt}
                >
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    width={1920}
                    height={1080}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    decoding="async"
                    className="w-full h-full object-contain object-center block group-hover:scale-[1.008] transition-transform duration-700 ease-out"
                  />
                  {/* Subtle luxury edge vignette */}
                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10" />
                </Link>
              </div>
            );
          })}

          {/* ─── Left Arrow Control ─── */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              prevSlide();
            }}
            aria-label="Previous slide"
            className="absolute top-1/2 left-3 sm:left-6 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#C6A15B]/60 bg-[#4A291C]/75 text-[#C6A15B] hover:bg-[#70432E] hover:text-[#FAF6EF] hover:border-[#C6A15B] backdrop-blur-md transition-all duration-300 flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 cursor-pointer focus:outline-none"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2]" />
          </button>

          {/* ─── Right Arrow Control ─── */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              nextSlide();
            }}
            aria-label="Next slide"
            className="absolute top-1/2 right-3 sm:right-6 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#C6A15B]/60 bg-[#4A291C]/75 text-[#C6A15B] hover:bg-[#70432E] hover:text-[#FAF6EF] hover:border-[#C6A15B] backdrop-blur-md transition-all duration-300 flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 cursor-pointer focus:outline-none"
          >
            <ChevronRight className="w-5 h-5 stroke-[2]" />
          </button>

          {/* ─── Floating Indicator Pill & Slide Counter ─── */}
          <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 sm:gap-3 bg-[#4A291C]/75 backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-[#C6A15B]/40 shadow-2xl">
            {/* Play / Pause Toggle */}
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Resume autoplay' : 'Pause autoplay'}
              className="text-[#C6A15B] hover:text-white transition-colors p-0.5 focus:outline-none"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>

            <div className="h-3 w-px bg-[#C6A15B]/30" />

            {/* Slide Dots */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.productName}`}
                  className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                    idx === currentIndex
                      ? 'w-6 sm:w-8 bg-[#C6A15B] shadow-sm'
                      : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <div className="h-3 w-px bg-[#C6A15B]/30 hidden sm:block" />

            {/* Counter */}
            <div className="hidden sm:flex items-center text-[11px] font-sans font-semibold tracking-wider text-[#C6A15B]">
              <span>0{currentIndex + 1}</span>
              <span className="text-white/40 mx-1">/</span>
              <span className="text-white/60">0{HERO_SLIDES.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Bottom Rent & Buy Trust Highlights Strip ─── */}
      <div className="relative z-20 bg-gradient-to-r from-[#FAF6EF] via-[#FAF6EF] to-[#FAF6EF] border-t border-[#C6A15B]/35 px-4 py-3 sm:py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-6 divide-x divide-[#C6A15B]/25">
            <Link
              to="/rent-info"
              className="flex items-center gap-2 text-[#70432E] hover:text-[#4A291C] font-semibold uppercase tracking-wider transition-colors"
            >
              <Repeat className="w-4 h-4 text-[#C6A15B]" />
              <span>Rent for Events: 30% Price · 3-Day Window</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 pl-6 text-[#70432E] font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#C6A15B]" />
              <span>100% Medical UV-C Sanitization &amp; Doorstep Delivery</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 pl-6 text-[#4A291C] font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#C6A15B]" />
              <span>Buy &amp; Cherish Forever: Handcrafted Heirloom</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#70432E]">{currentSlide.eyebrow}</span>
            <span className="text-[#C6A15B]">•</span>
            <span className="font-serif italic font-semibold text-[#70432E]">
              {currentSlide.productName}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
