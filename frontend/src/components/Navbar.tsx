import { useState } from "react";
import { Link } from "react-router-dom";

interface NavbarProps {
  type?: "home" | "dashboard";
}

function Navbar({ type = "dashboard" }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  // =========================
  // NAVBAR USER
  // =========================
  if (type === "home") {
    return (
      <div className="bg-[#111827] text-[#F9FAFB] w-full flex justify-between items-center px-12 py-4 border-b border-white">

        {/* Logo */}
        <div>
          <h1 className="font-bold text-xl leading-5">
            UNREAL
            <br />
            DESTINATION
          </h1>
        </div>

        {/* Menu */}
        <div className="flex items-center gap-10 font-semibold">

          <Link
            to="/"
            className="hover:text-orange-400 duration-300"
          >
            HOME
          </Link>

          <Link
            to="/destinasi"
            className="hover:text-orange-400 duration-300"
          >
            DESTINASI
          </Link>

          <Link
            to="/"
            className="hover:text-orange-400 duration-300"
          >
            TENTANG
          </Link>

          <Link to="/login">
            <button className="border-2 border-white px-6 py-2 rounded-lg hover:bg-orange-500 hover:border-orange-500 duration-300">
              LOGIN
            </button>
          </Link>

        </div>

      </div>
    );
  }

  // =========================
  // NAVBAR ADMIN
  // =========================

  return (
    <header className="h-[72px] flex items-center justify-between px-6 border-b border-slate-800 bg-[#0B1220]">

      <button
        className="text-slate-300 hover:text-white"
      >
        ☰
      </button>

      <div className="flex items-center gap-5">

        {/* Notifikasi */}

        <button className="relative text-slate-300 hover:text-white">

          🔔

          <span className="absolute -top-2 -right-2 bg-orange-500 w-5 h-5 rounded-full text-[10px] flex justify-center items-center text-white">
            5
          </span>

        </button>

        {/* Profile */}

        <div className="relative">

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-3"
          >

            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white">
              A
            </div>

            <div>

              <p className="text-white text-sm font-semibold">
                Admin
              </p>

              <p className="text-slate-400 text-xs">
                Administrator
              </p>

            </div>

          </button>

          {menuOpen && (

            <div className="absolute right-0 mt-3 bg-slate-900 border border-slate-700 rounded-lg w-48 overflow-hidden">

              <Link
                to="/tour-list"
                className="block px-4 py-3 hover:bg-slate-800 text-white"
              >
                Kelola Destinasi
              </Link>

              <Link
                to="/tour-form"
                className="block px-4 py-3 hover:bg-slate-800 text-white"
              >
                Tambah Destinasi
              </Link>

              <Link
                to="/login"
                className="block px-4 py-3 hover:bg-slate-800 text-red-400"
              >
                Logout
              </Link>

            </div>

          )}

        </div>

      </div>

    </header>
  );
}

export default Navbar;