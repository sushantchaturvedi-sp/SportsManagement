import React, { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Feature", href: "#features" },
  { label: "Use", href: "#use" },
  { label: "Benefits", href: "#benefits" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
<nav className="top-0 left-0 w-full z-[100]">
      <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between text-white">
        {/* Logo */}
        <div className="font-bold tracking-wider text-lg">LOGO</div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-6 text-sm">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="hover:text-orange-500 transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Get Started Button */}
        <a
          href="#get-started"
          className="hidden md:inline-block bg-[#CE4C00] hover:bg-orange-600 text-white font-semibold px-5 py-2 rounded-full shadow-md transition"
        >
          Get Started
        </a>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden text-white flex flex-col bg-black/60 backdrop-blur-sm px-6 py-4 space-y-3 text-sm">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="block hover:text-orange-500 border-b border-white/10 pb-2"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#get-started"
              className="block bg-orange-600 hover:bg-orange-700 text-white font-semibold px-5 py-2 rounded-full shadow-md transition"
              onClick={() => setOpen(false)}
            >
              Get Started
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
