import React from "react";
import Navbar from "../Navbar/Navbar.jsx";
import HeroSection from "../HeroSection/HeroSection.jsx";
import bgImg from "../../assets/hero-bg.png";

const HeroWrapper = () => {
  return (
    <>
      <section
        className="bg-cover bg-center min-h-screen"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <Navbar />
        <HeroSection />
      </section>
    </>
  );
};

export default HeroWrapper;
