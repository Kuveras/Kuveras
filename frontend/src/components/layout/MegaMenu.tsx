import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Gem } from 'lucide-react';

export type MegaMenuType = 'jewellery' | 'bridal' | 'temple' | 'bracelets' | 'rent' | null;

interface MegaMenuProps {
  menuType: MegaMenuType;
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

interface CategoryItem {
  name: string;
  path: string;
  image?: string;
  subcategories?: { name: string; path: string }[];
}

const CATEGORY_ITEMS: CategoryItem[] = [
  {
    name: 'Kundan',
    path: '/shop?category=Kundan',
    image: '/images/04/IMG_2195-scaled.jpg',
  },
  {
    name: 'Cubic Zirconia',
    path: '/shop?category=Cubic+Zirconia',
    image: '/images/05/IMG_2376-scaled-e1746799678318.jpg',
  },
  {
    name: 'Choker',
    path: '/shop?category=Choker',
    image: '/images/04/IMG_2261-scaled.jpg',
  },
  {
    name: 'Rajwadi',
    path: '/shop?category=Rajwadi',
    image: '/images/04/IMG_2149-scaled.jpg',
  },
  {
    name: 'Temple',
    path: '/shop?category=Temple',
    image: '/images/04/IMG_2046-scaled.jpg',
  },
  {
    name: 'Earrings',
    path: '/shop?category=Earrings',
  },
  {
    name: 'Bracelets',
    path: '/shop?category=Bracelets',
  },
  {
    name: 'Bangles',
    path: '/shop?category=Bangles',
  },
  {
    name: 'Rings',
    path: '/shop?category=Rings',
  },
  {
    name: 'Bridal / Wedding',
    path: '/shop?category=Bridal+%2F+Wedding',
    image: '/images/04/IMG_1897-scaled.jpg',
  },
  {
    name: 'Head Jewellery',
    path: '/shop?category=Head+Jewellery',
    subcategories: [
      { name: 'Matha Patti', path: '/shop?category=Head+Jewellery&subcategory=Matha+Patti' },
      { name: 'Matha Tikka', path: '/shop?category=Head+Jewellery&subcategory=Matha+Tikka' },
    ],
  },
  {
    name: 'Necklace',
    path: '/shop?category=Necklace',
    image: '/images/04/IMG_2105-scaled.jpg',
  },
];

const PRICE_ITEMS = [
  { label: 'Under ₹3,000', path: '/shop?budget=under-3000', desc: 'Everyday elegance & gifting' },
  { label: 'Under ₹5,000', path: '/shop?budget=under-5000', desc: 'Contemporary & festive picks' },
  { label: '₹5,000 – ₹10,000', path: '/shop?budget=5000-10000', desc: 'Festive & statement pieces' },
  { label: '₹10,000 & above', path: '/shop?budget=above-10000', desc: 'Grand bridal & heritage suites' },
];

const OCCASION_ITEMS = [
  { label: 'Daily Wear', path: '/shop?occasion=Daily+Wear' },
  { label: 'Festive', path: '/shop?occasion=Festive' },
  { label: 'Bridal', path: '/shop?occasion=Bridal' },
  { label: 'Party Wear', path: '/shop?occasion=Party+Wear' },
  { label: 'Office Wear', path: '/shop?occasion=Office+Wear' },
  { label: 'Date Night', path: '/shop?occasion=Date+Night' },
  { label: 'Wedding', path: '/shop?occasion=Bridal' },
  { label: 'Day Out', path: '/shop?occasion=Day+Out' },
];

export const MegaMenu: React.FC<MegaMenuProps> = ({
  menuType,
  onClose,
  onMouseEnter,
  onMouseLeave,
}) => {
  const [allJewelleryTab, setAllJewelleryTab] = useState<'category' | 'price' | 'occasion'>('category');
  const navigate = useNavigate();

  if (!menuType) return null;

  const handleNavigate = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="region"
      aria-label="Kuveras Luxury Mega Menu"
      className="absolute top-full left-0 right-0 w-full bg-[#FAF6EF] border-t border-t-[#C6A15B] border-b border-[#C6A15B]/35 shadow-xl z-[1000] transition-all duration-200 ease-out"
      style={{
        animation: 'fadeInSlide 180ms ease-out forwards',
      }}
    >
      <div className="max-w-[1340px] mx-auto px-6 py-6 lg:py-8">
        
        {/* ================================================== */}
        {/* 1. ALL JEWELLERY MEGA MENU                          */}
        {/* ================================================== */}
        {menuType === 'jewellery' && (
          <div className="flex gap-8 items-stretch">
            
            {/* LEFT SIDEBAR TABS */}
            <div className="w-48 shrink-0 space-y-1.5 border-r border-[#C6A15B]/35 pr-5">
              <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C6A15B] block px-3 mb-2">
                BROWSE BY
              </span>
              
              <button
                type="button"
                onMouseEnter={() => setAllJewelleryTab('category')}
                onClick={() => setAllJewelleryTab('category')}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-sans font-semibold transition-all cursor-pointer flex items-center justify-between ${
                  allJewelleryTab === 'category'
                    ? 'bg-[#FAF6EF] text-[#70432E] shadow-2xs border-l-3 border-l-[#C6A15B]'
                    : 'text-[#4A291C] hover:text-[#C6A15B] hover:bg-[#FAF6EF]'
                }`}
              >
                <span>Category</span>
                {allJewelleryTab === 'category' && <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B]" />}
              </button>

              <button
                type="button"
                onMouseEnter={() => setAllJewelleryTab('price')}
                onClick={() => setAllJewelleryTab('price')}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-sans font-semibold transition-all cursor-pointer flex items-center justify-between ${
                  allJewelleryTab === 'price'
                    ? 'bg-[#FAF6EF] text-[#70432E] shadow-2xs border-l-3 border-l-[#C6A15B]'
                    : 'text-[#4A291C] hover:text-[#C6A15B] hover:bg-[#FAF6EF]'
                }`}
              >
                <span>Price</span>
                {allJewelleryTab === 'price' && <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B]" />}
              </button>

              <button
                type="button"
                onMouseEnter={() => setAllJewelleryTab('occasion')}
                onClick={() => setAllJewelleryTab('occasion')}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-sans font-semibold transition-all cursor-pointer flex items-center justify-between ${
                  allJewelleryTab === 'occasion'
                    ? 'bg-[#FAF6EF] text-[#70432E] shadow-2xs border-l-3 border-l-[#C6A15B]'
                    : 'text-[#4A291C] hover:text-[#C6A15B] hover:bg-[#FAF6EF]'
                }`}
              >
                <span>Occasion</span>
                {allJewelleryTab === 'occasion' && <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B]" />}
              </button>
            </div>

            {/* MIDDLE MAIN CONTENT AREA */}
            <div className="flex-1 min-w-0 pr-4">
              
              {/* CATEGORY TAB CONTENT (3-column Grid with Small Circular Thumbnails) */}
              {allJewelleryTab === 'category' && (
                <div>
                  <h4 className="font-serif text-base text-[#4A291C] font-normal mb-4 pb-2 border-b border-[#FAF6EF] flex items-center justify-between">
                    <span>Explore Jewellery Categories</span>
                    <Link
                      to="/shop"
                      onClick={onClose}
                      className="text-[11px] font-sans font-semibold text-[#70432E] hover:text-[#C6A15B] uppercase tracking-widest cursor-pointer"
                    >
                      View All Products →
                    </Link>
                  </h4>

                  <div className="grid grid-cols-3 gap-x-6 gap-y-3 max-h-[380px] overflow-y-auto pr-2 no-scrollbar">
                    {CATEGORY_ITEMS.map((item) => (
                      <div key={item.name} className="flex flex-col">
                        <Link
                          to={item.path}
                          onClick={onClose}
                          className="group flex items-center gap-3 p-2 rounded-lg hover:bg-[#FAF6EF] transition-all cursor-pointer text-left w-full"
                        >
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-10 h-10 rounded-full object-cover shrink-0 border border-[#C6A15B]/35 group-hover:scale-104 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full shrink-0 border border-[#C6A15B]/40 bg-[#FAF6EF] flex items-center justify-center text-[#70432E] group-hover:border-[#C6A15B] transition-colors">
                              <Gem className="w-4 h-4 text-[#C6A15B]" />
                            </div>
                          )}
                          <span className="font-serif text-sm text-[#4A291C] group-hover:text-[#C6A15B] font-normal flex-1 truncate transition-colors">
                            {item.name}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                        </Link>
                        {item.subcategories && (
                          <div className="pl-[58px] pb-1 flex flex-wrap gap-x-3 gap-y-1">
                            {item.subcategories.map((sub) => (
                              <Link
                                key={sub.name}
                                to={sub.path}
                                onClick={onClose}
                                className="text-[11px] font-sans text-[#70432E] hover:text-[#70432E] hover:underline transition-colors"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PRICE TAB CONTENT */}
              {allJewelleryTab === 'price' && (
                <div>
                  <h4 className="font-serif text-base text-[#4A291C] font-normal mb-4 pb-2 border-b border-[#FAF6EF] flex items-center justify-between">
                    <span>Shop Jewellery By Budget Range</span>
                    <Link
                      to="/shop"
                      onClick={onClose}
                      className="text-[11px] font-sans font-semibold text-[#70432E] hover:text-[#C6A15B] uppercase tracking-widest cursor-pointer"
                    >
                      View All Products →
                    </Link>
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {PRICE_ITEMS.map((p) => (
                      <Link
                        key={p.label}
                        to={p.path}
                        onClick={onClose}
                        className="group block p-4 bg-[#FAF6EF] border border-[#C6A15B]/35 hover:border-[#C6A15B] rounded-xl text-left transition-all hover:shadow-xs cursor-pointer"
                      >
                        <span className="font-serif text-base text-[#4A291C] group-hover:text-[#C6A15B] font-normal block mb-1">
                          {p.label}
                        </span>
                        <span className="font-sans text-xs text-[#70432E] block">
                          {p.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* OCCASION TAB CONTENT */}
              {allJewelleryTab === 'occasion' && (
                <div>
                  <h4 className="font-serif text-base text-[#4A291C] font-normal mb-4 pb-2 border-b border-[#FAF6EF] flex items-center justify-between">
                    <span>Curated Jewellery For Every Celebration</span>
                    <Link
                      to="/shop"
                      onClick={onClose}
                      className="text-[11px] font-sans font-semibold text-[#70432E] hover:text-[#C6A15B] uppercase tracking-widest cursor-pointer"
                    >
                      View All Products →
                    </Link>
                  </h4>
                  <div className="grid grid-cols-4 gap-3">
                    {OCCASION_ITEMS.map((o) => (
                      <Link
                        key={o.label}
                        to={o.path}
                        onClick={onClose}
                        className="group block p-3 bg-[#FAF6EF] border border-[#C6A15B]/35 hover:border-[#C6A15B] hover:bg-[#FAF6EF] rounded-lg text-center transition-all cursor-pointer"
                      >
                        <span className="font-serif text-sm text-[#4A291C] group-hover:text-[#C6A15B] font-normal block">
                          {o.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDEBAR PROMOTIONAL CARD */}
            <div className="w-[300px] shrink-0 border-l border-[#C6A15B]/35 pl-6">
              <Link
                to="/shop"
                onClick={onClose}
                className="group relative rounded-[14px] overflow-hidden border border-[#C6A15B]/35 shadow-sm cursor-pointer h-full min-h-[300px] flex flex-col justify-end p-5 text-white"
              >
                <img
                  src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85"
                  alt="Timeless Indian Elegance"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                <div className="relative z-10 space-y-1.5">
                  <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#C6A15B] block">
                    KUVERAS EDITORIAL
                  </span>
                  <h5 className="font-serif text-xl font-normal leading-snug text-white">
                    Timeless Indian Elegance
                  </h5>
                  <p className="font-sans text-xs text-white/80 leading-relaxed">
                    Discover handcrafted jewellery for every celebration.
                  </p>
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-wider text-[#C6A15B] group-hover:translate-x-1 transition-transform">
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>

          </div>
        )}

        {/* ================================================== */}
        {/* 2. BRIDAL MEGA MENU                                */}
        {/* ================================================== */}
        {menuType === 'bridal' && (
          <div className="grid grid-cols-3 gap-8 font-sans">
            <div>
              <h4 className="font-serif text-sm text-[#70432E] uppercase tracking-[0.16em] pb-2 border-b border-[#C6A15B]/35 mb-3 font-semibold">
                Bridal Categories
              </h4>
              <ul className="space-y-2 text-xs text-[#4A291C]">
                {[
                  { label: 'Bridal Sets', path: '/shop?category=Bridal+%2F+Wedding' },
                  { label: 'Choker Sets', path: '/shop?category=Choker' },
                  { label: 'Rani Haar', path: '/shop?category=Bridal+%2F+Wedding' },
                  { label: 'Matha Patti', path: '/shop?category=Bridal+%2F+Wedding' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      onClick={onClose}
                      className="block hover:text-[#C6A15B] hover:bg-[#FAF6EF] px-2 py-1 rounded transition-colors text-left w-full cursor-pointer"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-sm text-[#70432E] uppercase tracking-[0.16em] pb-2 border-b border-[#C6A15B]/35 mb-3 font-semibold">
                Craftsmanship &amp; Styles
              </h4>
              <ul className="space-y-1.5 text-xs text-[#4A291C]">
                {[
                  'Kundan',
                  'Temple',
                  'Cubic Zirconia',
                  'Rajwadi',
                  'Earrings',
                  'Bracelets',
                  'Bangles',
                ].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(`/shop?category=${encodeURIComponent(item)}`)}
                      className="hover:text-[#C6A15B] hover:bg-[#FAF6EF] px-2 py-1 rounded transition-colors text-left w-full cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Promotional Card */}
            <div
              onClick={() => handleNavigate('/shop?category=Bridal+%2F+Wedding')}
              className="group relative rounded-[14px] overflow-hidden border border-[#C6A15B]/35 shadow-sm cursor-pointer h-[240px] flex flex-col justify-end p-5 text-white"
            >
              <img
                src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85"
                alt="Royal Bridal Edit"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="relative z-10 space-y-1">
                <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#C6A15B] block">
                  BRIDAL COLLECTION
                </span>
                <h5 className="font-serif text-lg text-white font-normal">Royal Bridal Ensemble</h5>
                <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-wider text-[#C6A15B] group-hover:translate-x-1 transition-transform">
                  <span>Explore Bridal Edit →</span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* 3. TEMPLE MEGA MENU                                */}
        {/* ================================================== */}
        {menuType === 'temple' && (
          <div className="grid grid-cols-4 gap-8 font-sans">
            <div className="col-span-2">
              <h4 className="font-serif text-sm text-[#70432E] uppercase tracking-[0.16em] pb-2 border-b border-[#C6A15B]/35 mb-3 font-semibold">
                Temple Collections
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs text-[#4A291C]">
                {[
                  'Temple Jewellery',
                  'Temple Necklaces',
                  'Temple Earrings',
                  'Temple Bangles',
                  'Temple Sets',
                  'Goddess Lakshmi Motifs',
                  'Mango Mala',
                  'Kasulaperu Coins',
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleNavigate('/shop?category=Temple')}
                    className="hover:text-[#C6A15B] hover:bg-[#FAF6EF] px-2.5 py-1.5 rounded transition-colors text-left w-full cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-2">
              <div
                onClick={() => handleNavigate('/shop?category=Temple')}
                className="group relative rounded-[14px] overflow-hidden border border-[#C6A15B]/35 shadow-sm cursor-pointer h-[220px] flex flex-col justify-end p-5 text-white"
              >
                <img
                  src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=85"
                  alt="Divine Temple Artistry"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="relative z-10 space-y-1">
                  <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#C6A15B] block">
                    HERITAGE CRAFT
                  </span>
                  <h5 className="font-serif text-lg text-white font-normal">Divine Temple Artistry</h5>
                  <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-wider text-[#C6A15B] group-hover:translate-x-1 transition-transform">
                    <span>Explore Temple Edit →</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* 4. BRACELETS MEGA MENU                             */}
        {/* ================================================== */}
        {menuType === 'bracelets' && (
          <div className="grid grid-cols-4 gap-8 font-sans">
            <div className="col-span-2">
              <h4 className="font-serif text-sm text-[#70432E] uppercase tracking-[0.16em] pb-2 border-b border-[#C6A15B]/35 mb-3 font-semibold">
                Bracelet &amp; Bangle Categories
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs text-[#4A291C]">
                {[
                  { label: 'Bracelets', path: '/shop?category=Bracelets' },
                  { label: 'Bangles', path: '/shop?category=Bangles' },
                  { label: 'Gold-tone Bracelets', path: '/shop?category=Bracelets' },
                  { label: 'Statement Bracelets', path: '/shop?category=Bracelets' },
                  { label: 'Daily Wear Bracelets', path: '/shop?category=Bracelets' },
                  { label: 'Tennis Bracelets', path: '/shop?category=Bracelets' },
                  { label: 'Kada Bangles', path: '/shop?category=Bangles' },
                  { label: 'Kundan Bracelets', path: '/shop?category=Bracelets' },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={onClose}
                    className="block hover:text-[#C6A15B] hover:bg-[#FAF6EF] px-2.5 py-1.5 rounded transition-colors text-left w-full cursor-pointer"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="col-span-2">
              <div
                onClick={() => handleNavigate('/shop?category=Bracelets')}
                className="group relative rounded-[14px] overflow-hidden border border-[#C6A15B]/35 shadow-sm cursor-pointer h-[220px] flex flex-col justify-end p-5 text-white"
              >
                <img
                  src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=85"
                  alt="Graceful Wristwear"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="relative z-10 space-y-1">
                  <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#C6A15B] block">
                    WRISTWEAR
                  </span>
                  <h5 className="font-serif text-lg text-white font-normal">Graceful Wristwear &amp; Bangles</h5>
                  <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-wider text-[#C6A15B] group-hover:translate-x-1 transition-transform">
                    <span>Explore Bracelets →</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================== */}
        {/* 5. RENT INFO HOVER PANEL                           */}
        {/* ================================================== */}
        {menuType === 'rent' && (
          <div className="max-w-2xl mx-auto font-sans bg-[#FAF6EF] border border-[#C6A15B]/35 rounded-xl p-6 flex items-center justify-between gap-6">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 text-[#70432E]">
                <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
                <span className="text-xs font-semibold uppercase tracking-wider">3-Day Luxury Jewellery Rental</span>
              </div>
              <h4 className="font-serif text-xl text-[#4A291C] font-normal">Rent Designer Jewellery</h4>
              <p className="text-xs text-[#70432E] leading-relaxed">
                Choose your favourite statement bridal or heritage jewellery for your special occasion with doorstep delivery and WhatsApp concierge.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleNavigate('/rent-info')}
              className="px-5 py-3 bg-[#70432E] hover:bg-[#4A291C] text-white text-xs font-sans font-semibold uppercase tracking-widest rounded-lg transition-colors shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <span>View Rental Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
