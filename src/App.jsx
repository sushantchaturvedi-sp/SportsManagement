import React from "react";
import HeroWrapper from "./components/HeroWrapper/HeroWrapper";
import SportsManagementLanding from "./components/Management/SportsManagementLanding";
import SportsUsersPage from "./components/UserPage/SportsUsersPage";
import SportsAppFeatures from "./components/SportsAppFeatures/SportsAppFeatures";
import FAQPage from "./components/FAQ/FAQPage";
import MobilePromoPage from "./components/Promo/Promo";
import ContactFormPage from "./components/Contact/ContactFormPage";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <HeroWrapper />
      <SportsManagementLanding />
      <SportsUsersPage/>
      <SportsAppFeatures />
      <FAQPage />
      <MobilePromoPage />
      <ContactFormPage />
      <Footer />
      {/* Other sections go here */}
    </>
  );
}

export default App;
