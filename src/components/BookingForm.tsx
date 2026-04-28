import { useEffect, useState, FormEvent } from 'react';
import {
  Calendar,
  Clock,
  User,
  Phone,
  MapPin,
  Wrench,
  AlertTriangle,
  MessageCircle,
  ChevronRight,
  CheckCircle,
  XCircle,
  RefreshCw,
} from 'lucide-react';

const API_URL = '/api';

const serviceOptions = [
  'Servicio Eléctrico - Instalación',
  'Servicio Eléctrico - Reparación de fallas',
  'Servicio Eléctrico - Mantenimiento',
  'Servicio Eléctrico - Emergencia eléctrica',
  'Gasfitería - Reparación de fugas',
  'Gasfitería - Instalación de tuberías',
  'Gasfitería - Destape de cañerías',
  'Gasfitería - Mantenimiento general',
  'Circuito Cerrado - Instalación de cámaras',
  'Circuito Cerrado - Configuración CCTV',
  'Circuito Cerrado - Mantenimiento',
  'Técnico HVAC - Instalación y puesta en marcha de sistemas HVAC',
  'Técnico HVAC - Diagnóstico y reparación de fallas electromecánicas',
  'Técnico HVAC - Mantenimiento preventivo y correctivo especializado',
];

const shifts = [
  {
    id: 'manana',
    label: 'Mañana',
    hours: '08:00 - 12:00',
    icon: '🌅',
    availableHours: ['08:00', '09:00', '10:00', '11:00'],
  },
  {
    id: 'tarde',
    label: 'Tarde',
    hours: '14:00 - 18:00',
    icon: '☀️',
    availableHours: ['14:00', '15:00', '16:00', '17:00'],
  },
  {
    id: 'noche',
    label: 'Noche / Emergencia',
    hours: '18:00 - 22:00',
    icon: '🌙',
    availableHours: ['18:00', '19:00', '20:00', '21:00'],
  },
  {
    id: 'emergencia24',
    label: 'Emergencia 24/7',
    hours: 'Cualquier hora',
    icon: '🚨',
    availableHours: ['Ahora mismo', 'Lo antes posible'],
  },
];

interface BookingFromDB {
  id: number;
  client_name: string;
  phone: string;
  address: string;
  service: string;
  booking_date: string;
  shift: string;
  hour: string;
  attention_type: string;
  description: string;
  status: string;
}

interface FormData {
  name: string;
  phone: string;
  address: string;
  service: string;
  date: string;
  shift: string;
  shiftLabel: string;
  hour: string;
  attentionType: string;
  description: string;
}

const emptyForm: FormData = {
  name: '',
  phone: '',
  address: '',
  service: '',
  date: '',
  shift: '',
  shiftLabel: '',
  hour: '',
  attentionType: 'normal',
  description: '',
};

