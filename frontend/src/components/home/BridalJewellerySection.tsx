import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, MessageCircle, Crown, ShieldCheck, Gem, Repeat, Award } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { ProductCard } from '../common/ProductCard';
import { KuverasLogo } from '../common/KuverasLogo';

const BRIDAL_GALLERY_ITEMS = [
  {
    title: 'Kundan & Polki',
    subtitle: 'Bridal Necklace Sets',
    image: '/images/05/IMG_2495-scaled.jpg',
    alt: 'KUVERAS Traditional Kundan and Polki Bridal Necklace Set',
  },
  {
    title: 'Temple & Heritage',
    subtitle: 'Layered Haar Sets',
    image: '/images/04/IMG_2268-scaled.jpg',
    alt: 'KUVERAS Gold Temple Jewellery and Layered Haar Set',
  },
  {
    title: 'Royal Chokers',
    subtitle: 'Statement Collars',
    image: '/images/05/IMG_2391-scaled-e1746798958973.jpg',
    alt: 'KUVERAS Royal Bridal Choker Set',
  },
  {
    title: 'Bridal Accents',
    subtitle: 'Jhumkas & Tikka',
    image: '/images/04/IMG_2272-scaled.jpg',
    alt: 'KUVERAS Bridal Earrings and Traditional Accents',
  },
];

const BRAND_HIGHLIGHTS = [
  { icon: Gem, label: 'Premium Jewellery Designs' },
  { icon: Crown, label: 'Bridal Styling Assistance' },
  { icon: Repeat, label: 'Rent & Buy Options' },
  { icon: Award, label: 'Curated Wedding Collections' },
];

