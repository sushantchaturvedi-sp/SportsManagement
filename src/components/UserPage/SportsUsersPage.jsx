import React, { useState } from "react";
import sportsBackground from "../../assets/sports-background.png";

import clubIcon from "../../assets/club.svg";
import coachesIcon from "../../assets/coaches.svg";
import marketersIcon from "../../assets/marketers.svg";

const cards = [
  {
    id: "club",
    title: (
      <h1 className="text-3xl md:text-[54px] font-normal leading-tight text-black">
        Club, League, or Tournament
        <br />
        Administrators
      </h1>
    ),
    icon: clubIcon,
    description: [
      "Centralized scheduling, communication, and reporting",
      "Simplified logistics, compliance, and document handling",
      "Manage hundreds of teams with ease",
    ],
  },
  {
    id: "coaches",
    title: (
      <h1 className="text-3xl md:text-[54px] font-normal leading-tight text-black">
        Coaches, Players, and
        <br />
        Fans
      </h1>
    ),
    icon: coachesIcon,
    description: [
      "Improve training sessions",
      "Track player performance",
      "Engage with fans in real-time",
    ],
  },
  {
    id: "marketers",
    title: (
      <h1 className="text-3xl md:text-[54px] font-normal leading-tight text-black">
        Marketers, Sponsors, and
        <br />
        Agencies
      </h1>
    ),
    icon: marketersIcon,
    description: [
      "Tools for sports",
      "Marketing & sponsorship",
      "Performance analytics",
    ],
  },
];

export default function SportsUsersPage() {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${sportsBackground})` }}
    >
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div id="use" className="text-center mb-16">
          <p className="text-4xl md:text-[68px] font-bold text-white mb-6 leading-tight">
            Powering Users Of The
            <br />
            Sports World
          </p>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            XYZ App is built for everyone who lives and breathes sports—from
            league administrators and coaches to players, parents, and sponsors,
            connecting the entire sports ecosystem in one seamless platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {cards.map(({ id, title, icon, description }) => {
            const isActive = activeCard === id;

            return (
              <button
                key={id}
                onClick={() => setActiveCard(isActive ? null : id)}
                className={`
                  rounded-2xl p-8 cursor-pointer shadow-lg transition-all duration-300 ease-in-out
                  flex flex-col
                  ${
                    isActive
                      ? "bg-orange-600 text-white shadow-xl hover:shadow-2xl min-h-auto md:min-h-[400px]"
                      : "bg-white text-gray-900 hover:shadow-lg h-auto md:h-[300px]"
                  }
                  overflow-hidden
                `}
              >
                <div
                  className={`
                    bg-[#CE4C001A] w-16 h-16 rounded-lg flex items-center justify-center mb-6
                    ${isActive ? "bg-opacity-20" : "bg-opacity-66"}
                  `}
                >
                  <img
                    src={icon}
                    alt={id}
                    className={`w-8 h-8 transition-all duration-200 brightness-0 ${
                      isActive ? "invert" : ""
                    }`}
                  />
                </div>

                <div
                  className={`text-2xl font-bold mb-6 leading-snug ${
                    isActive ? "text-white" : "text-gray-900"
                  }`}
                >
                  {title}
                </div>

                {isActive && (
                  <div className="overflow-y-auto text-white text-opacity-90 flex-grow">
                    {description.length > 0 ? (
                      <ul className="space-y-3">
                        {description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="text-white text-xl">→</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex-grow flex items-center justify-center text-center text-sm opacity-80">
                        <div>
                          <p>Tools for sports</p>
                          <p>Marketing & sponsorship</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
