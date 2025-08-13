import React from "react";
import playerImg from "../../assets/player.png";

const HeroSection = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between px-6">
      {/* Left: Image and Blockquote (Hidden on small screens) */}
      <div className="w-full h-auto lg:w-1/2 relative hidden md:block">
        <blockquote className="text-[16px] absolute top-40 font-normal italic text-gray-200 mb-6">
          “ Create, Organize, Dominate—All in
          <br />
          One App. ”
        </blockquote>

        <div className="w-full flex items-end justify-end h-screen ml-40">
          <img src={playerImg} alt="Player" className="w-full h-screen object-contain" />
        </div>
      </div>

      {/* Right: Text content */}
      <div className="w-full lg:w-1/2 text-center lg:text-left text-white">
        <h1 className="flex flex-col gap-0 leading-none">
          <span className="block text-[32px] sm:text-[52px] font-normal uppercase text-[#CE4C00]">
            AUSTRALIA'S BEST
          </span>

          <span className="block font-deutschlander font-normal text-[100px] sm:text-[207px] text-white leading-none -mt-[15px] sm:-mt-[35px]">
            SPORTS
          </span>

          <span className="block font-deutschlander font-normal text-[100px] sm:text-[207px] text-[#CE4C00] leading-none -mt-[25px] sm:-mt-[65px]">
            MANAGEMENT
          </span>

          <span className="block text-[32px] sm:text-[52px] font-normal text-white mt-[-10px] sm:mt-[-20px]">
            PLATFORM
          </span>
        </h1>

        <div className="w-full flex justify-center lg:justify-end sm:mt-2 mt-12">
          <div className="w-full sm:w-[70%] flex flex-col items-center lg:items-end">
            <p className="text-[14px] sm:text-[16px] text-gray-300">
              Whether you want to create teams, manage venues, handle RSVPs, or
              track player stats, XYZ App is the complete toolkit for clubs,
              leagues, coaches, and players. Streamline your operations and
              focus on what truly matters—the game.
            </p>
            <div className="w-full mt-2 xl:mt-8">
            <button
              className="w-2/3 sm:w-1/2 inline-block bg-[#CE4C00] text-white font-semibold px-6 py-3 rounded-full shadow-md hover:bg-orange-600 transition"
            >
              Start Free Trial
            </button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
