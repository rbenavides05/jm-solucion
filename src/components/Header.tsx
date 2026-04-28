import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Turnos', href: '#turnos' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a1628] shadow-lg shadow-black/30' : 'bg-[#0a1628]/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNav('#inicio')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 bg-[#f5c518] rounded-lg flex items-center justify-center group-hover:bg-[#ffd700] transition-colors">
              <Zap className="w-5 h-5 text-[#0a1628]" strokeWidth={2.5} />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">
              JM<span className="text-[#f5c518]">-Solution</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-gray-300 hover:text-[#f5c518] text-sm font-medium transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#f5c518] group-hover:w-full transition-all duration-200" />
              </button>
            ))}
          </nav>

          {/* CTA button */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNav('#turnos')}
              className="bg-[#f5c518] text-[#0a1628] font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-[#ffd700] transition-all duration-200 hover:shadow-lg hover:shadow-[#f5c518]/30 active:scale-95"
            >
              Solicitar servicio 24/7
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#0d2137] border-t border-white/10 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="block w-full text-left text-gray-300 hover:text-[#f5c518] font-medium py-2 transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('#turnos')}
            className="w-full bg-[#f5c518] text-[#0a1628] font-bold py-3 rounded-lg mt-2 hover:bg-[#ffd700] transition-colors"
          >
            Solicitar servicio 24/7
          </button>
        </div>
      </div>
    </header>
  );
}
