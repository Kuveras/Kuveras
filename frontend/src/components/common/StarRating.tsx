import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  count?: number;
  showCount?: boolean;
  size?: 'sm' | 'md';
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating = 4.8,
  count,
  showCount = true,
  size = 'sm',
}) => {
  const safeRating = typeof rating === 'number' && !isNaN(rating) ? rating : 4.8;
  const safeCount = typeof count === 'number' && !isNaN(count) ? count : undefined;
  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center text-[#C6A15B]">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${iconSize} ${
              star <= Math.floor(safeRating)
                ? 'fill-[#C6A15B] text-[#C6A15B]'
                : star - safeRating < 1
                ? 'fill-[#C6A15B]/50 text-[#C6A15B]'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
      {showCount && (
        <span className="text-xs text-[#70432E] font-sans">
          {safeRating.toFixed(1)} {safeCount !== undefined && `(${safeCount})`}
        </span>
      )}
    </div>
  );
};
