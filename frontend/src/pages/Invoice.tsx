import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface Booking {

    id:number;

    customerName:string;

    customerEmail:string;

    customerPhone:string;

    booking_date:string;

    total_person:number;

    total_price:number;

    status:string;

    tourDestination:{

        id:number;

        name:string;

        category:string;

        location:string;

        price:number;

    }

}

export default function Invoice(){

    const {id}=useParams();

    const invoiceRef=useRef<HTMLDivElement>(null);

    const [booking,setBooking]=useState<Booking|null>(null);

    useEffect(()=>{

        axios

        .get(`http://localhost:8080/api/bookings/${id}`)

        .then(res=>setBooking(res.data))

        .catch(err=>console.log(err));

    },[]);
        
        const downloadPDF = async () => {
        if (!invoiceRef.current) return;

        const canvas = await html2canvas(invoiceRef.current, {
            scale: 2,
            useCORS: true,
        });

        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
        });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const imgWidth = pageWidth - 20;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);

        pdf.save(`Invoice_${booking?.id}.pdf`);
    };

    if(!booking){

        return(

            <div className="min-h-screen bg-[#0B1320] flex justify-center items-center text-white text-3xl">

                Loading...

            </div>

        );

    }

    return(

        <div className="min-h-screen bg-[#0B1320]">

            <Navbar type="home"/>

            <div className="pt-28 px-20 pb-20">

                <div
                    ref={invoiceRef}
                    className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-12"
                >

                    <div className="flex justify-between items-center border-b pb-6">

                        <div>

                            <h1 className="text-4xl font-bold text-slate-800">

                                UNREAL DESTINATION

                            </h1>

                            <p className="text-slate-500 mt-2">

                                Travel & Tour Booking

                            </p>

                        </div>

                        <div className="text-right">

                            <h2 className="text-2xl font-bold">

                                INVOICE

                            </h2>

                            <p className="text-slate-500">

                                #{booking.id}

                            </p>

                        </div>

                    </div>

                    <div className="grid grid-cols-2 gap-12 mt-10">

                        <div>

                            <h3 className="font-bold text-lg mb-5">

                                Data Pelanggan

                            </h3>

                            <p>

                                <b>Nama :</b> {booking.customerName}

                            </p>

                            <p>

                                <b>Email :</b> {booking.customerEmail}

                            </p>

                            <p>

                                <b>No HP :</b> {booking.customerPhone}

                            </p>

                        </div>

                        <div>

                            <h3 className="font-bold text-lg mb-5">

                                Detail Booking

                            </h3>

                            <p>

                                <b>Tanggal :</b> {booking.booking_date}

                            </p>

                            <p>

                                <b>Status :</b> {booking.status}

                            </p>

                            <p>

                                <b>Jumlah Orang :</b> {booking.total_person}

                            </p>

                        </div>

                    </div>

                    <div className="mt-12">
                                        <table className="w-full border border-slate-300">

                        <thead className="bg-slate-800 text-white">

                            <tr>

                                <th className="p-3 text-left">Paket</th>

                                <th className="p-3 text-center">Kategori</th>

                                <th className="p-3 text-center">Harga</th>

                                <th className="p-3 text-center">Jumlah</th>

                                <th className="p-3 text-right">Subtotal</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr>

                                <td className="p-3 border">

                                    {booking.tourDestination.name}

                                </td>

                                <td className="p-3 border text-center">

                                    {booking.tourDestination.category}

                                </td>

                                <td className="p-3 border text-center">

                                    Rp {booking.tourDestination.price.toLocaleString("id-ID")}

                                </td>

                                <td className="p-3 border text-center">

                                    {booking.total_person}

                                </td>

                                <td className="p-3 border text-right font-semibold">

                                    Rp {booking.total_price.toLocaleString("id-ID")}

                                </td>

                            </tr>

                        </tbody>

                    </table>

                    <div className="flex justify-end mt-10">

                        <div className="w-80">

                            <div className="flex justify-between mb-4">

                                <span className="text-slate-600">

                                    Total Pembayaran

                                </span>

                                <span className="font-bold text-xl">

                                    Rp {booking.total_price.toLocaleString("id-ID")}

                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-slate-600">

                                    Status

                                </span>

                                <span className={`font-bold ${
                                    booking.status === "PAID"
                                        ? "text-green-600"
                                        : booking.status === "PENDING"
                                        ? "text-yellow-500"
                                        : "text-red-500"
                                }`}>

                                    {booking.status}

                                </span>

                            </div>

                        </div>

                    </div>

                                        <div className="mt-12 border-t pt-8 text-center">

                        <h3 className="text-xl font-bold">
                            Terima Kasih 🙏
                        </h3>

                        <p className="text-slate-500 mt-3">
                            Terima kasih telah melakukan booking di
                            <b> Unreal Destination.</b>
                        </p>

                        <p className="text-slate-500">
                            Simpan invoice ini sebagai bukti pemesanan.
                        </p>

                    </div>

                </div> {/* tutup div className="mt-12" */}

            </div> {/* tutup invoiceRef */}

                <div className="flex justify-center gap-5 mt-10">

                    <button
                        onClick={downloadPDF}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition"
                    >

                        📄 Download PDF

                    </button>

                    <button
                        onClick={() => window.print()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                    >

                        🖨 Print

                    </button>

                </div>

            </div>

            <Footer />

        </div>

    );

}