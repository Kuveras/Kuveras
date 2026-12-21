import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import { formatINR } from '../../utils/pricing';
import { SafeImage } from './SafeImage';

interface SearchAutocompleteProps {
  query: string;
  onClose: () => void;
  onSelectQuery: (term: string) => void;
}

const POPULAR_SEARCHES = [
  "Kundan Jewellery",
  "Bridal Necklace",
  "Temple Jewellery",
  "Rani Haar",
  "Cubic Zirconia",
];

export const SearchAutocomplete: React.FC<SearchAutocompleteProps> = ({
  query,
  onClose,
  onSelectQuery,
}) => {
  const { products } = useProducts();
  const navigate = useNavigate();
  const trimmed = query.trim().toLowerCase();

  const matchingProducts = trimmed.length >= 2
    ? products.filter((p) => {
        return (
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          (p.categories && p.categories.some((c) => c.toLowerCase().includes(trimmed))) ||
          (p.subcategory && p.subcategory.toLowerCase().includes(trimmed)) ||
          p.tags.some((t) => t.toLowerCase().includes(trimmed))
        );
      })
    : products.slice(0, 4);

  const displayedProducts = matchingProducts.slice(0, 4);

  const handleSearchClick = (term: string) => {
    onSelectQuery(term);
    onClose();
    navigate(`/shop?search=${encodeURIComponent(term)}`);
  };

  return (
    <div
      role="listbox"
      onMouseDown={(e) => e.preventDefault()}
      className="absolute top-[calc(100%+6px)] left-0 w-full bg-[#FAF6EF] border border-[#C6A15B]/35 rounded-[4px] shadow-lg overflow-hidden z-50 animate-fade-in-fast max-h-[460px] overflow-y-auto"
    >
      <div className="p-4 sm:p-5 space-y-5 divide-y divide-[#C6A15B]">
        {/* POPULAR SEARCHES */}
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B] block mb-2 font-sans">
            Popular Searches
          </span>
          <div className="flex flex-wrap gap-2">
            {POPULAR_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleSearchClick(term)}
                className="px-3 py-1.5 text-xs text-[#4A291C] bg-[#FAF6EF] hover:bg-[#FAF6EF] hover:text-[#C6A15B] border border-[#C6A15B]/35 hover:border-[#C6A15B] rounded transition-all duration-150 font-sans"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="pt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B] block font-sans">
              Products {trimmed ? `(${matchingProducts.length})` : ''}
            </span>
            {trimmed && matchingProducts.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(`/shop?search=${encodeURIComponent(query)}`);
                }}
                className="text-xs text-[#4A291C] hover:text-[#C6A15B] transition-colors"
              >
                View all results →
              </button>
            )}
          </div>

          {displayedProducts.length === 0 ? (
            <p className="text-xs text-[#70432E] py-3">
              No jewellery items found matching &ldquo;{query.trim()}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {displayedProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 p-2 rounded hover:bg-[#FAF6EF] border border-transparent hover:border-[#C6A15B]/35 transition-all cursor-pointer group"
                >
                  <div className="w-12 h-14 bg-[#FAF6EF] overflow-hidden rounded shrink-0 border border-[#C6A15B]/35">
                    <SafeImage
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] uppercase font-medium text-[#C6A15B] tracking-wider block truncate">
                      {product.category}
                    </span>
                    <h4 className="text-xs font-serif font-normal text-[#4A291C] group-hover:text-[#C6A15B] truncate transition-colors">
                      {product.name}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-0.5 font-sans">
                      <span className="text-xs font-semibold text-[#4A291C]">
                        {formatINR(product.salePrice)}
                      </span>
                      {product.price > product.salePrice && (
                        <span className="text-[10px] text-[#70432E] line-through">
                          {formatINR(product.price)}
                        </span>
                      )}
                      <span className="text-[10px] font-semibold text-[#0B5D3B] ml-1">
                        Rent (30%): <span className="text-[#4A291C] font-bold">{formatINR(product.rentalPrice)}</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
