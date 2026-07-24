import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

function TourForm() {
  const [data, setData] = useState({ 
    name: '', location: '', category: '', price: 0, days: 0, nights: 0, status: 'Aktif' 
  });
  const [file, setFile] = useState<File | null>(null);

  const navigate = useNavigate();
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (
    !data.name ||
    !data.location ||
    !data.category ||
    data.price <= 0 ||
    data.days <= 0 ||
    data.nights <= 0
  ) {
    alert("Lengkapi semua data!");
    return;
  }

  if (!file) {
    alert("Pilih gambar dulu!");
    return;
  }

  const formData = new FormData();

  formData.append("file", file);
  formData.append("name", data.name);
  formData.append("location", data.location);
  formData.append("category", data.category);
  formData.append("price", data.price.toString());
  formData.append("numberOfDays", data.days.toString());
  formData.append("numberOfNights", data.nights.toString());
  formData.append("status", data.status);

  try {
    await axios.post(
      "http://localhost:8080/api/packages",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert("Data berhasil ditambahkan!");
    navigate("/tour-list");
  } catch (error) {
    console.error(error);
    alert("Gagal menyimpan data!");
  }
};
  const inputClass = 'w-full bg-[#0F1729] border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors';
  const labelClass = 'text-sm text-slate-200 mb-1.5 block';

  return (
    <div className='flex h-screen bg-[#0B1220] overflow-hidden'>
      {/* Kiri: sidebar, full height */}
      <Sidebar />

      {/* Kanan: navbar di atas, konten di bawahnya */}
      <div className='flex-1 flex flex-col min-w-0'>
        <Navbar type='dashboard'/>

        <main className='flex-1 overflow-y-auto px-8 py-8'>
          <p className='text-2xl text-white font-semibold mb-6'>Kelola Destinasi</p>

          <form onSubmit={handleSubmit} className='rounded-2xl border border-slate-800 bg-slate-900/60 p-8'>
            <h2 className='text-white font-semibold mb-6'>Informasi Paket</h2>

            <div className='grid grid-cols-2 gap-x-10 gap-y-5'>
              {/* Kolom kiri: field-field teks */}
              <div className='flex flex-col gap-5'>
                <div>
                  <label className={labelClass}>Nama Destinasi</label>
                  <input
                    type="text"
                    placeholder="Contoh: Raja Ampat"
                    onChange={(e) => setData({...data, name: e.target.value})}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Lokasi</label>
                  <input
                    type="text"
                    placeholder="Contoh: Raja Ampat, Papua Barat"
                    onChange={(e) => setData({...data, location: e.target.value})}
                    className={inputClass}
                  />
                </div>

                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className={labelClass}>Kategori</label>
                    <select
                      value={data.category}
                      onChange={(e) => setData({...data, category: e.target.value})}
                      className={inputClass}
                    >
                      <option value="">Pilih kategori</option>
                      <option value="Bahari">Bahari</option>
                      <option value="Gunung">Gunung</option>
                      <option value="Budaya">Budaya</option>
                      <option value="Alam">Alam</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Harga Mulai</label>
                    <div className='flex items-center bg-[#0F1729] border border-slate-700 rounded-lg overflow-hidden focus-within:border-orange-500 transition-colors'>
                      <span className='px-3 text-sm text-slate-400 border-r border-slate-700'>Rp</span>
                      <input
                        type="text"
                        placeholder='Contoh: 2500000'
                        onChange={(e) => setData({...data, price: Number(e.target.value)})}
                        className='flex-1 bg-transparent px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none'
                      />
                    </div>
                  </div>
                </div>

                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className={labelClass}>Durasi Hari</label>
                    <input
                      type="number"
                      placeholder='Contoh: 3'
                      onChange={(e) => setData({...data, days: Number(e.target.value)})}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Durasi Malam</label>
                    <input
                      type="number"
                      placeholder='Contoh: 2'
                      onChange={(e) => setData({...data, nights: Number(e.target.value)})}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Status</label>
                  <div className='flex flex-col gap-2.5 mt-1'>
                    <label className='flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer'>
                      <input
                        type="radio"
                        name="status"
                        value="Aktif"
                        checked={data.status === 'Aktif'}
                        onChange={(e) => setData({...data, status: e.target.value})}
                        className='w-4 h-4 accent-orange-500'
                      />
                      Aktif
                    </label>
                    <label className='flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer'>
                      <input
                        type="radio"
                        name="status"
                        value="Nonaktif"
                        checked={data.status === 'Nonaktif'}
                        onChange={(e) => setData({...data, status: e.target.value})}
                        className='w-4 h-4 accent-orange-500'
                      />
                      Nonaktif
                    </label>
                  </div>
                </div>
              </div>

              {/* Kolom kanan: upload gambar */}
              <div>
                <label className={labelClass}>Gambar Destinasi</label>
                <label
                  htmlFor="tour-image"
                  className='flex flex-col items-center justify-center gap-3 h-[19rem] border border-dashed border-slate-700 rounded-xl bg-[#0F1729] cursor-pointer hover:border-orange-500/60 transition-colors text-center px-6'
                >
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className='text-slate-400'>
                    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                    <path d="M12 12v9" />
                    <path d="m16 16-4-4-4 4" />
                  </svg>
                  <div>
                    <p className='text-white text-sm font-medium'>
                      {file ? file.name : 'Upload gambar destinasi'}
                    </p>
                    {!file && (
                      <p className='text-slate-400 text-xs mt-1'>
                        Drag & drop gambar disini atau <span className='text-orange-400 underline'>Browse File</span>
                      </p>
                    )}
                  </div>
                  <p className='text-slate-500 text-xs'>Format: JPG, PNG, WEBP (Maks. 2MB)</p>
                  <input
                    id="tour-image"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        setFile(e.target.files[0]);
                      }
                    }}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className='flex justify-end gap-3 mt-8'>
              <Link
                to="/tour-list"
                className='px-5 py-2.5 rounded-lg border border-slate-700 text-slate-200 text-sm font-medium hover:bg-slate-800 transition-colors'
              >
                Batal
              </Link>
              <button
                type="submit"
                className='px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium transition-colors'
              >
                Simpan Destinasi
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default TourForm;