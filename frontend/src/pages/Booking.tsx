import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

interface TourDestination {
  id: number;
  name: string;
  location: string;
  category: string;
  description: string;
  price: number;
  imageUrl: string;
  numberOfDays: number;
  numberOfNights: number;
}

export default function Booking() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [destination, setDestination] =
    useState<TourDestination | null>(null);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [totalPerson, setTotalPerson] = useState(1);

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    axios
      .get(`http://localhost:8080/api/packages/${id}`)
      .then((res) => {

        setDestination(res.data);

      })
      .catch((err) => console.log(err));

  }, [id]);

  const totalPrice =
    destination
      ? destination.price * totalPerson
      : 0;

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (
      customerName === "" ||
      customerEmail === "" ||
      customerPhone === "" ||
      bookingDate === ""
    ) {

      alert("Lengkapi semua data!");

      return;
    }

    setLoading(true);

    try {

      const res = await axios.post(
    "http://localhost:8080/api/bookings",
    {
        customerName,
        customerEmail,
        customerPhone,
        tourDestination: {
        id: destination?.id,
        },
        booking_date: bookingDate,
        total_person: totalPerson,
        total_price: totalPrice,
        status: "PENDING",
    }
    );

    navigate(`/invoice/${res.data.id}`);

    } catch (err) {

      console.log(err);

      alert("Booking gagal!");

    }

    setLoading(false);

  };

  if (!destination) {

    return (

      <div className="min-h-screen flex justify-center items-center bg-[#0B1320] text-white text-2xl">

        Loading...

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-[#0B1320]">

      <Navbar type="home" />

      <div className="pt-28 px-20 pb-20">

        <h1 className="text-4xl font-bold text-white mb-10">

          Booking Tour

        </h1>

        <div className="grid lg:grid-cols-2 gap-12">
                  {/* Detail Paket */}
          <div className="bg-[#111827] rounded-2xl overflow-hidden shadow-lg">

            <img
              src={`http://localhost:8080${destination.imageUrl}`}
              alt={destination.name}
              className="w-full h-72 object-cover"
            />

            <div className="p-8">

              <h2 className="text-3xl font-bold text-white">

                {destination.name}

              </h2>

              <p className="text-slate-400 mt-3">

                📍 {destination.location}

              </p>

              <span className="inline-block bg-orange-500 px-4 py-1 rounded-full mt-4 text-sm">

                {destination.category}

              </span>

              <p className="text-slate-300 mt-6 leading-8">

                {destination.description}

              </p>

              <div className="grid grid-cols-2 gap-5 mt-8">

                <div className="bg-[#1E293B] rounded-xl p-5">

                  <p className="text-slate-400">

                    Durasi

                  </p>

                  <h3 className="text-xl font-bold text-white mt-2">

                    {destination.numberOfDays} Hari

                  </h3>

                </div>

                <div className="bg-[#1E293B] rounded-xl p-5">

                  <p className="text-slate-400">

                    Harga / Orang

                  </p>

                  <h3 className="text-xl font-bold text-orange-400 mt-2">

                    Rp {destination.price.toLocaleString("id-ID")}

                  </h3>

                </div>

              </div>

            </div>

          </div>

          {/* Form Booking */}
          <div className="bg-[#111827] rounded-2xl shadow-lg p-8">

            <h2 className="text-3xl font-bold text-white mb-8">

              Form Booking

            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>

                <label className="text-slate-300 block mb-2">

                  Nama Lengkap

                </label>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e)=>setCustomerName(e.target.value)}
                  className="w-full rounded-lg bg-[#1E293B] border border-slate-700 px-4 py-3 text-white outline-none focus:border-orange-500"
                  placeholder="Masukkan nama lengkap"
                />

              </div>

              <div>

                <label className="text-slate-300 block mb-2">

                  Email

                </label>

                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e)=>setCustomerEmail(e.target.value)}
                  className="w-full rounded-lg bg-[#1E293B] border border-slate-700 px-4 py-3 text-white outline-none focus:border-orange-500"
                  placeholder="Masukkan email"
                />

              </div>

              <div>

                <label className="text-slate-300 block mb-2">

                  Nomor HP

                </label>

                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e)=>setCustomerPhone(e.target.value)}
                  className="w-full rounded-lg bg-[#1E293B] border border-slate-700 px-4 py-3 text-white outline-none focus:border-orange-500"
                  placeholder="08xxxxxxxxxx"
                />

              </div>

              <div>

                <label className="text-slate-300 block mb-2">

                  Tanggal Keberangkatan

                </label>

                <input
                  type="date"
                  value={bookingDate}
                  onChange={(e)=>setBookingDate(e.target.value)}
                  className="w-full rounded-lg bg-[#1E293B] border border-slate-700 px-4 py-3 text-white outline-none focus:border-orange-500"
                />

              </div>
                            <div>

                <label className="text-slate-300 block mb-2">

                  Jumlah Orang

                </label>

                <input
                  type="number"
                  min={1}
                  value={totalPerson}
                  onChange={(e) =>
                    setTotalPerson(Number(e.target.value))
                  }
                  className="w-full rounded-lg bg-[#1E293B] border border-slate-700 px-4 py-3 text-white outline-none focus:border-orange-500"
                />

              </div>

              <div className="bg-[#1E293B] rounded-xl p-6">

                <div className="flex justify-between items-center mb-3">

                  <span className="text-slate-400">

                    Harga / Orang

                  </span>

                  <span className="text-white font-semibold">

                    Rp {destination.price.toLocaleString("id-ID")}

                  </span>

                </div>

                <div className="flex justify-between items-center mb-3">

                  <span className="text-slate-400">

                    Jumlah Orang

                  </span>

                  <span className="text-white font-semibold">

                    {totalPerson}

                  </span>

                </div>

                <hr className="border-slate-700 my-4"/>

                <div className="flex justify-between items-center">

                  <span className="text-xl font-bold text-white">

                    Total Harga

                  </span>

                  <span className="text-2xl font-bold text-orange-500">

                    Rp {totalPrice.toLocaleString("id-ID")}

                  </span>

                </div>

              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 transition py-4 rounded-xl text-lg font-bold text-white disabled:bg-gray-500"
              >

                {loading ? "Memproses..." : "Konfirmasi Booking"}

              </button>

            </form>

          </div>

        </div>

      </div>

      <Footer />
          </div>

  );

}

