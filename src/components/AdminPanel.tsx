import { useEffect, useState } from "react";

const API_URL = "http://jmsolucion.com/api";

interface Booking {
  id: number;
  client_name: string;
  phone: string;
  service: string;
  booking_date: string;
  hour: string;
  status: string;
}

export default function AdminPanel() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [logged, setLogged] = useState(false);

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const handleLogin = async () => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();

      if (data.ok) {
        localStorage.setItem("admin_token", data.token);
        setLogged(true);
        fetchBookings();
      } else {
        alert("Credenciales incorrectas");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_URL}/bookings`);
      const data = await res.json();

      if (data.ok) {
        setBookings(data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateStatus = async (
    id: number,
    status: "confirmed" | "cancelled"
  ) => {
    await fetch(`${API_URL}/bookings/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    fetchBookings();
  };

  useEffect(() => {
    const token = localStorage.getItem("admin_token");

    if (token) {
      setLogged(true);
      fetchBookings();
    }
  }, []);

  if (!logged) {
    return (
      <section className="min-h-screen bg-[#07111f] flex items-center justify-center px-6">
        <div className="bg-[#0d2137] p-10 rounded-2xl border border-white/10 w-full max-w-md">
          <h1 className="text-3xl font-black text-[#f5c518] mb-8 text-center">
            Login Administrador
          </h1>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Usuario"
              value={loginData.username}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  username: e.target.value,
                })
              }
              className="w-full p-4 rounded-xl bg-[#07111f] border border-white/10 text-white"
            />

            <input
              type="password"
              placeholder="Contraseña"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  password: e.target.value,
                })
              }
              className="w-full p-4 rounded-xl bg-[#07111f] border border-white/10 text-white"
            />

            <button
              onClick={handleLogin}
              className="w-full bg-[#f5c518] text-black font-bold py-4 rounded-xl"
            >
              Ingresar al Panel
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#07111f] text-white p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black mb-8 text-[#f5c518]">
          Panel de administración - Reservas
        </h1>

        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full">
            <thead className="bg-[#0d2137]">
              <tr>
                <th className="p-4 text-left">Cliente</th>
                <th className="p-4 text-left">Celular</th>
                <th className="p-4 text-left">Servicio</th>
                <th className="p-4 text-left">Fecha</th>
                <th className="p-4 text-left">Hora</th>
                <th className="p-4 text-left">Estado</th>
                <th className="p-4 text-left">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-t border-white/10">
                  <td className="p-4">{booking.client_name}</td>
                  <td className="p-4">{booking.phone}</td>
                  <td className="p-4">{booking.service}</td>
                  <td className="p-4">{booking.booking_date}</td>
                  <td className="p-4">{booking.hour}</td>
                  <td className="p-4 capitalize">{booking.status}</td>

                  <td className="p-4 flex gap-2">
                    <button
                      onClick={() =>
                        updateStatus(booking.id, "confirmed")
                      }
                      className="bg-green-600 px-4 py-2 rounded-lg font-bold"
                    >
                      Confirmar
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(booking.id, "cancelled")
                      }
                      className="bg-red-600 px-4 py-2 rounded-lg font-bold"
                    >
                      Cancelar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}