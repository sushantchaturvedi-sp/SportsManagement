import React from "react";
import { Download } from "lucide-react";
import phoneImage1 from "../../assets/phoneImage1.png";
import phoneImage2 from "../../assets/phoneImage2.png";

const MobilePromoPage = () => {
  return (
    <div
      className="min-h-screen flex justify-center items-end"
      style={{ backgroundColor: "#FF6A1F" }}
    >
      <div className="flex flex-col lg:flex-row items-center justify-between max-w-7xl w-full">
        {/* Left Section: Mobile Device Mockups */}
        <div className="relative w-full lg:w-1/2 flex justify-center items-end h-[500px] sm:h-[600px] mb-12 lg:mb-0">
          <div className="relative w-full max-w-sm flex justify-center h-full">
            {/* The phone on the left */}
            <img
              src={phoneImage1}
              alt="Mobile app standings screen"
              className="absolute -left-26 bottom-0 z-20 w-[95%] h-auto"
            />
            {/* The phone on the right */}
            <img
              src={phoneImage2}
              alt="Mobile app venue details screen"
              className="absolute -right-26 bottom-0 z-10 w-[95%] h-auto"
            />
          </div>
        </div>

        {/* Right Section: Text and Call-to-Action */}
        <div className="w-full lg:w-1/2 text-center lg:text-left text-white px-4">
          <h1 className="font-normal text-[142px] text-4xl sm:text-5xl lg:text-6xl font-normal mb-4 tracking-[0.02em]">
            Get Started Now
            <br />
            For FREE!
          </h1>
          <p className="text-[20px] font-normal sm:text-xl font-light mb-8 max-w-xl mx-auto lg:mx-0">
            Whether you run a league or lead a local team, XYZ App helps you
            bring your A-game—without the admin headache. The easiest way to
            manage your team or sports organisation.
          </p>
          <div className="flex justify-center lg:justify-start items-center space-x-2 gap-4">
            <button className="text-lg font-bold cursor-pointer">
              Download Now
            </button>
            <button className="bg-white text-orange-500 rounded-full p-3 cursor-pointer hover:bg-gray-100 transition">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobilePromoPage;
