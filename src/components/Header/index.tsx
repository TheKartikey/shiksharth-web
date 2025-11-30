"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaFacebookF, FaUserGraduate } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Framer Motion animation variants for the mobile menu
  const menuVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 30 } },
    exit: { x: "100%", opacity: 0, transition: { ease: "easeInOut", duration: 0.3 } },
  };

  return (
    <div className="bg-[#F4F4F4] relative">
      {/* Top bar */}
      <div className="hidden py-2 md:flex justify-between px-4">
        <div>
          <div className="flex gap-2 items-center">
            <FaLocationDot color="#004D40" />
            <p className="text-[#004D40]">2972 Westheimer Rd. Santa Ana, Illinoi’s 8846</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-[#004D40]">Follow us</p>
          <div>
            <FaFacebookF color="#004D40" />
          </div>
        </div>
      </div>
      <div className="bg-[#00796B] w-full h-[2px]" />
      <header className="shadow-md">
        <div className="container mx-auto px-4 py-1 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold flex items-center">
              <img src="/logo.png" alt="Logo" width={300} height={100} className="w-36 object-contain" />
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 text-gray-700">
            <a href="/" className="text-[#004D40]">
              Home
            </a>
            <a href="/classes" className="text-[#004D40]">
              Classes
            </a>
            <a href="#" className="text-[#004D40]">
              Used Cars
            </a>
            <a href="#" className="text-[#004D40]">
              My Booking
            </a>
            <a href="#" className="text-[#004D40]">
              Contact
            </a>
          </nav>

          {/* Icons and Login */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center gap-2">
              <FaUserGraduate />
              <a href="/login" className="text-[#004D40]">
                Login
              </a>
              <p>/</p>
              <a href="#" className="text-[#004D40]">
                Register
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Blurred Background */}
              <motion.div
                className="fixed inset-0 bg-black/40 bg-opacity-30 backdrop-blur-sm z-40"
                onClick={() => setIsMenuOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              ></motion.div>

              {/* Slide-in Menu */}
              <motion.div
                ref={menuRef}
                className="fixed top-0 right-0 bg-[#f4f4f4] shadow-lg w-64 h-full z-50 flex flex-col p-6"
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {/* Logo */}
                <div className="flex items-center justify-center mb-6">
                  <img src="/logo.png" alt="Logo" className="w-32 object-contain" />
                </div>
                {/* Navigation Links */}
                <nav className="flex flex-col space-y-4">
                  <Link to="/" className="text-[#004D40]" onClick={() => setIsMenuOpen(false)}>
                    Home
                  </Link>
                  <Link to="/classes" className="text-[#004D40]" onClick={() => setIsMenuOpen(false)}>
                    Classes
                  </Link>
                  <a href="#" className="text-[#004D40]" onClick={() => setIsMenuOpen(false)}>
                    Used Cars
                  </a>
                  <a href="#" className="text-[#004D40]" onClick={() => setIsMenuOpen(false)}>
                    My Booking
                  </a>
                  <a href="#" className="text-[#004D40]" onClick={() => setIsMenuOpen(false)}>
                    Contact
                  </a>
                  <div className="flex items-center gap-2">
                    <FaUserGraduate className="text-[#004D40]" />
                    <a href="/login" className="text-[#004D40]" onClick={() => setIsMenuOpen(false)}>
                      Login
                    </a>
                    <p>/</p>
                    <a href="#" className="text-[#004D40]" onClick={() => setIsMenuOpen(false)}>
                      Register
                    </a>
                  </div>
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
};

export default Header;
