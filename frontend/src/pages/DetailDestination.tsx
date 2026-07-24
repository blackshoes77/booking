import Navbar from "../components/Navbar";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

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

export default function DetailDestination() {

  const { id } = useParams();

  const [destination, setDestination] =
    useState<TourDestination | null>(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/packages/${id}`)
      .then((res) => setDestination(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!destination) {
    return (
      <div className="text-center text-2xl mt-20">
        Loading...
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-[#0B1320]">

      <Navbar type="home"/>

      <div className="pt-30 px-20"></div>
      <div className="grid grid-cols-2 gap-12">

<div>

<img
src={`http://localhost:8080${destination.imageUrl}`}
className="rounded-xl w-full h-[500px] object-cover"
/>

</div>

<div className="text-white">

<h1 className="text-5xl font-bold">

{destination.name}

</h1>

<p className="mt-5 text-xl text-slate-400">

📍 {destination.location}

</p>

<p className="mt-2">

Kategori :
<span className="text-orange-400">

 {destination.category}

</span>

</p>

<p className="mt-5 text-2xl font-bold text-orange-500">

Rp {destination.price.toLocaleString("id-ID")}

</p>

<p className="mt-3">

{destination.numberOfDays} Hari
{" "}
{destination.numberOfNights} Malam

</p>

<p className="mt-8 leading-8 text-slate-300">

{destination.description}

</p>
<div className="flex gap-5 mt-10">

<Link

to="/destinasi"

className="bg-slate-700 hover:bg-slate-600 px-8 py-3 rounded-lg"

>

Kembali

</Link>

<Link

to={`/booking/${destination.id}`}

className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg"

>

BOOK NOW

</Link>

</div>

</div>

</div>

</div>



);
}