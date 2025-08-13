import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#191919] text-white py-8">
      <div className=" mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        {/* Left Section: Logo */}
        <div className="text-[80px] flex-1 mb-4 md:mb-0 text-3xl font-bold">
          LOGO
        </div>
        
        {/* Right Section: Navigation and Copyright */}
        <div className="flex-1 text-center md:text-right">
          {/* Navigation Links */}
          <nav className="mb-4 md:mb-0">
            <ul className="text-[24px] flex flex-col md:flex-row justify-center md:justify-end space-y-2 md:space-y-0 md:space-x-8">
              <li><a href="#features" className="hover:text-orange-500 transition-colors">Features</a></li>
              <li><a href="#use" className="hover:text-orange-500 transition-colors">Use</a></li>
              <li><a href="#benefits" className="hover:text-orange-500 transition-colors">Benefits</a></li>
              <li><a href="#faq" className="hover:text-orange-500 transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </nav>
          
          {/* Copyright */}
          <p className="text-sm text-[20px] text-white-200 mt-4 md:mt-0">
            Copyright @2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
