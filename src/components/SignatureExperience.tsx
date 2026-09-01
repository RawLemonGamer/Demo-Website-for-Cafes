import { motion } from 'motion/react';
import { ArrowRight, Coffee, Sparkles, Flame } from 'lucide-react';
import { CafeConfig } from '../types';

interface SignatureExperienceProps {
  config: CafeConfig;
}

export default function SignatureExperience({ config }: SignatureExperienceProps) {
  const scrollToStory = () => {
    const el = document.getElementById('story');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="rituals" className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-16 bg-[#121212] border-t border-b border-white/5 overflow-hidden">
      {/* Background soft ambient glow */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#8B5E3C]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-16">
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>02</span>
            <span>·</span>
            <span>THE MORNING RITUAL</span>
          </div>
          <span className="text-xs font-sans-clean tracking-widest text-[#A39F99] uppercase">
            SERVED DAILY FROM 8:00 AM
          </span>
        </div>

        {/* 2-Column Immersive Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Dramatic Large Image with Vertical Reveal Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative group overflow-hidden" data-cursor="view" data-cursor-text="RITUAL">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#0C0C0C] shadow-2xl">
                <img
                  src={config.imagery.signatureExperience}
                  alt="Slow morning coffee and bakery ritual"
                  className="h-full w-full object-cover filter brightness-[0.92] contrast-[1.05] transition-transform duration-1000 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Decorative Corner Accents */}
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t border-l border-[#8B5E3C]/60" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b border-r border-[#8B5E3C]/60" />

              {/* Bottom Badge */}
              <div className="absolute bottom-6 left-6 bg-[#0C0C0C]/90 backdrop-blur-md px-5 py-3 border border-white/10">
                <div className="flex items-center space-x-2 text-[#8B5E3C] text-xs font-cinzel">
                  <Flame className="w-3.5 h-3.5" />
                  <span>DECK OVEN NO. 01</span>
                </div>
                <p className="text-[11px] text-[#A39F99] font-sans-clean mt-0.5">Fresh bakes on the half hour</p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Typography & Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-sans-clean font-semibold tracking-[0.4em] text-[#8B5E3C] uppercase block">
                SMALL RITUALS.
              </span>
              
              <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl text-[#F5F2ED] font-light leading-[1.08] tracking-tight">
                Slow mornings. <br />
                <span className="italic font-serif-luxury text-[#E8D5C4]">Good coffee.</span> <br />
                Something warm from the oven.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#A39F99] font-sans-clean font-light leading-relaxed">
              There is an irreplaceable romance in watching whole-bean coffee grind fresh into a portafilter while golden sunlight spills across the floorboards. We believe the first ninety minutes of your day dictate the rhythm of everything that follows.
            </p>

            {/* Micro Details List */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-4">
                <div className="p-2 rounded-full bg-[#181818] text-[#8B5E3C] mt-1 border border-white/5">
                  <Coffee className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif-luxury text-lg text-[#F5F2ED]">Hand-Calibrated Espresso</h4>
                  <p className="text-xs text-[#A39F99] font-sans-clean mt-0.5">Dialed in every morning by temperature, barometric pressure, and bean density.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 rounded-full bg-[#181818] text-[#8B5E3C] mt-1 border border-white/5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif-luxury text-lg text-[#F5F2ED]">Laminated Normandy Pastries</h4>
                  <p className="text-xs text-[#A39F99] font-sans-clean mt-0.5">Folded by hand over three consecutive days for unmatched crispness.</p>
                </div>
              </div>
            </div>

            {/* Discover Link with hover arrow animation */}
            <div className="pt-4">
              <button
                onClick={scrollToStory}
                data-cursor="button"
                className="group inline-flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.3em] text-[#8B5E3C] hover:text-[#F5F2ED] uppercase transition-colors"
              >
                <span>DISCOVER OUR STORY</span>
                <span className="flex items-center justify-center w-8 h-8 rounded-full border border-[#8B5E3C]/40 group-hover:border-[#8B5E3C] group-hover:bg-[#8B5E3C] group-hover:text-[#0C0C0C] transition-all duration-300">
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
