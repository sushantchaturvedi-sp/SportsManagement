import React from "react";
import ageControlledImg from "../../assets/age-controlled.png";
import centraliseImg from "../../assets/centralise.png";
import laptopImg from "../../assets/laptop.png";

const SportsManagementLanding = () => {
  return (
    <div
      id="features"
      className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50"
    >
      {/* Header Section */}
      <div className="bg-[#CE4C001A] mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-16">
          <p className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Game-Changing Features
          </p>
          <p className="text-base sm:text-lg text-gray-600">
            From RSVPs to real-time stats, here's how XYZ App makes sports
            management smarter, faster, and more fun.
          </p>
        </div>

        {/* Feature Buttons */}
        <div className="flex flex-col items-center space-y-6 mb-16">
          {/* First Row */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Team Management & RSVPs",
              "Venue Management",
              "Intelligent Scheduling",
              "Events & Calendar Integration",
            ].map((label) => (
              <button
                key={label}
                className="bg-gray-100 text-gray-700 w-[250px] sm:w-[285px] h-[45px] px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 hover:bg-[#B03F00] hover:text-white cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Second Row */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Live Game Scoring & Highlight Reels",
              "Leaderboards & Reports",
            ].map((label) => (
              <button
                key={label}
                className="bg-gray-100 text-gray-700 w-[250px] sm:w-[285px] h-[45px] px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 hover:bg-[#B03F00] hover:text-white cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Section */}
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-black font-normal text-gray-900 mb-8 leading-none">
              Team Management
              <br />
              <span className="font-normal">&</span> RSVPs
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
              Want to build and manage rosters? Need to invite players, parents,
              and coaches? We've got you covered with our all-round sports
              management platform.
            </p>

            {/* Features: Age-controlled & Centralise */}
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Age-controlled */}
              <div className="flex items-start gap-3 px-4 py-3 rounded-lg bg-white shadow-sm">
                <div className="w-10 h-10 flex items-center justify-center overflow-hidden">
                  <img
                    src={ageControlledImg}
                    alt="Age controlled icon"
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Age-controlled</p>
                  <p className="text-sm text-gray-600">
                    Access for kids under 13
                  </p>
                </div>
              </div>

              {/* Centralise */}
              <div className="flex items-start gap-3 px-4 py-3 rounded-lg bg-white shadow-sm">
                <div className="w-10 h-10 flex items-center justify-center overflow-hidden">
                  <img
                    src={centraliseImg}
                    alt="Centralise icon"
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Centralise</p>
                  <p className="text-sm text-gray-600">
                    Documents like PD & medical docs
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Laptop Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-md md:max-w-xl lg:max-w-full">
              <img
                src={laptopImg}
                alt="Dashboard"
                className="w-full h-auto transform hover:scale-105 transition-transform duration-300 rounded-lg bg-transparent mix-blend-multiply"
              />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-4/5 h-8 bg-black opacity-10 rounded-full blur-xl"></div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-80 h-8 bg-black opacity-10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportsManagementLanding;
