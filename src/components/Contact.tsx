import { Clock, Phone, Shield, ArrowRight } from 'lucide-react';

export default function Contact() {
  const openWhatsApp = () => {
    window.open(
      'https://wa.me/593986550694?text=Hola%20JM-Solution%2C%20necesito%20información%20sobre%20sus%20servicios.',
      '_blank'
    );
  };

  return (
    <section id="contacto" className="bg-[#0f172a] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: info */}
          <div>
            <span className="text-[#f5c518] text-sm font-bold uppercase tracking-widest">
              Contacto directo
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-3 mb-6">
              Estamos disponibles para ti en todo momento
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Solicita tu servicio técnico de forma rápida y segura. Un técnico
              profesional te responderá a la brevedad.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#f5c518]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-[#f5c518]" />
                </div>
                <div>
                  <p className="text-white font-bold">Atención 24/7</p>
                  <p className="text-gray-400 text-sm">
                    Disponibles todos los días, incluidos feriados y fines de semana.
                    Emergencias atendidas de inmediato.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#25D366]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#25D366]" />
                </div>
                <div>
                  <p className="text-white font-bold">WhatsApp directo</p>
                  <p className="text-gray-400 text-sm">
                    Respuesta inmediata garantizada.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sky-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-sky-400" />
                </div>
                <div>
                  <p className="text-white font-bold">Servicio con garantía</p>
                  <p className="text-gray-400 text-sm">
                    Técnicos certificados. Trabajo garantizado y materiales de calidad
                    en todos los servicios.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: WhatsApp CTA card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#0d2137] to-[#0a1628] border border-white/10 rounded-2xl p-8 sm:p-10 text-center">
              {/* WhatsApp icon */}
              <div className="w-20 h-20 bg-[#25D366]/15 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>

              <h3 className="text-2xl font-black text-white mb-2">
                ¿Necesitas ayuda ahora?
              </h3>
              <p className="text-gray-400 mb-2">
                Contáctanos directamente por WhatsApp
              </p>
              <p className="text-[#25D366] text-2xl font-black mb-8"></p>

              <button
                onClick={openWhatsApp}
                className="group w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-[#25D366]/30 active:scale-95 text-base"
              >
                Chatear por WhatsApp
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-gray-400 text-sm">
                <span className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse" />
                En línea — tiempo de respuesta: inmediato
              </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -inset-px bg-gradient-to-br from-[#f5c518]/10 to-[#25D366]/10 rounded-2xl -z-10 blur-sm" />
          </div>
        </div>
      </div>
    </section>
  );
}
