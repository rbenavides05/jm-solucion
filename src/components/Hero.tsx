import { ArrowRight, Clock, Shield, Zap } from 'lucide-react';

const badges = [
  { icon: Clock, text: 'Disponible 24/7' },
  { icon: Shield, text: 'Servicio garantizado' },
  { icon: Zap, text: 'Atención inmediata' },
];

export default function Hero() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a1628]"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #f5c518 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Glow effects */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#f5c518]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#f5c518]/15 border border-[#f5c518]/30 text-[#f5c518] text-sm font-semibold px-4 py-2 rounded-full mb-8 animate-pulse">
          <span className="w-2 h-2 bg-[#f5c518] rounded-full" />
          Servicio activo ahora mismo
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
          Soluciones técnicas{' '}
          <span className="text-[#f5c518] relative">
            24/7
            <span className="absolute -bottom-1 left-0 right-0 h-1 bg-[#f5c518]/40 rounded-full" />
          </span>{' '}
          <br className="hidden sm:block" />
          para tu hogar o negocio
        </h1>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Servicios profesionales de electricidad, gasfitería y circuito cerrado.
          Agenda tu turno disponible y recibe atención rápida por WhatsApp.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={() => handleNav('#turnos')}
            className="group flex items-center justify-center gap-2 bg-[#f5c518] text-[#0a1628] font-bold text-base px-8 py-4 rounded-xl hover:bg-[#ffd700] transition-all duration-200 hover:shadow-2xl hover:shadow-[#f5c518]/40 active:scale-95"
          >
            Separar turno
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => handleNav('#servicios')}
            className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-bold text-base px-8 py-4 rounded-xl hover:bg-white/20 transition-all duration-200 active:scale-95"
          >
            Ver servicios
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-4">
          {badges.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 bg-[#0d2137] border border-white/10 rounded-xl px-5 py-3 text-sm text-gray-300"
            >
              <Icon className="w-4 h-4 text-[#f5c518]" />
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full fill-[#0f172a]">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}
