import { Zap, Droplets, Camera, Fan, CheckCircle } from 'lucide-react';

const services = [
  {
    icon: Zap,
    title: 'Servicio Eléctrico',
    color: '#f5c518',
    bg: 'bg-[#f5c518]/10',
    border: 'border-[#f5c518]/20',
    hoverBorder: 'hover:border-[#f5c518]/60',
    items: [
      'Instalaciones eléctricas',
      'Reparación de fallas',
      'Mantenimiento preventivo',
      'Emergencias eléctricas',
    ],
  },
  {
    icon: Droplets,
    title: 'Gasfitería',
    color: '#38bdf8',
    bg: 'bg-sky-400/10',
    border: 'border-sky-400/20',
    hoverBorder: 'hover:border-sky-400/60',
    items: [
      'Reparación de fugas',
      'Instalación de tuberías',
      'Destape de cañerías',
      'Mantenimiento general',
    ],
  },
  {
    icon: Camera,
    title: 'Circuito Cerrado',
    color: '#34d399',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/20',
    hoverBorder: 'hover:border-emerald-400/60',
    items: [
      'Instalación de cámaras',
      'Configuración de CCTV',
      'Mantenimiento de cámaras',
      'Seguridad para hogares y negocios',
    ],
  },
  {
    icon: Fan,
    title: 'Técnico HVAC (Aire Acondicionado)',
    color: '#f5c518',
    bg: 'bg-[#f5c518]/10',
    border: 'border-[#f5c518]/20',
    hoverBorder: 'hover:border-[#f5c518]/60',
    items: [
      'Instalación y puesta en marcha de sistemas HVAC',
      'Diagnóstico y reparación de fallas electromecánicas',
      'Mantenimiento preventivo y correctivo especializado',
    ],
  },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-[#0f172a] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-[#f5c518] text-sm font-bold uppercase tracking-widest">
            Nuestros servicios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Todo lo que tu hogar o negocio necesita
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Técnicos certificados listos para resolver cualquier problema de forma
            rápida, segura y con garantía.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map(({ icon: Icon, title, color, bg, border, hoverBorder, items }) => (
            <div
              key={title}
              className={`group relative bg-[#0d2137] border ${border} ${hoverBorder} rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1`}
            >
              {/* Icon */}
              <div className={`w-14 h-14 ${bg} rounded-xl flex items-center justify-center mb-6`}>
                <Icon className="w-7 h-7" style={{ color }} strokeWidth={2} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-5">{title}</h3>

              {/* Items */}
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-400 text-sm">
                    <CheckCircle
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color }}
                      strokeWidth={2}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: `inset 0 0 40px ${color}08` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
