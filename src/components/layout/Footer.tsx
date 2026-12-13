import { Link } from 'react-router-dom';
import { Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-[#1E1E1E] mt-24">
      {/* Top bar */}
      <div className="border-b border-[#1E1E1E]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-full border border-[#C9A050]/60 flex items-center justify-center">
                <span className="font-display text-[#C9A050] text-sm font-bold">S</span>
              </div>
              <span className="font-display text-[#F5F5F5] text-xl">Savoria</span>
            </div>
            <p className="text-[#6B6B6B] text-sm">Fine dining, crafted with passion.</p>
          </div>
          <Link
            to="/menu"
            className="bg-[#C9A050] hover:bg-[#B8903D] text-[#0A0A0A] text-sm font-semibold px-6 py-3 rounded-lg transition-colors tracking-wide"
          >
            View Full Menu
          </Link>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-[#C9A050] text-xs tracking-[0.2em] uppercase font-medium mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {[['/', 'Home'], ['/about', 'About Us'], ['/menu', 'Menu']].map(([path, label]) => (
              <li key={path}>
                <Link to={path} className="text-[#6B6B6B] hover:text-[#C9A050] text-sm transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[#C9A050] text-xs tracking-[0.2em] uppercase font-medium mb-4">
            Get in Touch
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#C9A050] flex-shrink-0" />
              <span className="text-[#6B6B6B] text-sm">01204398754</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#C9A050] flex-shrink-0" />
              <span className="text-[#6B6B6B] text-sm">karasnady87@gmail.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[#C9A050] text-xs tracking-[0.2em] uppercase font-medium mb-4">
            Hours
          </h3>
          <ul className="space-y-2.5">
            {[
              ['Mon – Thu', '12:00 – 22:00'],
              ['Fri – Sat', '12:00 – 23:00'],
              ['Sunday', '11:00 – 21:00'],
            ].map(([days, hours]) => (
              <li key={days} className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C9A050] flex-shrink-0" />
                <span className="text-[#6B6B6B] text-sm">
                  <span className="text-[#9A9A9A]">{days}:</span> {hours}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1E1E1E]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#3A3A3A] text-xs">
            © {new Date().getFullYear()} Savoria Restaurant. All rights reserved.
          </p>
          <Link to="/auth/login" className="text-[#2A2A2A] hover:text-[#6B6B6B] text-xs transition-colors">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
