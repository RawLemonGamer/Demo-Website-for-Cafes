import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Sparkles, Utensils, Star } from 'lucide-react';
import { CafeConfig } from '../types';

interface FeaturedDishProps {
  config: CafeConfig;
  onOpenReservation: () => void;
}

export default function FeaturedDish({ config, onOpenReservation }: FeaturedDishProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.0, 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      id="featured"
      ref={containerRef}
      className="relative min-h-[85vh] lg:min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0C0C0C] px-6 sm:px-12 md:px-16 py-24"
    >
      {/* Cinematic Full-bleed Background Image with zoom & parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="h-full w-full relative"
        >
          <img
            src={config.featuredDish.image}
            alt={config.featuredDish.name}
            className="h-full w-full object-cover filter brightness-[0.35] contrast-[1.15]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Ambient warmth gradient scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-transparent to-[#0C0C0C]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0C0C0C]/50 to-[#0C0C0C]/90" />
        <div className="absolute inset-0 bg-grain opacity-30 mix-blend-overlay" />
      </div>

      {/* Dramatic Editorial Centerpiece */}
      <div className="relative z-10 mx-auto max-w-4xl text-center flex flex-col items-center">
        {/* Overline Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#8B5E3C]/20 border border-[#8B5E3C]/40 text-[#8B5E3C] text-xs font-sans-clean font-semibold tracking-[0.3em] uppercase mb-6 shadow-[0_0_20px_rgba(139,94,60,0.25)]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{config.featuredDish.label}</span>
        </motion.div>

        {/* Grand Dish Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#F5F2ED] tracking-tight leading-[1.02]"
        >
          {config.featuredDish.name}
        </motion.h2>

        {/* Price callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 font-serif-luxury italic text-3xl sm:text-4xl text-[#8B5E3C]"
        >
          {config.featuredDish.formattedPrice}
        </motion.div>

        {/* Description & Sensory Notes */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 text-sm sm:text-base md:text-lg text-[#F5F2ED]/85 font-sans-clean font-light leading-relaxed max-w-2xl text-balance"
        >
          {config.featuredDish.description}
        </motion.p>

        {/* Pairing Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 flex items-center space-x-2 text-xs font-sans-clean tracking-widest text-[#A39F99] uppercase"
        >
          <span className="h-[1px] w-6 bg-[#8B5E3C]/50" />
          <span>{config.featuredDish.pairing}</span>
          <span className="h-[1px] w-6 bg-[#8B5E3C]/50" />
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10"
        >
          <button
            onClick={onOpenReservation}
            data-cursor="button"
            className="group flex items-center space-x-3 bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] px-8 py-4 rounded-full font-sans-clean font-semibold tracking-[0.25em] text-xs transition-all duration-300 shadow-[0_8px_30px_rgba(139,94,60,0.4)] hover:shadow-[0_10px_40px_rgba(139,94,60,0.6)] active:scale-95"
          >
            <span>RESERVE A TABLE & TASTE</span>
            <Utensils className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