export default function BookingForm() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [selectedShift, setSelectedShift] = useState('');
  const [bookings, setBookings] = useState<BookingFromDB[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [sending, setSending] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const selectedShiftData = shifts.find((s) => s.id === selectedShift);
  const selectedHours = selectedShiftData?.availableHours || [];

  const normalizeDate = (date: string) => {
    return date?.split('T')[0];
  };

  const fetchBookings = async () => {
    try {
      setLoadingBookings(true);

      const res = await fetch(`${API_URL}/bookings`);
      const data = await res.json();

      if (data.ok) {
        setBookings(data.data);
      }
    } catch (error) {
      console.error('Error cargando reservas', error);
    } finally {
      setLoadingBookings(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const isHourOccupied = (hour: string) => {
    return bookings.some(
      (item) =>
        normalizeDate(item.booking_date) === form.date &&
        item.shift === form.shift &&
        item.hour === hour &&
        (item.status === 'pending' || item.status === 'confirmed')
    );
  };

  const occupiedCount = selectedHours.filter((hour) => isHourOccupied(hour)).length;
  const availableCount = selectedHours.length - occupiedCount;

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!form.name.trim()) newErrors.name = 'Requerido';
    if (!form.phone.trim()) newErrors.phone = 'Requerido';
    if (!form.address.trim()) newErrors.address = 'Requerido';
    if (!form.service) newErrors.service = 'Selecciona un servicio';
    if (!form.date) newErrors.date = 'Selecciona una fecha';
    if (!form.shift) newErrors.shift = 'Selecciona un turno';
    if (!form.hour) newErrors.hour = 'Selecciona una hora disponible';
    if (!form.description.trim()) newErrors.description = 'Describe el problema';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleShiftSelect = (id: string, label: string) => {
    setSelectedShift(id);
    setForm((prev) => ({
      ...prev,
      shift: id,
      shiftLabel: label,
      hour: '',
    }));
    setErrors((prev) => ({
      ...prev,
      shift: undefined,
      hour: undefined,
    }));
  };

  const handleHourSelect = (hour: string) => {
    if (isHourOccupied(hour)) return;

    setForm((prev) => ({ ...prev, hour }));
    setErrors((prev) => ({ ...prev, hour: undefined }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => {
      if (name === 'date') {
        return { ...prev, date: value, hour: '' };
      }

      return { ...prev, [name]: value };
    });

    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSending(true);

      const payload = {
        client_name: form.name,
        phone: form.phone,
        address: form.address,
        service: form.service,
        booking_date: form.date,
        shift: form.shift,
        hour: form.hour,
        attention_type: form.attentionType,
        description: form.description,
      };

      const res = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!data.ok) {
        alert(data.message || 'No se pudo crear la reserva');
        await fetchBookings();
        return;
      }

      await fetchBookings();

      const selectedShiftData = shifts.find((s) => s.id === form.shift);
      const shiftDisplay = selectedShiftData
        ? `${selectedShiftData.label} (${selectedShiftData.hours})`
        : form.shift;

      const message = `Hola JM-Solution, quiero separar un turno.

Nombre: ${form.name}
Celular: ${form.phone}
Dirección: ${form.address}
Servicio requerido: ${form.service}
Fecha: ${form.date}
Turno: ${shiftDisplay}
Hora seleccionada: ${form.hour}
Tipo de atención: ${form.attentionType === 'emergencia' ? 'Emergencia' : 'Normal'}
Descripción del problema: ${form.description}

Quedo atento a la confirmación. Gracias.`;

      const encoded = encodeURIComponent(message);
      window.open(`https://wa.me/593986550694?text=${encoded}`, '_blank');

      setForm(emptyForm);
      setSelectedShift('');
    } catch (error) {
      console.error(error);
      alert('Error creando la reserva');
    } finally {
      setSending(false);
    }
  };

  const inputBase =
    'w-full bg-[#0a1628] border rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5c518]/50 transition-all';

  return (
    <section id="turnos" className="bg-[#070f1e] py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#f5c518] text-sm font-bold uppercase tracking-widest">
            Agenda tu turno
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 mb-4">
            Disponibilidad de turnos
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Selecciona el turno que más te convenga, revisa los horarios disponibles
            y completa el formulario. Te confirmaremos por WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {shifts.map(({ id, label, hours, icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleShiftSelect(id, label)}
              className={`group flex flex-col items-center text-center p-5 rounded-2xl border-2 transition-all duration-200 ${
                selectedShift === id
                  ? 'bg-[#f5c518]/15 border-[#f5c518] shadow-lg shadow-[#f5c518]/20 scale-[1.02]'
                  : 'bg-[#0d2137] border-white/10 hover:border-[#f5c518]/40 hover:-translate-y-1'
              }`}
            >
              <span className="text-2xl mb-2">{icon}</span>

              <span
                className={`font-bold text-sm ${
                  selectedShift === id ? 'text-[#f5c518]' : 'text-white'
                }`}
              >
                {label}
              </span>

              <span className="text-gray-400 text-xs mt-1">{hours}</span>
            </button>
          ))}
        </div>

        {errors.shift && (
          <p className="text-red-400 text-sm text-center -mt-8 mb-8 flex items-center justify-center gap-1">
            <AlertTriangle className="w-4 h-4" /> {errors.shift}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-[#0d2137] border border-white/10 rounded-2xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-gray-300 text-sm font-medium mb-2">
                <User className="w-4 h-4 text-[#f5c518]" />
                Nombre completo
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Tu nombre completo"
                className={`${inputBase} ${
                  errors.name ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                }`}
              />

              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 text-sm font-medium mb-2">
                <Phone className="w-4 h-4 text-[#f5c518]" />
                Número de celular
              </label>

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="0999 000 000"
                className={`${inputBase} ${
                  errors.phone ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                }`}
              />

              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 text-gray-300 text-sm font-medium mb-2">
                <MapPin className="w-4 h-4 text-[#f5c518]" />
                Dirección del servicio
              </label>

              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Calle, número, sector o referencia"
                className={`${inputBase} ${
                  errors.address ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                }`}
              />

              {errors.address && (
                <p className="text-red-400 text-xs mt-1">{errors.address}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 text-sm font-medium mb-2">
                <Wrench className="w-4 h-4 text-[#f5c518]" />
                Servicio requerido
              </label>

              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className={`${inputBase} cursor-pointer ${
                  errors.service ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                }`}
              >
                <option value="">Seleccionar servicio...</option>

                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#0a1628]">
                    {opt}
                  </option>
                ))}
              </select>

              {errors.service && (
                <p className="text-red-400 text-xs mt-1">{errors.service}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 text-sm font-medium mb-2">
                <Calendar className="w-4 h-4 text-[#f5c518]" />
                Fecha deseada
              </label>

              <input
                type="date"
                name="date"
                value={form.date}
                min={today}
                onChange={handleChange}
                className={`${inputBase} cursor-pointer ${
                  errors.date ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                }`}
              />

              {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 text-gray-300 text-sm font-medium mb-3">
                <Clock className="w-4 h-4 text-[#f5c518]" />
                Tipo de atención
              </label>

              <div className="flex gap-4">
                {['normal', 'emergencia'].map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative">
                      <input
                        type="radio"
                        name="attentionType"
                        value={type}
                        checked={form.attentionType === type}
                        onChange={handleChange}
                        className="sr-only"
                      />

                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          form.attentionType === type
                            ? 'border-[#f5c518] bg-[#f5c518]/20'
                            : 'border-white/30'
                        }`}
                      >
                        {form.attentionType === type && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#f5c518]" />
                        )}
                      </div>
                    </div>

                    <span
                      className={`text-sm font-medium capitalize ${
                        form.attentionType === type ? 'text-[#f5c518]' : 'text-gray-400'
                      }`}
                    >
                      {type === 'emergencia' ? 'Emergencia' : 'Normal'}
                    </span>

                    {type === 'emergencia' && (
                      <AlertTriangle className="w-4 h-4 text-orange-400" />
                    )}
                  </label>
                ))}
              </div>
            </div>

            {selectedShift && (
              <div className="sm:col-span-2">
                <label className="flex items-center gap-2 text-gray-300 text-sm font-medium mb-2">
                  <Clock className="w-4 h-4 text-[#f5c518]" />
                  Turno seleccionado
                </label>

                <div className="flex items-center justify-between gap-3 bg-[#f5c518]/10 border border-[#f5c518]/30 rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{selectedShiftData?.icon}</span>

                    <div>
                      <p className="text-[#f5c518] font-bold text-sm">
                        {selectedShiftData?.label}
                      </p>

                      <p className="text-gray-400 text-xs">{selectedShiftData?.hours}</p>
                    </div>
                  </div>

                  {form.date && (
                    <button
                      type="button"
                      onClick={fetchBookings}
                      className="flex items-center gap-2 text-xs text-gray-300 hover:text-[#f5c518] transition-colors"
                    >
                      <RefreshCw
                        className={`w-4 h-4 ${loadingBookings ? 'animate-spin' : ''}`}
                      />
                      Actualizar
                    </button>
                  )}
                </div>
              </div>
            )}

            {selectedShift && form.date && (
              <div className="sm:col-span-2">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <label className="flex items-center gap-2 text-gray-300 text-sm font-medium">
                    <Clock className="w-4 h-4 text-[#f5c518]" />
                    Horarios disponibles
                  </label>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                      {availableCount} disponibles
                    </span>

                    <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-300">
                      {occupiedCount} ocupados
                    </span>

                    {form.hour && (
                      <span className="px-3 py-1 rounded-full bg-[#f5c518]/10 border border-[#f5c518]/30 text-[#f5c518]">
                        Seleccionado: {form.hour}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {selectedHours.map((hour) => {
                    const occupied = isHourOccupied(hour);
                    const selected = form.hour === hour;

                    return (
                      <button
                        key={hour}
                        type="button"
                        disabled={occupied}
                        onClick={() => handleHourSelect(hour)}
                        className={`relative overflow-hidden rounded-xl px-4 py-4 text-sm font-bold border transition-all duration-200 ${
                          occupied
                            ? 'bg-red-500/10 border-red-500/40 text-red-300 cursor-not-allowed opacity-75'
                            : selected
                              ? 'bg-[#f5c518] border-[#f5c518] text-[#07101f] shadow-lg shadow-[#f5c518]/25 scale-[1.02]'
                              : 'bg-[#0a1628] border-white/10 text-white hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:-translate-y-1'
                        }`}
                      >
                        <div className="flex items-center justify-center gap-2">
                          {occupied ? (
                            <XCircle className="w-4 h-4" />
                          ) : selected ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <Clock className="w-4 h-4" />
                          )}

                          <span>{hour}</span>
                        </div>

                        <span className="block text-[11px] mt-1 font-medium">
                          {occupied
                            ? 'Ocupado'
                            : selected
                              ? 'Seleccionado'
                              : 'Disponible'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {errors.hour && (
                  <p className="text-red-400 text-xs mt-2">{errors.hour}</p>
                )}

                <p className="text-gray-500 text-xs mt-3">
                  Los horarios ocupados se bloquean automáticamente según las reservas registradas.
                </p>
              </div>
            )}

            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 text-gray-300 text-sm font-medium mb-2">
                <MessageCircle className="w-4 h-4 text-[#f5c518]" />
                Descripción del problema
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe brevemente el problema o lo que necesitas..."
                className={`${inputBase} resize-none ${
                  errors.description
                    ? 'border-red-500'
                    : 'border-white/10 hover:border-white/20'
                }`}
              />

              {errors.description && (
                <p className="text-red-400 text-xs mt-1">{errors.description}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={sending}
            className="group mt-8 w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-[#25D366]/30 active:scale-95"
          >
            {sending ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Guardando reserva...
              </>
            ) : (
              <>
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>

                Enviar solicitud por WhatsApp

                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>

          <p className="text-center text-gray-500 text-xs mt-4">
            Al enviar, la reserva se guarda en el sistema y se abrirá WhatsApp con la solicitud lista para enviar.
          </p>
        </form>
      </div>
    </section>
  );
}