import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

interface Occasion {
  id: string;
  name: string;
  subtitle: string;
  href: string;
  image: string;
  alt: string;
}

const OCCASIONS: Occasion[] = [
  {
    id: 'office-wear',
    name: 'Party Nights',
    subtitle: 'Minimal Solitaires & Fine Chains',
    href: '/shop?occasion=Daily+Wear',
    image: '/images/occasions/Kuveras-PartyNights-Catalog-478x637-1x-native.jpg',
    alt: 'Kuveras Party Nights Jewellery Collection',
  },
  {
    id: 'daily-wear',
    name: 'Weddings',
    subtitle: 'Lightweight Kundan & Everyday Pearl Accents',
    href: '/shop?occasion=Daily+Wear',
    image: '/images/occasions/Kuveras-Weddings-Catalog-1080x1440.jpg',
    alt: 'Kuveras Weddings Jewellery Collection',
  },
  {
    id: 'party-wear',
    name: 'Bridals',
    subtitle: 'Shimmering CZ Diamonds & Statement Chokers',
    href: '/shop?occasion=Party+Wear',
    image: '/images/occasions/Kuveras-Bridals-Catalog-1440x1920.jpg',
    alt: 'Kuveras Bridals Jewellery Collection',
  },
  {
    id: 'date-night',
    name: 'Occasional',
    subtitle: 'Romantic Ruby Lotus & Pastel Crystals',
    href: '/shop?occasion=Date+Night',
    image: '/images/occasions/Kuveras-Occasional-Catalog-478x637-1x-native.jpg',
    alt: 'Kuveras Occasional Jewellery Collection',
  },
  {
    id: 'wedding',
    name: 'Festives',
    subtitle: 'Royal Rajasthani Kundan & Heritage Polki Sets',
    href: '/shop?category=Bridal+%2F+Wedding',
    image: '/images/occasions/Kuveras-Festive-Catalog-478x637-1x-native.jpg',
    alt: 'Kuveras Festives Jewellery Collection',
  },
  {
    id: 'day-out',
    name: 'Cultural & Traditionals',
    subtitle: 'Fresh Mint & Champagne Pearl Drops',
    href: '/shop?occasion=Day+Out',
    image: '/images/occasions/Kuveras-CulturalTraditional-Catalog-478x637-1x-native.jpg',
    alt: 'Kuveras Cultural & Traditionals Jewellery Collection',
  },
];

