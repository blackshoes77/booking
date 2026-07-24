import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";


// Ganti path-path di bawah ini kalau route di router lu beda
const MENU_ITEMS = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: "home",
  },
  {
    label: "Kelola Destinasi",
    to: "/tour-list",
    icon: "map-pin",
  },
  {
    label: "Tambah Destinasi",
    to: "/tour-form",
    icon: "package",
  },
  {
    label: "Kelola Booking",
    to: "/booking-admin",
    icon: "calendar",
  },
  {
    label: "Kelola Pengguna",
    to: "/pengguna",
    icon: "users",
  },
] as const;

function MenuIcon({ name }: { name: string }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="M3 9.5 12 3l9 6.5" />
          <path d="M5 9.5V21h14V9.5" />
          <path d="M9 21v-6h6v6" />
        </svg>
      );
    case "map-pin":
      return (
        <svg {...common}>
          <path d="M20 10.5c0 6-8 11-8 11s-8-5-8-11a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10.5" r="2.5" />
        </svg>
      );
    case "package":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="4" rx="1" />
          <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8" />
          <path d="M10 12h4" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18" />
          <path d="M8 3v4" />
          <path d="M16 3v4" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M2.5 20c.7-3.5 3.3-5.5 6.5-5.5s5.8 2 6.5 5.5" />
          <circle cx="17.5" cy="8.5" r="2.6" />
          <path d="M15.5 14.8c2.4.3 4.3 2.1 4.9 5.2" />
        </svg>
      );
    case "logout":
      return (
        <svg {...common}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <path d="M16 17l5-5-5-5" />
          <path d="M21 12H9" />
        </svg>
      );
    default:
      return null;
  }
}

function Sidebar() {
  return (
    <aside className='w-[260px] shrink-0 h-screen sticky top-0 bg-[#0B1220] border-r border-slate-800 flex flex-col'>
      {/* Logo */}
      <div className='flex items-center gap-3 px-6 py-6'>
        <div className='w-9 h-9 rounded-full border-2 border-slate-500 flex items-center justify-center text-slate-300 text-xs font-bold'>
          UD
        </div>
        <div>
          <p className='text-white text-sm font-semibold leading-tight'>UNREAL</p>
          <p className='text-white text-sm font-semibold leading-tight'>DESTINATION</p>
        </div>
      </div>

      {/* Profile card */}
      <div className='mx-4 mb-6 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2.5'>
        <div className='w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-white text-xs font-semibold shrink-0'>
          A
        </div>
        <div className='flex-1 min-w-0'>
          <p className='text-white text-sm font-medium truncate'>Admin</p>
          <p className='text-orange-400 text-xs'>Administrator</p>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className='text-slate-400 shrink-0'>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>

      {/* Menu */}
      <div className='px-6 mb-2'>
        <p className='text-[11px] tracking-wider text-slate-500 font-semibold'>MENU UTAMA</p>
      </div>
      <nav className='flex-1 px-3 flex flex-col gap-1'>
        {MENU_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors border-l-2',
                isActive
                  ? 'bg-orange-500/10 text-orange-400 border-orange-500'
                  : 'text-slate-300 border-transparent hover:bg-slate-800/60 hover:text-white',
              ].join(' ')
            }
          >
            <MenuIcon name={item.icon} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className='px-3 pb-6 pt-3 border-t border-slate-800 mx-3'>
        <button
          type="button"
          className='w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800/60 hover:text-white transition-colors'
        >
          <MenuIcon name="logout" />
          <Link to="/login">Logout</Link>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;