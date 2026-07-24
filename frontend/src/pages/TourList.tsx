import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

function TourList() {
  const [packages, setPackages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8080/api/packages').then(res => setPackages(res.data));
  }, []);

  const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(angka);
  };

  const handleDelete = async (id: number) => {
  console.log("ID yang mau dihapus:", id); // Pastikan ini muncul angka 1, bukan undefined
  try {
    await axios.delete(`http://localhost:8080/api/packages/${id}`);
    window.location.reload();
  } catch (err) {
    console.error(err);
  }
};

  // Helper tampilan doang, tidak menyentuh logic di atas
  const categoryStyle = (category: string) => {
    const key = (category || '').toLowerCase();
    const map: Record<string, string> = {
      bahari: 'bg-sky-500/15 text-sky-400',
      gunung: 'bg-emerald-500/15 text-emerald-400',
      budaya: 'bg-violet-500/15 text-violet-400',
      alam: 'bg-amber-500/15 text-amber-400',
    };
    return map[key] || 'bg-slate-500/15 text-slate-300';
  };

  const isActive = (status: string) => {
    const key = (status || '').toLowerCase();
    return key === 'aktif' || key === 'active';
  };

  return (
    <div className='flex h-screen bg-[#0B1220] overflow-hidden'>
      {/* Kiri: sidebar, full height */}
      <Sidebar />

      {/* Kanan: navbar di atas, konten di bawahnya */}
      <div className='flex-1 flex flex-col min-w-0'>
        <Navbar type='dashboard'/>

        <main className='flex-1 overflow-y-auto px-8 py-8'>
          <p className='text-2xl text-white font-semibold mb-6'>Kelola Paket Wisata</p>
          <div className='flex justify-end mb-4'>
            <Link
              to="/tour-form"
              className='inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 transition-colors text-white text-sm font-medium px-4 py-2.5 rounded-lg'
            >
              <span className='text-lg leading-none'>+</span>
              Paket Baru
            </Link>
          </div>

          <div className='rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden'>
            <div className='grid grid-cols-7 gap-4 px-5 py-3 border-b border-slate-800 text-[11px] font-semibold tracking-wider text-slate-400 uppercase'>
              <p>No</p>
              <p>Paket Wisata</p>
              <p>Kategori</p>
              <p>Harga</p>
              <p>Durasi</p>
              <p className='text-center'>Status</p>
              <p className='text-center'>Aksi</p>
            </div>

            {packages.map((pkg: any, index: number) => (
              <div
                key={pkg.id}
                className='grid grid-cols-7 gap-4 items-center px-5 py-4 border-b border-slate-800 last:border-b-0 hover:bg-slate-800/40 transition-colors'
              >
                <p className='text-slate-300 text-sm'>{index + 1}</p>

                <div className='flex items-center gap-3'>
                  <img
                    src={`http://localhost:8080${pkg.imageUrl}`}
                    alt="tour"
                    className='w-14 h-14 rounded-lg object-cover shrink-0'
                  />
                  <div>
                    <h3 className='text-white text-sm font-medium'>{pkg.name}</h3>
                    <p className='text-slate-400 text-xs mt-0.5'>{pkg.location}</p>
                  </div>
                </div>

                <div>
                  <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-medium ${categoryStyle(pkg.category)}`}>
                    {pkg.category}
                  </span>
                </div>

                <p className='text-orange-400 text-sm font-medium'>{formatRupiah(pkg.price)}</p>

                <p className='text-slate-300 text-sm'>{pkg.numberOfDays} Hari {pkg.numberOfNights} Malam</p>

                <div className='flex justify-center'>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${isActive(pkg.status) ? 'text-emerald-400' : 'text-red-400'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive(pkg.status) ? 'bg-emerald-400' : 'bg-red-400'}`} />
                    {pkg.status}
                  </span>
                </div>

                <div className='flex flex-row gap-2 justify-center'>
                  <button
                    onClick={() => navigate(`/edit-tour-form/${pkg.id}`)}
                    className='w-8 h-8 flex items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors'
                    aria-label="Edit"
                    title="Edit"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(pkg.id)}
                    className='w-8 h-8 flex items-center justify-center rounded-lg border border-red-900/50 text-red-400 hover:bg-red-500/10 transition-colors'
                    aria-label="Hapus"
                    title="Hapus"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18" />
                      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default TourList;