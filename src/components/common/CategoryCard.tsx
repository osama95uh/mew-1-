import React from 'react';
import { Category } from '../../types';
import { useCatalog } from '../../context/CatalogContext';

interface CategoryCardProps {
  category: Category;
  count?: number;
  className?: string;
  variant?: 'circle' | 'card';
  id?: string;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  count,
  className = '',
  variant = 'circle',
  id,
}) => {
  const { navigateTo } = useCatalog();

  const handleClick = () => {
    navigateTo({ type: 'category', slug: category.slug });
  };

  if (variant === 'circle') {
    return (
      <div
        id={id || `cat-item-${category.slug}`}
        onClick={handleClick}
        className={`group flex flex-col items-center cursor-pointer select-none text-center transition-transform hover:-translate-y-1 ${className}`}
      >
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-22 md:h-22 rounded-full p-1 bg-white border-2 border-slate-200 group-hover:border-[#FF5000] shadow-xs group-hover:shadow-md transition-all duration-200 overflow-hidden">
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <span className="mt-1.5 text-xs sm:text-xs font-bold text-slate-800 group-hover:text-[#FF5000] leading-tight transition-colors line-clamp-1 max-w-[85px] sm:max-w-[100px]">
          {category.name}
        </span>
        {typeof count === 'number' && (
          <span className="text-[10px] text-slate-400 font-semibold mt-0.5">
            {count}টি লট
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      id={id || `cat-card-${category.slug}`}
      onClick={handleClick}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-slate-900 border border-slate-200 shadow-xs aspect-[4/3] flex flex-col justify-end p-3 sm:p-4 text-white transition-all hover:shadow-lg ${className}`}
    >
      <img
        src={category.image}
        alt={category.name}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-80 transition-all duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
      <div className="relative z-10">
        <h4 className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-yellow-300 transition-colors">
          {category.name}
        </h4>
        {category.description && (
          <p className="text-[11px] text-slate-300 line-clamp-1 hidden sm:block mt-0.5">
            {category.description}
          </p>
        )}
        <span className="inline-block mt-1 text-[11px] font-bold text-[#FF5000] bg-white/90 px-2 py-0.5 rounded">
          পাইকারি লট দেখুন &rarr;
        </span>
      </div>
    </div>
  );
};
