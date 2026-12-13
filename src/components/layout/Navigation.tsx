import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  const isActive = (path: string) => location.pathname === path;

  const links = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/menu', label: 'Menu' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isOpen
          ? 'bg-[#0A0A0A]/98 backdrop-blur-md border-b border-[#2A2A2A]'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Bar — 72px on mobile, 80px on md+ */}
        <div className="flex items-center justify-between h-[72px] md:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-[#C9A050]/60 flex items-center justify-center group-hover:border-[#C9A050] transition-colors">
              <span className="font-display text-[#C9A050] text-sm font-bold">S</span>
            </div>
            <div>
              <span className="font-display text-[#F5F5F5] text-lg md:text-xl tracking-wide leading-none">Savoria</span>
              <div className="text-[#C9A050] text-[9px] tracking-[0.25em] uppercase mt-0.5">Restaurant</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`text-sm tracking-wide transition-colors ${isActive(path) ? 'text-[#C9A050]' : 'text-[#9A9A9A] hover:text-[#F5F5F5]'
                  }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/menu"
              className="hidden md:inline-flex items-center gap-2 bg-[#C9A050] hover:bg-[#B8903D] text-[#0A0A0A] text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors tracking-wide"
            >
              Explore Menu
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-[#9A9A9A] hover:text-[#F5F5F5] hover:bg-[#1A1A1A] transition-colors"
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu — full-width drop-down */}
      {isOpen && (
        <div className="md:hidden border-t border-[#2A2A2A] bg-[#0A0A0A]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 py-3 flex flex-col gap-1">
            {links.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive(path)
                    ? 'text-[#C9A050] bg-[#C9A050]/5'
                    : 'text-[#9A9A9A] hover:text-[#F5F5F5] hover:bg-[#1A1A1A]'
                  }`}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/menu"
              className="mt-1 mb-2 text-center bg-[#C9A050] hover:bg-[#B8903D] text-[#0A0A0A] text-sm font-semibold py-3 rounded-lg transition-colors"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
