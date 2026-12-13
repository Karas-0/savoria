import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight, Leaf, Users, Flame } from 'lucide-react';

const INTERIOR = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80';
const CHEF = 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80';
const KITCHEN = 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80';

const PILLARS = [
  {
    icon: Flame, label: 'Fire & Technique',
    text: 'We believe heat is the most expressive tool in the kitchen. Live-fire cooking connects us to something primal — and demands total attention.',
  },
  {
    icon: Leaf, label: 'Provenance First',
    text: 'We know the name of every farm that supplies us. When you eat here, you are part of a supply chain we are genuinely proud of.',
  },
  {
    icon: Users, label: 'The Room',
    text: 'A meal is a social act. We designed Savoria to encourage long tables, slow evenings, and conversations that outlast dessert.',
  },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — Savoria Restaurant';
  }, []);

  return (
    <div className="bg-[#0A0A0A] pt-[72px] md:pt-20">

      {/* PAGE HEADER */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${INTERIOR})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 to-[#0A0A0A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-5">
            Our Story
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-[#F5F5F5] leading-tight">
            Who We Are
          </h1>
        </div>
      </section>

      {/* STORY */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-5">
              The Beginning
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F5F5F5] leading-tight mb-5">
              A Kitchen Built on Conviction
            </h2>
            <p className="text-[#6B6B6B] leading-relaxed mb-4 text-sm sm:text-base">
              Savoria opened its doors in 2012 with a single conviction: that great cooking is an act of generosity. Our founders — childhood friends and culinary school graduates — wanted to create a space where food was taken seriously without being taken too solemnly.
            </p>
            <p className="text-[#6B6B6B] leading-relaxed mb-4 text-sm sm:text-base">
              The name comes from the Italian <em className="text-[#9A9A9A] not-italic">savore</em> — flavour, taste, the very thing we chase in every dish. It reminds us daily why we do this.
            </p>
            <p className="text-[#6B6B6B] leading-relaxed text-sm sm:text-base">
              Over a decade later, the kitchen has changed and grown, but the commitment to honest ingredients and careful preparation hasn't moved an inch.
            </p>
          </div>

          {/* Image — fixed height on mobile, taller on desktop */}
          <div className="relative mt-4 lg:mt-0">
            <img
              src={INTERIOR}
              alt="Savoria dining room"
              className="w-full h-64 sm:h-80 lg:h-[500px] object-cover rounded-xl"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-[#C9A050]/10 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="bg-[#0D0D0D] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="font-display text-3xl sm:text-4xl text-[#F5F5F5]">Our Philosophy</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8">
            {PILLARS.map(({ icon: Icon, label, text }) => (
              <div key={label} className="bg-[#111111] border border-[#2A2A2A] rounded-xl p-6 sm:p-8">
                <div className="w-11 h-11 bg-[#C9A050]/10 rounded-lg flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-[#C9A050]" />
                </div>
                <h3 className="font-display text-lg sm:text-xl text-[#F5F5F5] mb-3">{label}</h3>
                <p className="text-[#6B6B6B] text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM / CHEF */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Images — stack differently on mobile vs desktop */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <img
              src={CHEF}
              alt="Head chef"
              className="w-full h-44 sm:h-56 lg:h-64 object-cover rounded-xl"
              loading="lazy"
            />
            <img
              src={KITCHEN}
              alt="Kitchen"
              className="w-full h-44 sm:h-56 lg:h-64 object-cover rounded-xl mt-6 sm:mt-8"
              loading="lazy"
            />
          </div>

          <div>
            <p className="text-[#C9A050] text-xs tracking-[0.3em] uppercase font-medium mb-5">
              The Team
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F5F5F5] leading-tight mb-5">
              Led by Marcus Vail,<br />Executive Chef
            </h2>
            <p className="text-[#6B6B6B] leading-relaxed mb-4 text-sm sm:text-base">
              Marcus trained under three Michelin-starred chefs across France and Spain before returning home to build something of his own. His cooking is rooted in classical technique but refuses to be imprisoned by it.
            </p>
            <p className="text-[#6B6B6B] leading-relaxed mb-8 text-sm sm:text-base">
              He leads a kitchen of eleven, each of whom shares his obsession with the small things: the temperature of a resting steak, the precise moment to pull a sauce off the heat.
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-[#C9A050] hover:bg-[#B8903D] text-[#0A0A0A] font-semibold px-6 py-3 rounded-lg transition-colors text-sm sm:text-base"
            >
              See the Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
