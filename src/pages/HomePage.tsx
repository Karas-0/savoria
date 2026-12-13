import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Flame, Leaf, Award } from 'lucide-react';
import { DishCard } from '../components/dish/DishCard';
import { dishApi } from '../lib/dishApi';
import type { Dish } from '../types';

const HERO_BG = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80';
const DINING = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80';
const FOOD_1 = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80';
const FOOD_2 = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80';
const FOOD_3 = 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80';
const FOOD_4 = 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80';

const WHY_ITEMS = [
  { icon: Leaf, title: 'Seasonal Ingredients', desc: 'Every dish is built around what is freshest — sourced daily from local farms and artisan producers.' },
  { icon: Flame, title: 'Open Flame Craft', desc: 'Our kitchen uses live-fire techniques refined over decades to coax flavour from every cut and crop.' },
  { icon: Award, title: 'Recognized Excellence', desc: 'Acknowledged by culinary guides for consistent quality and a dining experience that endures.' },
  { icon: Star, title: 'Intimate Atmosphere', desc: 'A space designed to disappear around you — dark, warm, and entirely focused on the meal.' },
];

export default function HomePage() {
  const [featured, setFeatured] = useState<Dish[]>([]);
  const [loadingDishes, setLoadingDishes] = useState(true);

  useEffect(() => {
    document.title = 'Savoria — Fine Dining Restaurant';
  }, []);

  useEffect(() => {
    dishApi.getFeatured()
      .then(setFeatured)
      .catch(() => { })
      .finally(() => setLoadingDishes(false));
  }, []);

  return (
    <div className="bg-[#0A0A0A]">

      {/* ── HERO ───────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Blurred background — only the div is blurred, not the content */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${HERO_BG})`, filter: 'blur(3px)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/70 via-[#0A0A0A]/50 to-[#0A0A0A]" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 sm:pb-20">
          <div className="max-w-3xl">
            <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-5 flex items-center gap-3">
              Where Fire Meets Craft
              <span className="h-px bg-[#C9A050]/30 w-12 hidden sm:block" />
            </p>

            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl text-[#F5F5F5] leading-[1.05] mb-5 sm:mb-6">
              An Evening<br />
              <em className="not-italic text-[#C9A050]">of Flavour</em>
            </h1>

            <p className="text-[#9A9A9A] text-base sm:text-lg leading-relaxed max-w-lg mb-8 sm:mb-10">
              Bold ingredients. Thoughtful technique.
              An unforgettable experience from first bite to last.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-[#C9A050] hover:bg-[#B8903D] text-[#0A0A0A] font-semibold px-6 py-3 sm:px-7 sm:py-3.5 rounded-lg transition-colors text-sm sm:text-base"
              >
                Explore Menu <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center border border-[#3A3A3A] hover:border-[#C9A050]/40 text-[#9A9A9A] hover:text-[#F5F5F5] font-medium px-6 py-3 sm:px-7 sm:py-3.5 rounded-lg transition-all text-sm sm:text-base"
              >
                Our Story
              </Link>
            </div>

            {/* Awards bar — horizontal scroll on mobile */}
            <div className="mt-10 sm:mt-14 overflow-x-auto">
              <div className="inline-flex items-center gap-5 sm:gap-6 border border-[#2A2A2A] bg-[#111111]/80 backdrop-blur-sm rounded-lg px-5 sm:px-6 py-4 whitespace-nowrap min-w-max">
                <div>
                  <div className="text-[#C9A050] text-xs tracking-widest uppercase font-medium">Michelin</div>
                  <div className="text-[#6B6B6B] text-[11px] mt-0.5">Recommended</div>
                </div>
                <div className="w-px h-7 bg-[#2A2A2A]" />
                <div>
                  <div className="text-[#C9A050] text-xs tracking-widest uppercase font-medium">Wine Spectator</div>
                  <div className="text-[#6B6B6B] text-[11px] mt-0.5">Award of Excellence</div>
                </div>
                <div className="w-px h-7 bg-[#2A2A2A]" />
                <div className="flex items-center gap-1.5">
                  <Star className="w-3 h-3 text-[#C9A050] fill-current" />
                  <div>
                    <div className="text-[#C9A050] text-xs font-semibold">4.9</div>
                    <div className="text-[#6B6B6B] text-[11px]">312 reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 hidden sm:flex">
          <span className="text-[#9A9A9A] text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#C9A050] to-transparent" />
        </div>
      </section>

      {/* ── INTRO ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-5">The Savoria Story</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] leading-tight mb-5">
              Craft at the<br />Centre of Every Plate
            </h2>
            <p className="text-[#6B6B6B] leading-relaxed mb-4 text-sm sm:text-base">
              Savoria was born from a simple belief: that a great meal is one of life's most reliable pleasures. Our kitchen is led by chefs who trained in some of Europe's finest establishments.
            </p>
            <p className="text-[#6B6B6B] leading-relaxed mb-7 text-sm sm:text-base">
              The room itself was designed to slow you down — no bright screens, no hurried timings. Just candlelight, honest conversation, and food worthy of your full attention.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-[#C9A050] text-sm font-medium hover:gap-3 transition-all">
              Read our full story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative mt-4 lg:mt-0">
            <img
              src={DINING}
              alt="Savoria dining room"
              className="w-full h-64 sm:h-96 lg:h-[480px] object-cover rounded-xl"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-[#C9A050]/10 pointer-events-none" />
            <div className="absolute -bottom-5 -left-3 sm:-bottom-6 sm:-left-6 bg-[#C9A050] text-[#0A0A0A] px-4 sm:px-6 py-3 sm:py-4 rounded-lg shadow-xl">
              <div className="font-display text-2xl sm:text-3xl font-bold">12+</div>
              <div className="text-xs font-medium mt-0.5">Years of Fine Dining</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED DISHES ─────────────────────────── */}
      <section className="bg-[#0D0D0D] py-14 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div>
              <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-3">Chef's Selection</p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] leading-tight">
                Featured Dishes
              </h2>
            </div>
            <Link
              to="/menu"
              className="self-start sm:self-auto flex-shrink-0 inline-flex items-center gap-2 border border-[#3A3A3A] hover:border-[#C9A050]/40 text-[#9A9A9A] hover:text-[#C9A050] text-sm font-medium px-5 py-2.5 rounded-lg transition-all"
            >
              View All Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingDishes ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-72 bg-[#111111] border border-[#2A2A2A] rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {featured.map((dish) => <DishCard key={dish.id} dish={dish} />)}
            </div>
          ) : (
            <div className="text-center py-16 text-[#3A3A3A]">
              <p className="font-display text-2xl">Menu coming soon</p>
            </div>
          )}
        </div>
      </section>

      {/* ── GALLERY ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-24">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-3">The Experience</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5]">From the Kitchen</h2>
        </div>

        {/* Mobile: 2×2 uniform grid. Desktop: asymmetric 4-col layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {/* On desktop: first image spans 2 rows */}
          <div className="overflow-hidden rounded-xl lg:row-span-2">
            <img
              src={FOOD_1}
              alt="Gallery 1"
              className="w-full h-44 sm:h-52 lg:h-full object-cover hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
          {[FOOD_2, FOOD_3, FOOD_4].map((src, i) => (
            <div key={i} className="overflow-hidden rounded-xl">
              <img
                src={src}
                alt={`Gallery ${i + 2}`}
                className="w-full h-44 sm:h-52 lg:h-52 object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE US ───────────────────────────── */}
      <section className="bg-[#0D0D0D] py-14 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-3">Why Savoria</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5]">Built on Four Pillars</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {WHY_ITEMS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-[#111111] border border-[#2A2A2A] hover:border-[#C9A050]/30 rounded-2xl p-6 transition-colors group"
              >
                <div className="w-11 h-11 bg-[#C9A050]/10 group-hover:bg-[#C9A050]/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <Icon className="w-5 h-5 text-[#C9A050]" />
                </div>
                <h3 className="font-display text-[#F5F5F5] text-lg mb-2">{title}</h3>
                <p className="text-[#6B6B6B] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
