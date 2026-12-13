import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Flame, Leaf, Award } from 'lucide-react';
import { DishCard } from '../components/dish/DishCard';
import { dishApi } from '../lib/dishApi';
import type { Dish } from '../types';

const HERO_BG = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80';
const DINING_IMG = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80';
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
    dishApi.getFeatured()
      .then(setFeatured)
      .catch(() => { })
      .finally(() => setLoadingDishes(false));
  }, []);

  return (
    <div className="bg-[#0A0A0A]">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image with blur */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${HERO_BG})`, filter: 'blur(3px)' }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/70 via-[#0A0A0A]/50 to-[#0A0A0A]" />

        {/* Content — sharp, no blur */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-3xl">
            <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-6 flex items-center gap-3">
              Where Fire Meets Craft
              <span className="flex-1 h-px bg-[#C9A050]/30 max-w-[80px]" />
            </p>

            <h1 className="font-display text-6xl md:text-8xl text-[#F5F5F5] leading-[1.05] mb-6">
              An Evening<br />
              <em className="not-italic text-[#C9A050]">of Flavour</em>
            </h1>

            <p className="text-[#9A9A9A] text-lg leading-relaxed max-w-lg mb-10">
              Bold ingredients. Thoughtful technique.<br />
              An unforgettable experience from first bite to last.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-[#C9A050] hover:bg-[#B8903D] text-[#0A0A0A] font-semibold px-7 py-3.5 rounded-lg transition-colors tracking-wide"
              >
                Explore Menu
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-[#3A3A3A] hover:border-[#C9A050]/40 text-[#9A9A9A] hover:text-[#F5F5F5] font-medium px-7 py-3.5 rounded-lg transition-all"
              >
                Our Story
              </Link>
            </div>

            {/* Awards bar */}
            <div className="mt-14 inline-flex items-center gap-6 border border-[#2A2A2A] bg-[#111111]/80 backdrop-blur-sm rounded-lg px-6 py-4">
              <div className="text-center">
                <div className="text-[#C9A050] text-xs tracking-widest uppercase font-medium">Michelin</div>
                <div className="text-[#6B6B6B] text-[11px] mt-0.5">Recommended</div>
              </div>
              <div className="w-px h-8 bg-[#2A2A2A]" />
              <div className="text-center">
                <div className="text-[#C9A050] text-xs tracking-widest uppercase font-medium">Wine Spectator</div>
                <div className="text-[#6B6B6B] text-[11px] mt-0.5">Award of Excellence</div>
              </div>
              <div className="w-px h-8 bg-[#2A2A2A]" />
              <div className="text-center flex items-center gap-1.5">
                <Star className="w-3 h-3 text-[#C9A050] fill-current" />
                <div>
                  <div className="text-[#C9A050] text-xs font-semibold">4.9</div>
                  <div className="text-[#6B6B6B] text-[11px]">312 reviews</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[#9A9A9A] text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#C9A050] to-transparent" />
        </div>
      </section>

      {/* ── INTRO ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-5">
              The Savoria Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-[#F5F5F5] leading-[1.15] mb-6">
              Craft at the<br />Centre of Every Plate
            </h2>
            <p className="text-[#6B6B6B] leading-relaxed mb-5">
              Savoria was born from a simple belief: that a great meal is one of life's most reliable pleasures. Our kitchen is led by chefs who trained in some of Europe's finest establishments, bringing rigour and warmth to every service.
            </p>
            <p className="text-[#6B6B6B] leading-relaxed mb-8">
              The room itself was designed to slow you down — no bright screens, no hurried timings. Just candlelight, honest conversation, and food worthy of your full attention.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[#C9A050] text-sm font-medium hover:gap-3 transition-all"
            >
              Read our full story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative">
            <img
              src={DINING_IMG}
              alt="Savoria dining room"
              className="w-full h-[480px] object-cover rounded-xl"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-[#C9A050]/10" />
            {/* Gold accent box */}
            <div className="absolute -bottom-6 -left-6 bg-[#C9A050] text-[#0A0A0A] px-6 py-4 rounded-lg">
              <div className="font-display text-3xl font-bold">12+</div>
              <div className="text-xs font-medium mt-0.5">Years of Fine Dining</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED DISHES ───────────────────────────── */}
      <section className="bg-[#0D0D0D] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-3">
                Chef's Selection
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-[#F5F5F5] leading-tight">
                Featured Dishes
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 border border-[#3A3A3A] hover:border-[#C9A050]/40 text-[#9A9A9A] hover:text-[#C9A050] text-sm font-medium px-5 py-2.5 rounded-lg transition-all flex-shrink-0"
            >
              View All Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingDishes ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-80 bg-[#111111] border border-[#2A2A2A] rounded-xl animate-pulse" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((dish) => <DishCard key={dish.id} dish={dish} />)}
            </div>
          ) : (
            <div className="text-center py-16 text-[#3A3A3A]">
              <p className="font-display text-2xl">Menu coming soon</p>
            </div>
          )}
        </div>
      </section>

      {/* ── GALLERY ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="text-center mb-14">
          <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            The Experience
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-[#F5F5F5]">
            From the Kitchen
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[FOOD_1, FOOD_2, FOOD_3, FOOD_4].map((src, i) => (
            <div key={i} className={`overflow-hidden rounded-xl ${i === 0 ? 'row-span-2' : ''}`}>
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                className={`w-full object-cover hover:scale-105 transition-transform duration-500 ${i === 0 ? 'h-full min-h-[400px]' : 'h-48'}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────── */}
      <section className="bg-[#0D0D0D] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-3">
              Why Savoria
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-[#F5F5F5]">
              Built on Four Pillars
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_ITEMS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-[#111111] border border-[#2A2A2A] hover:border-[#C9A050]/30 rounded-xl p-6 transition-colors group"
              >
                <div className="w-11 h-11 bg-[#C9A050]/10 group-hover:bg-[#C9A050]/20 rounded-lg flex items-center justify-center mb-4 transition-colors">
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
