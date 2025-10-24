import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Temporary image from Unsplash (replace later with your own)
const bgImage =
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80";

export default function Hero() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 1500);
    const timer2 = setTimeout(() => setStep(2), 4000);
    const timer3 = setTimeout(() => setStep(3), 6500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section className="relative h-screen w-full bg-gradient-to-br from-[#0a0a0f] to-[#1a1a3f] overflow-hidden flex flex-col items-center justify-center text-center text-white">
      {/* Brand Text Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          y: step >= 1 ? -150 : 0,
        }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="absolute flex flex-col items-center text-center"
        style={{
          top: "30%",
          transform: "translateY(-100%)",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
        >
          WebVoyage
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="text-xl md:text-2xl font-light text-gray-300 mt-2"
        >
          Exploring the Future of Web Design
        </motion.p>
      </motion.div>

      {/* Background Image Animation */}
      <AnimatePresence>
        {(step === 1 || step === 2 || step === 3) && (
          <motion.div
            key="centerImage"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              step >= 2
                ? {
                    opacity: 1,
                    scale: 1,
                    width: "100vw",
                    height: "100vh",
                    borderRadius: 0,
                  }
                : {
                    opacity: 1,
                    scale: 1,
                    width: "45vw",
                    height: "45vh",
                    borderRadius: "1rem",
                  }
            }
            transition={{
              duration: 2,
              ease: "easeInOut",
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden z-0 shadow-2xl"
          >
            <motion.img
              src={bgImage}
              alt="Futuristic Background"
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Tagline — now fades out before step 3 */}
      <AnimatePresence>
        {step < 3 && (
          <motion.p
            key="footerText"
            initial={{ opacity: 0 }}
            animate={{
              opacity: step === 2 ? 0 : 1,
              y: step >= 1 ? 120 : 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="text-lg md:text-xl font-medium absolute"
            style={{
              bottom: "30%",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            ©2025 WebVoyage
          </motion.p>
        )}
      </AnimatePresence>

      {/* Navbar (Appears Last) */}
      <AnimatePresence>
        {step === 3 && (
          <motion.nav
            key="navbar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute top-0 left-0 w-full flex justify-between items-center px-6 md:px-12 py-6 z-10 bg-black/20 backdrop-blur-sm"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {/* Logo */}
            <div className="text-left cursor-pointer">
              <h1 className="text-lg md:text-xl font-bold tracking-wide text-cyan-400">
                WebVoyage
              </h1>
            </div>

            {/* Navbar Links */}
            <div className="hidden md:flex space-x-10 text-sm uppercase font-semibold tracking-wide">
              <button className="hover:text-cyan-400 transition">Services</button>
              <button className="hover:text-cyan-400 transition">Projects</button>
              <button className="hover:text-cyan-400 transition">About</button>
              <button className="hover:text-cyan-400 transition">Contact</button>
            </div>

            {/* Right Button */}
            <button className="text-sm font-semibold uppercase px-4 py-2 rounded-lg border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition">
              Let’s Build
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </section>
  );
}
