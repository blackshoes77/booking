import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="">
        <Navbar type="home"/>
        <div>
            <img 
                src="https://images.unsplash.com/photo-1537819191377-d3305ffddce4?q=80&w=1121&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=""
                className="w-full z-[-1] absolute opacity-90 h-200"
            />
            <div className="grid gap-10 ml-35">
                <span className="text-5xl font-bold text-[#F9FAFB] mt-25">JELAJAHI <div className="text-[#D97706]">INDONESIA</div></span>
                <span className="text-white text-3xl font-bold">Temukan Pengalaman Wisata <div>Yang Tak Terlupakan</div></span>
                <button className="mb-40 border border-white border-2 text-white p-3 w-20 text-3xl font-bold w-50">
                    Explore -x
                </button>
            </div>
            <div className="h-320 bg-[#0B1320] font-bold">
                <div className="grid grid-cols-2 text-white">
                    <div className="ml-35 mt-10">
                        <div className="text-5xl">
                            <span>DESTINASI</span>
                            <span className="text-[#D99706]">UNGGULAN</span>
                        </div>
                        <div className="text-2xl mt-5">Temukan Pengalaman Wisata <div>Yang Tak Terlupakan</div></div>
                    </div>
                    <span className="flex justify-end mt-10 mr-35 text-lg">Jelajahi Semua -x</span>
                </div>
                <div className="flex gap-15 mt-20 items-center justify-center">
                    <img 
                        src="https://images.unsplash.com/photo-1720068910279-6899141564bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" 
                        className="h-100 border-white border-2"
                    />
                    <img 
                        src="https://images.unsplash.com/photo-1720068910279-6899141564bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" 
                        className="h-120 border-white border-2 mt-[-10]"
                    />
                    <img 
                        src="https://images.unsplash.com/photo-1720068910279-6899141564bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" 
                        className="h-100 border-white border-2"
                    />
                </div>
                <div className="grid grid-cols-2 mt-30">
                    <div>
                        <img 
                            src="https://images.unsplash.com/photo-1682687982167-d7fb3ed8541d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" 
                            className="w-100 border-white border-2 ml-35"    
                        />
                    </div>
                    <div className="text-white">
                        <p className="text-5xl">PENGALAMAN <p className="text-[#D97706]">TAK TERLUPAKAN</p></p>
                        <p className="mt-10 text-2xl">Nikmati perjalanan 
                            <p>terbaik ke destinasi</p>
                             pilihan Indonesia
                        </p>
                    </div>
                </div>
            </div>
            <div className="h-110 bg-[#08111F] text-white font-bold">
                <div>
                <div className="text-center">
                    <p className="text-4xl pt-10">UNREAL DESTINATION</p>
                    <p className="text-lg">Jelajahi Indonesia Bersama Kami</p>
                </div>
                <div className="grid grid-cols-2 ml-85 mt-15 text-lg">
                    <ul>
                        <li>Menu</li>
                        <li>Home</li>
                        <li>Destinasi</li>
                        <li>Paket Wisata</li>
                        <li>Tentang</li>
                    </ul>
                    <ul>
                        <li>Kontak</li>
                        <li>Instagram</li>
                        <li>WhatsApp</li>
                        <li>Email</li>
                    </ul>
                </div>
                </div>
                <div>
                    <p className="text-lg text-center mt-10">&copy; 2026 Unreal Destination</p>
                </div>
            </div>
        </div>
    </div>
  );
}