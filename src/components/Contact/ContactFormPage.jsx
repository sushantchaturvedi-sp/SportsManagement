import React from "react";
import stadiumBg from "../../assets/ContactFormPageBackgroundImage.svg";
import playerImg from "../../assets/playerImage.svg";

const ContactFormPage = () => {
  return (
    <div className="relative"><div className="bg-white h-80 w-full -z-10"></div>
    <div
      id="contact"
      className="h-[604px] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${stadiumBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="z-10 flex flex-col lg:flex-row items-center lg:items-start w-full px-6 lg:px-12 gap-8 lg:gap-16">
        
        {/* Contact Form Card */}
        <div className="absolute bottom-10 h-[838px] bg-[#F8F8F8] rounded-xl shadow-lg p-8 lg:p-10 w-full lg:w-[744px] z-50 -mt-40">
          <div className="w-[636px] h-[233px]"><h2 className="text-4xl text-[142px] font-normal text-gray-900 mb-4">
            Got Questions?
          </h2>
          <p className="text-gray-600 font-normal mb-8 text-[24px] mt-[72px]">
            Fill out our quick contact form, and our team will reach out with
            the next steps, setup support, or a guided tour of the platform.
          </p></div>

          <form className="space-y-16 gap-[48px] mt-[144px] w-[636px] h-[246px]">
           <input
              type="email"
              placeholder="Email"
              className="w-full border-b-2 border-gray-400 bg-transparent focus:outline-none focus:border-orange-500 transition-colors text-gray-900 placeholder-gray-500 pb-2"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full border-b-2 border-gray-400 bg-transparent focus:outline-none focus:border-orange-500 transition-colors text-gray-900 placeholder-gray-500 pb-2"
            />
            <input
              type="text"
              placeholder="Message"
              className="w-full border-b-2 border-gray-400 bg-transparent focus:outline-none focus:border-orange-500 transition-colors text-gray-900 placeholder-gray-500 pb-2"
            />
            <button
              type="submit"
              // className="mb-[72px] w-[338px] h-[67px] bg-[#E56F30] text-white font-bold py-4 px-6 rounded-lg hover:bg-[#D4622B] transition-colors"
              className="block w-[338px] h-[67px] bg-orange-600 hover:bg-orange-700 text-white font-semibold px-5 py-2 rounded-full shadow-md transition"
            >
              Send Request
            </button>
          </form>
        </div>

        {/* Player Image */}
        <div className="absolute top-1 flex justify-end lg:justify-end w-full">
          <img
            src={playerImg}
            alt="Basketball player"
            className="object-contain"
          />
        </div>
      </div>
    </div></div>
  );
};

export default ContactFormPage;
