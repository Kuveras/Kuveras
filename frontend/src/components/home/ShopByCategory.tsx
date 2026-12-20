import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const ShopByCategory: React.FC = () => {
  const categories = [
    {
      title: 'Shop Cubic Zirconia',
      subtitle: 'MODERN SOLITAIRE & DIAMOND BRILLIANCE',
      image: '/images/categories/cubic-zirconia.jpg',
      alt: 'Kuveras Cubic Zirconia Jewellery Collection',
      link: '/shop?category=Cubic+Zirconia',
    },
    {
      title: 'Shop Ethnic',
      subtitle: 'ROYAL KUNDAN, RAJWADI & TEMPLE CRAFT',
      image: '/images/categories/ethnic.jpg',
      alt: 'Kuveras Ethnic Kundan, Rajwadi and Temple Jewellery Collection',
      link: '/shop?category=Kundan',
    },
  ];

  return (
    <section className="py-16 bg-[#FAF6EF] border-b border-[#C6A15B]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B] block mb-1">
            Visual Directory
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A291C]">
            Shop By Style Category
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              to={cat.link}
              className="group relative aspect-[3/2] w-full overflow-hidden border border-[#C6A15B]/35 hover:border-[#C6A15B]/60 shadow-luxury hover:shadow-luxury-lg transition-all duration-500 block"
            >
              <img
                src={cat.image}
                alt={cat.alt}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                <span className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-[#C6A15B] uppercase block mb-1.5">
                  {cat.subtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAF6EF] mb-3">
                  {cat.title}
                </h3>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C6A15B] group-hover:translate-x-1 transition-transform duration-300">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
