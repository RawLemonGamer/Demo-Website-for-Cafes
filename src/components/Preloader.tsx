import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
  brandName?: string;
  location?: string;
}

export default function Preloader({ onComplete, brandName = "EMBER & OAK", location = "PANIPAT · HARYANA" }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        // Smooth random stepping
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  const steps = [
    { threshold: 0, text: "Sourcing single-origin micro-lots..." },
    { threshold: 35, text: "Calibrating extraction temperature to 93.5°C..." },
    { threshold: 70, text: "Warming the stone deck ovens..." },
    { threshold: 92, text: "Setting intimate tables..." },
  ];

  const currentStep = [...steps].reverse().find(s => progress >= s.threshold)?.text;

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          id="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#0C0C0C] px-8 py-10 text-[#F5F2ED] sm:px-16 sm:py-14 select-none"
        >
          {/* Top metadata */}
          <div className="flex items-center justify-between text-xs tracking-[0.25em] text-[#A39F99] uppercase">
            <span className="font-sans-clean font-medium">{location}</span>
            <span className="font-cinzel text-[#8B5E3C]">EST. 2024</span>
          </div>

          {/* Center Brand typography */}
          <div className="my-auto flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-4 text-xs font-medium tracking-[0.35em] text-[#8B5E3C] uppercase font-sans-clean"
            >
              Artisanal Roastery & Kitchen
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.12em] font-light text-[#F5F2ED]"
            >
              {brandName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-3 font-serif-luxury italic text-lg sm:text-2xl text-[#A39F99] tracking-wider"
            >
              Coffee. Conversation. Crafted Slowly.
            </motion.p>
          </div>

          {/* Bottom Progress Bar & Sensory Step */}
          <div className="w-full max-w-xl mx-auto flex flex-col items-center">
            <div className="flex w-full items-center justify-between text-xs font-sans-clean tracking-widest text-[#A39F99] mb-3">
              <span className="italic text-[#8B5E3C]/90 text-xs sm:text-sm font-serif-luxury transition-all duration-300">
                {currentStep}
              </span>
              <span className="font-mono text-sm text-[#F5F2ED]">{progress}%</span>
            </div>

            {/* Progress line */}
            <div className="h-[2px] w-full bg-[#181818] overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-[#8B5E3C] via-[#A6734B] to-[#F5F2ED]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
