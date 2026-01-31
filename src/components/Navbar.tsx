"use client";
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // স্ক্রল করলে ন্যাভবারের কালার চেঞ্জ হবে
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "PROGRAMS", href: "#programs" },
    { name: "TRAINERS", href: "#trainers" },
    { name: "PRICING", href: "#pricing" },
  ];

  return (
    <nav className={`fixed top-0 w-full p-6 z-50 transition-all duration-300 ${scrolled ? "bg-black/90 backdrop-blur-md py-4" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-black text-white italic tracking-tighter cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          FIT<span className="text-emerald-500">LIFE</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm font-bold text-gray-300">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-emerald-500 transition tracking-wide">
              {link.name}
            </a>
          ))}
        </div>

        <button className="hidden md:block px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full transition shadow-[0_0_20px_rgba(16,185,129,0.3)]">
          JOIN NOW
        </button>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-t border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-white font-bold hover:text-emerald-500">
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}