export const ShopByOccasion: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [windowWidth, setWindowWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);
  const isSwipingRef = useRef(false);
  const navigate = useNavigate();

  // Track viewport width for responsive 3D carousel offsets
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Auto rotation every 5 seconds (paused on hover/touch or reduced motion)
  useEffect(() => {
    if (isHovered || prefersReducedMotion) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % OCCASIONS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isHovered, prefersReducedMotion]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + OCCASIONS.length) % OCCASIONS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % OCCASIONS.length);
  };

  const handleCardClick = (index: number, href: string) => {
    if (isSwipingRef.current) return;

    if (index === activeIndex) {
      navigate(href);
    } else {
      setActiveIndex(index);
    }
  };

  // Touch handlers for mobile swiping
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchEndXRef.current = e.touches[0].clientX;
    isSwipingRef.current = false;
    setIsHovered(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.touches[0].clientX;
    if (
      touchStartXRef.current !== null &&
      Math.abs(touchEndXRef.current - touchStartXRef.current) > 15
    ) {
      isSwipingRef.current = true;
    }
  };

  const handleTouchEnd = () => {
    setIsHovered(false);
    if (touchStartXRef.current === null || touchEndXRef.current === null) return;

    const distance = touchStartXRef.current - touchEndXRef.current;
    const minSwipeDistance = 40;

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }

    touchStartXRef.current = null;
    touchEndXRef.current = null;
    setTimeout(() => {
      isSwipingRef.current = false;
    }, 100);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  // Compute 3D position & transform styles for each card based on circular distance
  const getCardStyle = (index: number) => {
    const total = OCCASIONS.length;
    let diff = index - activeIndex;

    // Wrap around shortest distance for 6 items
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const isMobile = windowWidth < 640;
    const isTablet = windowWidth >= 640 && windowWidth < 1024;

    if (diff === 0) {
      // CENTER CARD (Front facing, 466x620 on desktop)
      return {
        transform: 'translateX(0px) translateZ(0px) rotateY(0deg) scale(1)',
        opacity: 1,
        zIndex: 30,
        pointerEvents: 'auto' as const,
      };
    } else if (diff === 1 || diff === -1) {
      // ADJACENT SIDE CARDS (~533px high on desktop, partially visible on both sides)
      const sign = diff > 0 ? 1 : -1;
      const translateX = isMobile ? 105 * sign : isTablet ? 195 * sign : 275 * sign;
      const rotateY = isMobile ? -12 * sign : isTablet ? -16 * sign : -16 * sign;
      const scale = isMobile ? 0.84 : 0.86;
      return {
        transform: `translateX(${translateX}px) translateZ(-70px) rotateY(${rotateY}deg) scale(${scale})`,
        opacity: isMobile ? 0.65 : 0.9,
        zIndex: 20,
        pointerEvents: 'auto' as const,
      };
    } else if (diff === 2 || diff === -2) {
      // OUTER OVERLAPPING CARDS
      const sign = diff > 0 ? 1 : -1;
      const translateX = isMobile ? 185 * sign : isTablet ? 330 * sign : 475 * sign;
      const rotateY = isMobile ? -22 * sign : -26 * sign;
      const scale = isMobile ? 0.72 : 0.74;
      return {
        transform: `translateX(${translateX}px) translateZ(-150px) rotateY(${rotateY}deg) scale(${scale})`,
        opacity: isMobile ? 0 : 0.55,
        zIndex: 10,
        pointerEvents: isMobile ? ('none' as const) : ('auto' as const),
      };
    } else {
      // HIDDEN BEYOND RANGE
      const direction = diff > 0 ? '560px' : '-560px';
      return {
        transform: `translateX(${direction}) translateZ(-240px) rotateY(0deg) scale(0.68)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none' as const,
      };
    }
  };

  return (
    <section
      aria-label="Shop by Occasion"
      className="py-12 sm:py-16 bg-[#FAF6EF] border-b border-[#C6A15B]/35 overflow-hidden select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#4A291C] mb-2 tracking-tight">
            Shop by Occasion
          </h2>
          <p className="text-xs sm:text-sm font-sans font-medium uppercase tracking-[0.2em] text-[#70432E]">
            From daily elegance to your big day
          </p>
        </div>

        {/* 3D Overlapping Arc Carousel Container */}
        <div
          style={{ perspective: '1200px' }}
          className="relative w-full h-[410px] sm:h-[510px] md:h-[570px] lg:h-[650px] flex items-center justify-center my-4"
        >
          {/* Previous Arrow Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous occasion"
            className="absolute left-1 sm:left-4 lg:left-8 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FAF6EF]/95 border border-[#C6A15B]/35 shadow-md hover:shadow-luxury-sm text-[#4A291C] hover:text-[#C6A15B] hover:border-[#C6A15B] flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* 3D Cards Stage (3:4 Portrait Aspect Ratio: 466x620 on desktop) */}
          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-[280px] sm:w-[360px] md:w-[410px] lg:w-[466px] aspect-[3/4] flex items-center justify-center"
          >
            {OCCASIONS.map((occ, idx) => {
              const cardStyle = getCardStyle(idx);
              const isCenter = idx === activeIndex;

              return (
                <div
                  key={occ.id}
                  onClick={() => handleCardClick(idx, occ.href)}
                  style={{
                    transform: cardStyle.transform,
                    opacity: cardStyle.opacity,
                    zIndex: cardStyle.zIndex,
                    pointerEvents: cardStyle.pointerEvents,
                    transition: 'all 550ms cubic-bezier(0.25, 1, 0.5, 1)',
                  }}
                  className={`absolute inset-0 w-full h-full rounded-2xl overflow-hidden border transition-all duration-500 cursor-pointer ${
                    isCenter
                      ? 'border-[#C6A15B] ring-2 ring-[#C6A15B]/25 shadow-[0_24px_55px_rgba(40,30,20,0.22)]'
                      : 'border-[#C6A15B]/35 shadow-xl brightness-[0.88]'
                  }`}
                >
                  {/* High Quality 3:4 Portrait Occasion Image */}
                  <img
                    src={occ.image}
                    alt={occ.alt}
                    loading={idx === 0 || idx === 1 ? 'eager' : 'lazy'}
                    className={`w-full h-full object-cover object-center transition-transform duration-700 ${
                      isCenter ? 'hover:scale-105' : ''
                    }`}
                  />

                  {/* Dark Gradient Overlay for Typography Clarity */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                  {/* Top Right Action Arrow Icon */}
                  <div className="absolute top-4 right-4 z-10">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-xs transition-colors ${
                        isCenter
                          ? 'bg-[#C6A15B] text-white shadow-md'
                          : 'bg-black/40 text-white'
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Bottom Text Content */}
                  <div className="absolute bottom-6 left-6 right-6 text-left text-white z-10 space-y-1 pointer-events-none">
                    <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-[0.25em] text-[#C6A15B]">
                      KUVERAS SELECTION
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight">
                      {occ.name}
                    </h3>
                    <p className="text-xs text-[#C6A15B] line-clamp-1 font-sans font-light">
                      {occ.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Next Arrow Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next occasion"
            className="absolute right-1 sm:right-4 lg:right-8 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FAF6EF]/95 border border-[#C6A15B]/35 shadow-md hover:shadow-luxury-sm text-[#4A291C] hover:text-[#C6A15B] hover:border-[#C6A15B] flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Carousel Dot Indicators */}
        <div
          role="tablist"
          aria-label="Occasion Carousel Indicators"
          className="flex items-center justify-center gap-2 mt-6 sm:mt-8"
        >
          {OCCASIONS.map((occ, idx) => {
            const isCenter = idx === activeIndex;
            return (
              <button
                key={occ.id}
                type="button"
                role="tab"
                aria-selected={isCenter}
                aria-label={`Go to ${occ.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none ${
                  isCenter
                    ? 'w-8 bg-[#C6A15B]'
                    : 'w-2.5 bg-[#C6A15B] hover:bg-[#C6A15B]/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
