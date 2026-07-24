import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface TourDestination {
  id: number;
  name: string;
  location: string;
  category: string;
  price: number;
  imageUrl: string;
  numberOfDays: number;
  numberOfNights: number;
}

export default function Destinasi() {
  const [destinations, setDestinations] = useState<TourDestination[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/packages")
      .then((res) => setDestinations(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1320]">
      <Navbar type="home" />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-center text-white text-5xl font-bold">
            DESTINASI <span className="text-orange-500">WISATA</span>
          </h1>

          <p className="text-center text-slate-400 mt-4 mb-14">
            Temukan destinasi terbaik pilihan Unreal Destination
          </p>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

            {destinations.map((item) => (
              <div
                key={item.id}
                className="bg-[#101827] rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-orange-500/20 duration-300"
              >
                <img
                  src={`http://localhost:8080${item.imageUrl}`}
                  alt={item.name}
                  className="w-full h-60 object-cover"
                />

                <div className="p-6">

                  <h2 className="text-2xl font-bold text-white mb-2">
                    {item.name}
                  </h2>

                  <p className="text-slate-400 mb-2">
                    📍 {item.location}
                  </p>

                  <p className="text-slate-400 mb-4">
                    {item.category}
                  </p>

                  <h3 className="text-orange-400 text-2xl font-bold mb-3">
                    Rp {item.price.toLocaleString("id-ID")}
                  </h3>

                  <p className="text-slate-400 mb-6">
                    {item.numberOfDays} Hari {item.numberOfNights} Malam
                  </p>

                  <div className="flex gap-3">

                    <Link
                      to={`/detail/${item.id}`}
                      className="flex-1 bg-orange-500 hover:bg-orange-600 duration-300 py-3 rounded-lg text-center font-semibold text-white"
                    >
                      Detail
                    </Link>

                    <Link
                      to={`/booking/${item.id}`}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 duration-300 py-3 rounded-lg text-center font-semibold text-white"
                    >
                      Book Now
                    </Link>

                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
    </div>
  );
}