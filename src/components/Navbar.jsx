"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = ["Catalog", "Resources", "Pricing", "Business", "Universities"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 bg-[#020c1b]/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-extrabold bg-gradient-to-r from-green-400 via-sky-400 to-blue-500 bg-clip-text text-transparent cursor-pointer"
        >
          datacamp
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm">
          {navLinks.map((link, i) => (
            <motion.a
              key={link}
              href="#"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="relative group cursor-pointer text-white/70 hover:text-white transition"
            >
              {link}

              {/* Animated underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-green-400 to-sky-400 group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-full border border-white/30 hover:bg-white/10 transition cursor-pointer"
          >
            Sign in
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.07,
              boxShadow: "0px 8px 30px rgba(56,189,248,0.6)"
            }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 rounded-full bg-white text-black font-semibold cursor-pointer"
          >
            Get Started
          </motion.button>
        </div>

        {/* Animated Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-10 h-10 flex items-center justify-center cursor-pointer"
        >
          <motion.div
            animate={open ? "open" : "closed"}
            className="relative w-6 h-6"
          >
            <motion.span
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: 45, y: 6 }
              }}
              className="absolute w-6 h-[2px] bg-white top-2"
            />
            <motion.span
              variants={{
                closed: { opacity: 1 },
                open: { opacity: 0 }
              }}
              className="absolute w-6 h-[2px] bg-white top-3"
            />
            <motion.span
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: -45, y: -6 }
              }}
              className="absolute w-6 h-[2px] bg-white top-4"
            />
          </motion.div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="md:hidden bg-[#020c1b] border-t border-white/10 overflow-hidden"
          >
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.08
                  }
                }
              }}
              className="px-6 py-6 flex flex-col gap-4"
            >
              {navLinks.map(link => (
                <motion.a
                  key={link}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 }
                  }}
                  href="#"
                  className="text-white/80 hover:text-white transition cursor-pointer"
                >
                  {link}
                </motion.a>
              ))}

              <div className="flex flex-col gap-3 pt-4">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="border border-white/30 py-2 rounded-full cursor-pointer"
                >
                  Sign in
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-black py-2 rounded-full font-semibold cursor-pointer"
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
