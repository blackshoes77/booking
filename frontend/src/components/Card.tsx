// import { Link } from "react-router-dom";

export default function Card() {
    return(
        <div className="w-full h-200 overflow-hidden bg-black relative">
            <img src="https://images.pexels.com/photos/914128/pexels-photo-914128.jpeg" 
            alt="" 
            className="w-full h-175 object-bottom object-cover opacity-40"
            />
            <div className="text-2xl absolute inset-0 ml-10 mt-40">
                <div className="font-bold">
                    <div className="text-sm tracking-[5px] text-orange-300 ml-0.5">EXPLORE</div>
                    <div className="text-4xl mr-200 text-white">UNREAL DESTINATION</div>
                    <div className="bg-orange-300 h-1 w-15 mt-5 mb-5"></div>
                    <div className="text-white font-normal text-lg mr-70">Temukan tempat-tempat luar biasa <div>dan ciptakan kenangan tak terlupakan</div></div>
                </div>
            </div>
        </div>
    );
}