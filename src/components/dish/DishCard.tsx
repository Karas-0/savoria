import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import type { Dish } from '../../types';

interface DishCardProps {
  dish: Dish;
}

export function DishCard({ dish }: DishCardProps) {
  return (
    <article className="group bg-[#111111] border border-[#2A2A2A] rounded-xl overflow-hidden hover:border-[#C9A050]/40 transition-all duration-300">
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-[#1A1A1A]">
        {dish.image_url ? (
          <img
            src={dish.image_url}
            alt={dish.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl opacity-20">🍽</span>
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />

        {dish.is_featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-[#C9A050] text-[#0A0A0A] text-xs font-semibold px-2.5 py-1 rounded-full">
            <Star className="w-3 h-3" fill="currentColor" />
            Featured
          </div>
        )}

        {!dish.is_available && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-[#9A9A9A] text-sm font-medium border border-[#3A3A3A] px-3 py-1 rounded-full">
              Unavailable
            </span>
          </div>
        )}

        <div className="absolute bottom-3 right-3 bg-[#0A0A0A]/90 backdrop-blur-sm border border-[#C9A050]/30 text-[#C9A050] font-semibold text-sm px-3 py-1 rounded-lg">
          ${dish.price.toFixed(2)}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {dish.category && (
          <span className="text-[#C9A050] text-xs tracking-widest uppercase font-medium">
            {dish.category.name}
          </span>
        )}
        <h3 className="font-display text-[#F5F5F5] text-xl mt-1 mb-2 leading-tight group-hover:text-[#C9A050] transition-colors">
          {dish.name}
        </h3>
        <p className="text-[#6B6B6B] text-sm leading-relaxed line-clamp-2 mb-4">
          {dish.description}
        </p>

        <Link
          to={`/menu/${dish.id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#C9A050] hover:gap-3 transition-all duration-200"
        >
          View Details
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
