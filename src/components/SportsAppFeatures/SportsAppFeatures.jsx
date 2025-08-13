import React from "react";
import { Infinity, BarChart, Calendar } from "lucide-react";

import tennisImage from "../../assets/tennis.png";
import basketballImage from "../../assets/basketball.png";
import soccerImage from "../../assets/soccer.png";

const SportsAppFeatures = () => {
  return (
    <div
      id="benefits"
      style={{ backgroundColor: "#CE4C001A" }}
      className="flex justify-center py-12 px-6"
    >
      <div className="max-w-6xl w-full">
        {/* Header Section */}
        <div className="text-center mb-16 max-w-4xl mx-auto px-4">
          <p className="text-[30px] text-orange-600 font-medium mb-2">
            Why XYZ App? Key Benefits
          </p>
          <p className="text-lg sm:text-5xl font-semibold text-gray-900 leading-tight">
            XYZ App Isn't Just Another Sports Tool
            <br />
            —It's Your Competitive Edge
          </p>
          <p className="text-[24px] mt-4 text-lg text-gray-600">
            Designed with the real challenges of clubs, leagues, and teams in
            mind, the app helps you cut through the chaos of spreadsheets, group
            chats, and manual coordination.
          </p>
        </div>

        {/* Feature Rows */}
        <div className="flex flex-col gap-8 max-w-[1600px] mx-auto">
          {/* Row 1: Text Left, Image Right */}
          <div className="flex flex-col lg:flex-row gap-8 justify-center">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:w-[783px] w-full sm:h-[393px] flex flex-col">
              <div className="bg-[#CE4C001A] w-10 h-10 text-[#CE4C00] mb-4 rounded-md flex items-center justify-center">
                <Infinity className="w-8 h-8" />
              </div>
              <p className="text-[32px] font-semibold text-gray-900 mb-3">
                All-in-One Sports Command Centre
              </p>
              <p className="text-[20px] text-gray-700 flex-grow">
                No more juggling five different tools for one job. With XYZ App,
                you can create teams, schedule matches, book venues, chat with
                your squads, track stats, and instant-post-all from a single
                easy-to-use interface. It’s your complete sports ecosystem,
                packed into one powerful app.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden sm:w-[517px] w-full sm:h-[393px]">
              <img
                src={tennisImage}
                alt="Two people playing tennis"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Row 2: Image Left, Text Right */}
          <div className="flex flex-col lg:flex-row gap-8 justify-center">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden sm:w-[517px] w-full sm:h-[393px]">
              <img
                src={basketballImage}
                alt="Basketball player dunking"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 sm:w-[783px] w-full sm:h-[393px] flex flex-col">
              <div className="bg-[#CE4C001A] w-10 h-10 text-[#CE4C00] mb-4 rounded-md flex items-center justify-center">
                <BarChart className="w-8 h-8" />
              </div>
              <p className="text-[32px] font-semibold text-gray-900 mb-3">
                Performance That Speaks Volumes
              </p>
              <p className="text-[20px] text-gray-700 flex-grow">
                Game stats aren't just numbers—it's insight. Our real-time stat
                tracker turns every dunk, shot, and point into actionable
                performance metrics. Coaches can strategize smarter, players can
                improve faster, and parents can track their kid’s progress like
                a pro-scout.
              </p>
            </div>
          </div>

          {/* Row 3: Text Left, Image Right */}
          <div className="flex flex-col lg:flex-row gap-8 justify-center">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:w-[783px] w-full sm:h-[393px] flex flex-col">
              <div className="bg-[#CE4C001A] w-10 h-10 text-[#CE4C00] mb-4 rounded-md flex items-center justify-center">
                <Calendar className="w-8 h-8" />
              </div>
              <p className="text-[32px] font-semibold text-gray-900 mb-3">
                Calendar Sync That Never Misses a Beat
              </p>
              <p className="text-[20px] text-gray-700 flex-grow">
                Say goodbye to forgotten practices or overlapping schedules.
                With full integration to Google Calendar, Apple Calendar, and
                Outlook, every event auto-syncs and sends reminders to keep
                everyone on time and game-ready.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden sm:w-[517px] w-full sm:h-[393px]">
              <img
                src={soccerImage}
                alt="Soccer players in action"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportsAppFeatures;
