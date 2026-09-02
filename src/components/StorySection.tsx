import { motion } from 'motion/react';
import { CafeConfig } from '../types';

interface StorySectionProps {
  config: CafeConfig;
}

export default function StorySection({ config }: StorySectionProps) {
  return (
    <section id="story" className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-16 bg-[#0C0C0C] overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-16">
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>04</span>
            <span>·</span>
            <span>ORIGIN & DEVOTION</span>
          </div>
          <span className="font-serif-luxury italic text-sm text-[#A39F99]">
            {config.contact.address.line2 || 'SoHo'}, {config.contact.address.city}
          </span>
        </div>

        {/* Large Editorial Headline */}
        <div className="mb-20">
          <span className="block text-xs font-sans-clean font-medium tracking-[0.4em] text-[#A39F99] uppercase mb-4">
            AN ODE TO PATIENCE
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#F5F2ED] tracking-tight leading-[1.04] max-w-5xl">
            BUILT AROUND THE SIMPLE PLEASURE OF <br className="hidden md:inline" />
            <span className="italic font-serif-luxury text-[#8B5E3C]">STAYING A LITTLE LONGER.</span>
          </h2>
        </div>

        {/* Story Composition: Text + Photos + Oversized Numbers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-8">
            <p className="font-serif-luxury text-2xl sm:text-3xl text-[#F5F2ED] font-light leading-relaxed">
              We did not build {config.brand.name} for the takeaway rush. We built it for the person who brings a notebook, the friends who lose track of an afternoon, and the morning solitary thinker who appreciates the silence before the city stirs.
            </p>

            <p className="text-sm sm:text-base text-[#A39F99] font-sans-clean font-light leading-relaxed">
              Our coffee beans are never blended into uniformity. We work intimately with micro-lot producers in Huila, Colombia, and the high-altitude volcanic soils of Guji, Ethiopia. Each harvest arrives in small burlap bags, roasted on-site in small batches to preserve the delicate floral aromatics and bright citrus notes that mass roasting destroys.
            </p>

            <p className="text-sm sm:text-base text-[#A39F99] font-sans-clean font-light leading-relaxed">
              Behind the bar, our pastry kitchen operates on the same unhurried rhythm. Our wild sourdough mother has been nurtured continuously, demanding forty-eight hours of natural cold fermentation before meeting the intense heat of our stone deck oven.
            </p>

            {/* Quote attribution block */}
            <div className="pt-6 border-t border-white/10 flex items-center space-x-4">
              <div className="h-12 w-12 rounded-full overflow-hidden border border-[#8B5E3C]/40 bg-[#181818]">
                <img
                  src={config.imagery.storySecondary}
                  alt="Founder portrait"
                  className="h-full w-full object-cover filter grayscale contrast-125"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="block font-serif-luxury text-lg text-[#F5F2ED]">
                  The Roasting & Hearth Guild
                </span>
                <span className="block text-[11px] font-sans-clean tracking-widest text-[#8B5E3C] uppercase">
                  {config.brand.name} · {config.contact.address.city}
                </span>
              </div>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative group overflow-hidden" data-cursor="view" data-cursor-text="SPACE">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#181818] shadow-2xl">
                <img
                  src={config.imagery.storyMain}
                  alt="Ember & Oak interior space and roastery"
                  className="h-full w-full object-cover filter brightness-[0.88] contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Editorial Caption Tag */}
              <div className="mt-4 flex items-center justify-between text-xs font-sans-clean tracking-widest text-[#A39F99] uppercase">
                <span>[ ARCHIVE // 2024 ]</span>
                <span className="text-[#8B5E3C]">CHARRED TEAK & RAW BRASS</span>
              </div>
            </div>
          </div>

        </div>

        {/* Oversized Numbers Metric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-white/10">
          {config.storyStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col justify-between p-6 bg-[#181818] border border-white/5 rounded-none"
            >
              <div>
                <span className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-[#8B5E3C] font-light tracking-tight block">
                  {stat.value}
                </span>
                <span className="mt-3 block text-[11px] font-sans-clean font-semibold tracking-[0.25em] text-[#F5F2ED] uppercase">
                  {stat.label}
                </span>
              </div>
              <p className="mt-4 text-xs text-[#A39F99] font-sans-clean font-light leading-relaxed">
                {stat.sublabel}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
