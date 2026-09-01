import { motion } from 'motion/react';
import { CafeConfig } from '../types';

interface BrandIntroProps {
  config: CafeConfig;
}

export default function BrandIntro({ config }: BrandIntroProps) {
  return (
    <section id="intro" className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-16 bg-[#0C0C0C] overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Number & Category */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-16">
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>01</span>
            <span>·</span>
            <span>PHILOSOPHY & SPACE</span>
          </div>
          <span className="font-serif-luxury italic text-sm text-[#A39F99]">
            Panipat · Haryana
          </span>
        </div>

        {/* Large Editorial Headline */}
        <div className="mb-16 md:mb-24">
          <span className="block text-xs font-sans-clean font-medium tracking-[0.4em] text-[#A39F99] uppercase mb-4">
            THE ARCHITECTURE OF UNHURRIED LIVING
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#F5F2ED] tracking-tight leading-[1.02] max-w-5xl">
            NOT JUST A PLACE <br className="hidden sm:inline" />
            <span className="italic font-serif-luxury text-[#8B5E3C]">FOR COFFEE.</span>
          </h2>
        </div>

        {/* Asymmetric Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Quote & Short Brand Story */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <blockquote className="font-serif-luxury italic text-2xl sm:text-3xl lg:text-4xl text-[#F5F2ED] font-light leading-snug border-l-2 border-[#8B5E3C] pl-6">
                “Some places are designed to be visited. Others are designed to be stayed in.”
              </blockquote>
              
              <p className="text-sm sm:text-base text-[#A39F99] font-sans-clean font-light leading-relaxed pl-6">
                We conceived {config.brand.name} as a deliberate counterweight to the accelerated pace of the modern world. Every material in our space—from the charred oak banquettes to the hand-thrown stoneware cups—was chosen to encourage you to linger over a second pour-over and converse without glancing at the clock.
              </p>
            </div>

            {/* Small Image with Editorial Caption */}
            <div className="relative group overflow-hidden" data-cursor="view" data-cursor-text="CRAFT">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#121212]">
                <img
                  src={config.imagery.brandIntroSmall}
                  alt="Crafting pour over coffee"
                  className="h-full w-full object-cover filter brightness-[0.85] contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] font-sans-clean tracking-widest text-[#A39F99] uppercase">
                <span>[ FIG. 01 — EXTRACTION ]</span>
                <span className="text-[#8B5E3C]">93.5°C STEEP</span>
              </div>
            </div>
          </div>

          {/* Right Column: Large Hero Image with Off-Center Overlay */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <div className="relative group overflow-hidden" data-cursor="view" data-cursor-text="SPACE">
              <div className="aspect-[4/5] sm:aspect-[16/11] w-full overflow-hidden bg-[#121212]">
                <img
                  src={config.imagery.brandIntroLarge}
                  alt="Atmospheric cafe architecture"
                  className="h-full w-full object-cover filter brightness-[0.9] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Editorial floating tag */}
              <div className="absolute bottom-6 right-6 bg-[#0C0C0C]/90 backdrop-blur-md border border-white/10 px-5 py-3 text-right">
                <span className="block font-serif-luxury italic text-base text-[#F5F2ED]">
                  The Main Dining Solarium
                </span>
                <span className="block text-[10px] font-sans-clean font-medium tracking-[0.25em] text-[#8B5E3C] uppercase">
                  Reclaimed Teak & Fluted Glass
                </span>
              </div>
            </div>

            {/* Three Pillar Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/10">
              <div>
                <span className="font-mono text-xs text-[#8B5E3C]">01 / MICRO-LOTS</span>
                <h4 className="font-serif-luxury text-lg text-[#F5F2ED] mt-1">Single Origin</h4>
                <p className="text-xs text-[#A39F99] font-sans-clean mt-1">Ethically sourced directly from high-elevation estates.</p>
              </div>
              <div>
                <span className="font-mono text-xs text-[#8B5E3C]">02 / FERMENT</span>
                <h4 className="font-serif-luxury text-lg text-[#F5F2ED] mt-1">Wild Sourdough</h4>
                <p className="text-xs text-[#A39F99] font-sans-clean mt-1">48-hour slow proof with ancient grains and Normandy butter.</p>
              </div>
              <div>
                <span className="font-mono text-xs text-[#8B5E3C]">03 / ACOUSTICS</span>
                <h4 className="font-serif-luxury text-lg text-[#F5F2ED] mt-1">Tuned Intimacy</h4>
                <p className="text-xs text-[#A39F99] font-sans-clean mt-1">Soft acoustics crafted for meaningful conversation.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