export const BridalJewellerySection: React.FC = () => {
  const { products } = useProducts();

  // Curate 6 diverse bridal & heritage pieces so the right column balances the left editorial column
  const bridalProducts = React.useMemo(() => {
    const preferredCategories = ['Bridal / Wedding', 'Kundan', 'Temple', 'Choker', 'Rajwadi'];
    const picked: typeof products = [];
    const seenIds = new Set<string>();

    for (const cat of preferredCategories) {
      const match = products.find((p) => p.category === cat && !seenIds.has(p.id));
      if (match) {
        picked.push(match);
        seenIds.add(match.id);
      }
    }

    for (const p of products) {
      if (picked.length >= 6) break;
      if (
        !seenIds.has(p.id) &&
        (preferredCategories.includes(p.category) ||
          p.tags.some((t) => t.toLowerCase().includes('bridal')))
      ) {
        picked.push(p);
        seenIds.add(p.id);
      }
    }

    return picked.slice(0, 6);
  }, [products]);

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#FAF6EF] via-[#FAF6EF]/50 to-[#FAF6EF] border-b border-[#C6A15B]/35 relative overflow-hidden">
      {/* Decorative filigree glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-40 bg-[radial-gradient(ellipse_at_top,_rgba(200,155,60,0.12)_0%,_transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FAF6EF] border border-[#70432E]/30 text-[#70432E] text-[11px] font-sans font-bold uppercase tracking-[0.25em] rounded-full">
            <Crown className="w-3.5 h-3.5 text-[#C6A15B]" />
            <span>The Royal Bridal Suite</span>
            <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl text-[#4A291C] font-normal leading-tight">
            Crafted for Your Most <br />
            <span className="italic text-[#70432E]">Sacred Moments</span>
          </h2>

          <p className="font-sans text-xs sm:text-sm md:text-base text-[#70432E] leading-relaxed max-w-2xl mx-auto">
            From majestic Kundan chokers to cascading Rani Haars and ornate Matha Pattis, adorn bridal masterpieces designed to carry generational heritage — available to <strong className="text-[#0B5D3B]">Rent at 30%</strong> or <strong>Buy to Own</strong>.
          </p>
        </div>

        {/* Bridal Editorial Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-start">
          {/* Left Column: Bridal Concierge Card + KUVERAS Bridal Luxury Showcase */}
          <div className="lg:col-span-5 w-full flex flex-col gap-6">
            {/* Existing Bridal Concierge Card (unchanged) */}
            <div className="w-full bg-[#4A291C] border border-[#C6A15B]/60 shadow-2xl overflow-hidden flex flex-col">
              {/* Editorial Bridal Showcase Image */}
              <div className="relative aspect-[710/460] w-full overflow-hidden border-b border-[#C6A15B]/40 group">
                <img
                  src="/images/bridal/royal-trousseau-bridal.jpg"
                  alt="Kuveras Royal Bridal Trousseau Collection"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A291C] via-[#4A291C]/25 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[10px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C6A15B]">
                    <Crown className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" />
                    <span>THE ROYAL TROUSSEAU EDIT</span>
                  </span>
                  <span className="text-[10px] sm:text-xs font-serif italic text-[#FAF6EF]/90">
                    Handcrafted Heritage
                  </span>
                </div>
              </div>

              {/* Bridal Concierge Content Panel */}
              <div className="bg-gradient-to-br from-[#4A291C] via-[#70432E] to-[#4A291C] text-white p-7 sm:p-8 flex flex-col justify-start relative overflow-hidden">
                {/* Subtle luxury gold ambient sheen & inner hairline frame */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(231,201,130,0.14)_0%,transparent_60%)] pointer-events-none" />
                <div className="absolute inset-2.5 border border-[#C6A15B]/20 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#C6A15B] shrink-0" />
                    <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.28em] text-[#C6A15B]">
                      BRIDAL CONCIERGE SERVICE
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[30px] text-[#FAF6EF] font-normal leading-[1.2] tracking-wide">
                    Custom Bridal Matching &amp; Trousseau Consultation
                  </h3>

                  <div className="w-12 h-px bg-gradient-to-r from-[#C6A15B] to-transparent" />

                  <p className="font-sans text-xs sm:text-[13.5px] text-[#FAF6EF]/90 leading-[1.7]">
                    Connect with our senior bridal stylists on WhatsApp. Share your lehenga or saree photos for customized jewellery pairing, doorstep delivery scheduling across Delhi NCR, and insured pan-India rentals.
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-[#C6A15B]/20 text-xs sm:text-[13px] text-[#FAF6EF]/95">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#C6A15B] shrink-0" />
                      <span>100% Medical-grade UV-C Sanitized Sets</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#C6A15B] shrink-0" />
                      <span>3-Day Rental Window (Delivery, Event &amp; Pickup)</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#C6A15B] shrink-0" />
                      <span>100% Refundable Security Deposit</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 relative z-10 flex flex-col sm:flex-row items-stretch gap-3">
                  <a
                    href="https://wa.me/919910204680?text=Hi%20Kuveras!%20I%20would%20like%20to%20book%20a%20Bridal%20Jewellery%20Styling%20Consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-[#70432E] hover:bg-[#4A291C] border border-[#C6A15B] text-[#C6A15B] text-xs font-bold uppercase tracking-wider transition-colors shadow-md whitespace-nowrap sm:flex-[1.4]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Bridal Concierge</span>
                  </a>
                  <Link
                    to="/shop?category=Bridal+%2F+Wedding"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-[#4A291C]/40 hover:bg-[#C6A15B]/15 border border-[#C6A15B]/80 hover:border-[#C6A15B] text-[#FAF6EF] text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap sm:flex-1"
                  >
                    <span>View Bridal</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* New: KUVERAS Premium Bridal Luxury Showcase */}
            <div className="w-full bg-gradient-to-b from-[#4A291C] via-[#4A291C] to-[#4A291C] border border-[#C6A15B]/60 shadow-2xl overflow-hidden relative">
              {/* Subtle traditional Indian motif background pattern */}
              <div
                className="absolute inset-0 opacity-[0.06] pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 20% 20%, #C6A15B 1px, transparent 1px), radial-gradient(circle at 80% 80%, #C6A15B 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              {/* Outer & inner gold hairline frames */}
              <div className="absolute inset-2.5 border border-[#C6A15B]/30 pointer-events-none z-10" />

              {/* Decorative gold corner ornaments */}
              <span className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#C6A15B]/70 pointer-events-none z-10" />
              <span className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#C6A15B]/70 pointer-events-none z-10" />
              <span className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#C6A15B]/70 pointer-events-none z-10" />
              <span className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#C6A15B]/70 pointer-events-none z-10" />

              {/* 1. Brand Identity Header */}
              <div className="relative z-10 px-6 pt-8 pb-6 text-center bg-gradient-to-b from-[#FAF6EF] via-[#FAF6EF] to-[#FAF6EF] border-b border-[#C6A15B]/50">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6A15B]" />
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#C6A15B]" />
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6A15B]" />
                </div>

                <KuverasLogo className="w-32 sm:w-36 mx-auto drop-shadow-[0_2px_8px_rgba(200,155,60,0.3)]" />

                <p className="mt-2.5 font-serif italic text-sm sm:text-base text-[#70432E] tracking-wide">
                  Crafted for Eternal Elegance
                </p>
              </div>

              {/* 2. Hero Jewellery Editorial Frame */}
              <div className="relative z-10 p-5 sm:p-6 space-y-5">
                <div className="relative h-56 sm:h-64 w-full overflow-hidden border border-[#C6A15B]/60 shadow-lg group">
                  <img
                    src="/images/05/IMG_2488-scaled-e1746534355806.jpg"
                    alt="The Royal Bridal Collection by KUVERAS"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A291C] via-[#4A291C]/30 to-transparent" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#4A291C]/80 border border-[#C6A15B]/40 backdrop-blur-xs">
                    <span className="text-[9px] font-sans font-bold uppercase tracking-[0.25em] text-[#C6A15B]">
                      Heritage Edition
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <h3 className="font-serif text-xl sm:text-2xl text-[#FAF6EF] font-normal leading-snug">
                      The Royal Bridal Collection
                    </h3>
                    <p className="mt-1 font-sans text-xs text-[#FAF6EF]/90 leading-relaxed">
                      Celebrate your forever with timeless Indian craftsmanship.
                    </p>
                  </div>
                </div>

                {/* 3. Curated Bridal Craftsmanship Visual Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {BRIDAL_GALLERY_ITEMS.map((item) => (
                    <div
                      key={item.title}
                      className="relative h-28 sm:h-32 overflow-hidden border border-[#C6A15B]/40 bg-[#4A291C] group"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#4A291C]/90 via-[#4A291C]/20 to-transparent" />
                      <div className="absolute bottom-2 left-2.5 right-2.5">
                        <p className="font-serif text-xs sm:text-[13px] text-[#FAF6EF] leading-tight">
                          {item.title}
                        </p>
                        <p className="font-sans text-[10px] text-[#C6A15B] tracking-wide">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 4. Trust & Brand Highlights */}
                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#C6A15B]/20">
                  {BRAND_HIGHLIGHTS.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 px-3 py-2.5 bg-[#4A291C]/60 border border-[#C6A15B]/25 text-[#FAF6EF]"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" />
                      <span className="font-sans text-[11px] leading-tight text-[#FAF6EF]/95">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* 5. Premium CTA */}
                <div className="pt-1 pb-1">
                  <Link
                    to="/shop?category=Bridal+%2F+Wedding"
                    className="w-full inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 bg-gradient-to-r from-[#C6A15B] via-[#C6A15B] to-[#C6A15B] hover:from-[#C6A15B] hover:to-[#C6A15B] text-[#4A291C] text-xs font-bold uppercase tracking-[0.22em] transition-all duration-300 shadow-lg"
                  >
                    <span>EXPLORE THE COLLECTION</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Curated Jewellery Showcase Grid */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#C6A15B]/35">
              <div>
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-[#C6A15B] block mb-1">
                  Curated Heritage Showcase
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#4A291C] font-normal">
                  Bridal, Kundan, Temple &amp; Choker Sets
                </h3>
              </div>
              <Link
                to="/shop?category=Bridal+%2F+Wedding"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#70432E] hover:text-[#C6A15B] transition-colors shrink-0"
              >
                <span>View All Sets</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {bridalProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>

        {/* View All Bridal Link */}
        <div className="text-center">
          <Link
            to="/shop?category=Bridal+%2F+Wedding"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#70432E] hover:bg-[#4A291C] text-white text-xs font-bold uppercase tracking-[0.2em] transition-colors shadow-md"
          >
            <span>Explore Complete Bridal Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
