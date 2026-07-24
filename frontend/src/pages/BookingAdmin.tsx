import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

interface Booking {
  id: number;
  booking_date: string;
  total_person: number;
  total_price: number;
  status: string;
  user?: {
    id: number;
    name: string;
  };
  tourDestination?: {
    id: number;
    name: string;
  };
}

export default function Booking() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const getData = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/bookings");
      setBookings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const hapusBooking = async (id: number) => {
    if (!window.confirm("Yakin ingin menghapus booking ini?")) return;

    try {
      await axios.delete(`http://localhost:8080/api/bookings/${id}`);
      getData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0B1220]">
      <Sidebar />

      <div className="flex-1">
        <Navbar type="dashboard" />

        <div className="p-8">

          <div className="flex justify-between items-center mb-8">

            <div>
              <h1 className="text-3xl font-bold text-white">
                Kelola Booking
              </h1>

              <p className="text-slate-400 mt-1">
                Daftar seluruh booking pelanggan
              </p>
            </div>

          </div>

          <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-700">

            <table className="w-full">

              <thead className="bg-orange-500 text-white">

                <tr>
                  <th className="py-4">No</th>
                  <th>User</th>
                  <th>Destinasi</th>
                  <th>Tanggal</th>
                  <th>Orang</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>

              </thead>

              <tbody>

                {bookings.length === 0 ? (

                  <tr>

                    <td
                      colSpan={8}
                      className="text-center py-16 text-slate-400"
                    >
                      Belum ada data booking
                    </td>

                  </tr>

                ) : (

                  bookings.map((item, index) => (

                    <tr
                      key={item.id}
                      className="border-b border-slate-700 hover:bg-slate-800"
                    >

                      <td className="text-center py-4 text-white">
                        {index + 1}
                      </td>

                      <td className="text-center text-white">
                        {item.user?.name ?? "-"}
                      </td>

                      <td className="text-center text-white">
                        {item.tourDestination?.name ?? "-"}
                      </td>

                      <td className="text-center text-white">
                        {item.booking_date}
                      </td>

                      <td className="text-center text-white">
                        {item.total_person}
                      </td>

                      <td className="text-center text-white">
                        Rp{" "}
                        {item.total_price.toLocaleString("id-ID")}
                      </td>

                      <td className="text-center">

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold
                          ${
                            item.status === "PAID"
                              ? "bg-green-500 text-white"
                              : item.status === "PENDING"
                              ? "bg-yellow-500 text-black"
                              : "bg-red-500 text-white"
                          }`}
                        >
                          {item.status}
                        </span>

                      </td>

                      <td className="text-center">

                        <button
                          onClick={() => hapusBooking(item.id)}
                          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white"
                        >
                          Hapus
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </div>
  );
}