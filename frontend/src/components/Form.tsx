import { Link } from "react-router-dom";

export default function Form() {
    return (
        <div className="bg-gray-900 text-white pr-30 pl-30 pt-12 text-xs h-screen border-l border-white">

            <div className="font-bold text-orange-300 mb-2">
                SELAMAT DATANG KEMBALI
            </div>

            <div className="font-bold text-3xl mb-2">
                Masuk ke Akun Anda
            </div>

            <div className="mr-40 text-gray-400 mb-6">
                Masuk untuk melanjutkan petualanganmu bersama Unreal Destination
            </div>

            {/* Email */}
            <div className="grid mb-5">
                <label className="mb-2 font-medium">
                    Email
                </label>

                <input
                    type="email"
                    placeholder="example@gmail.com"
                    className="border-2 border-gray-700 rounded-lg p-3 bg-gray-800 focus:outline-none focus:border-orange-500"
                />
            </div>

            {/* Password */}
            <div className="grid mb-5">
                <label className="mb-2 font-medium">
                    Password
                </label>

                <input
                    type="password"
                    placeholder="Masukkan password Anda"
                    className="border-2 border-gray-700 rounded-lg p-3 bg-gray-800 focus:outline-none focus:border-orange-500"
                />
            </div>

            {/* Remember */}
            <div className="flex justify-between items-center mb-6">

                <div className="flex items-center">
                    <input
                        type="checkbox"
                        className="mr-2 w-4 h-4 accent-orange-500"
                    />

                    <span>Ingat Saya</span>
                </div>

                <Link
                    to="/forget-password"
                    className="text-orange-400 hover:text-orange-500"
                >
                    Lupa Password?
                </Link>

            </div>

            {/* Tombol Login */}
            <Link
                to="/tour-list"
                className="block bg-orange-500 hover:bg-orange-600 duration-300 rounded-lg text-center py-3 font-bold text-sm mb-5"
            >
                Masuk
            </Link>

            {/* Divider */}
            <div className="flex items-center mb-5">

                <div className="flex-1 border-b border-gray-700"></div>

                <span className="px-3 text-gray-400">
                    atau masuk dengan
                </span>

                <div className="flex-1 border-b border-gray-700"></div>

            </div>

            {/* Google */}
            <a
                href="https://accounts.google.com/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <button
                    type="button"
                    className="border border-gray-600 hover:bg-gray-800 duration-300 rounded-lg w-full py-3"
                >
                    <div className="flex justify-center items-center gap-3">

                        <img
                            src="/search.png"
                            alt="Google"
                            className="w-5 h-5"
                        />

                        <span>
                            Lanjutkan dengan Google
                        </span>

                    </div>
                </button>
            </a>

            {/* Register */}
            <div className="text-center mt-6">

                <span className="text-gray-400">
                    Belum punya akun?
                </span>

                <Link
                    to="/register"
                    className="ml-2 text-orange-400 hover:text-orange-500"
                >
                    Daftar Sekarang
                </Link>

            </div>

        </div>
    );
}