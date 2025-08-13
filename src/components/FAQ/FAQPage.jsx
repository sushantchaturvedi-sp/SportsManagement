import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import bgImage from "../../assets/FAQBG.png";

const FAQPage = () => {
  const faqData = [
    {
      question: "Is XYZ App free to use?",
      answer:
        "Yes! You can get started with a free trial. We also offer flexible plans for clubs and leagues of all sizes.",
    },
    {
      question: "What devices support XYZ App?",
      answer:
        "XYZ App is available on iOS and Android devices, as well as via any modern web browser on desktop and mobile.",
    },
    {
      question: "Can I use XYZ App for multiple teams/leagues?",
      answer:
        "Absolutely. The platform is designed to handle multiple teams and leagues simultaneously, with easy switching between them.",
    },
    {
      question: "Can we use the app for multiple sports?",
      answer:
        "Yes. The app is a multi-sport platform, allowing you to manage different sports with their own specific settings and data.",
    },
    {
      question: "How does it handle RSVPs and no-shows?",
      answer:
        "The app features an integrated RSVP system for practices and games, with automated reminders to help track attendance and minimize no-shows.",
    },
    {
      question: "How secure is the platform for youth players?",
      answer:
        "We prioritize security and privacy, especially for youth players. Our platform uses secure data encryption and strict access controls to ensure a safe environment.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      id="faq"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
      className="bg-no-repeat bg-cover bg-top flex items-center justify-center text-white"
    >
      <div className="max-w-4xl w-full mx-auto py-20">
        <p className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center mb-8 sm:mb-10">
          Frequently Asked
          <br />
          Questions
        </p>

        <div className="space-y-3 sm:space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="border-b border-white/20 pb-3 sm:pb-4 pt-2 cursor-pointer transition-colors duration-200"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center gap-3">
                <span className="text-base sm:text-lg md:text-xl font-medium leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
              {openIndex === index && (
                <div className="mt-3 sm:mt-4 text-gray-200 text-sm sm:text-base leading-relaxed">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
