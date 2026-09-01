import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Utensils } from 'lucide-react';
import { CafeConfig } from '../types';

interface FinalCTAProps {
  config: CafeConfig;
  onOpenReservation: () => void;
}

export default function FinalCTA({ config, onOpenReservation }: FinalCTAProps) {
  return (
    <section className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden bg-[#0C0C0C] px-6 sm:px-12 md:px-16 py-28 text-center">
      {/* Background Cinematic Image with ambient lighting and slow zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1.05 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full relative"
        >
          <img
            src={config.imagery.finalCta}
            alt="Warm evening dining atmosphere at Ember and Oak"
            className="h-full w-full object-cover filter brightness-[0.32] contrast-[1.15]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Cinematic Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/40 to-[#0C0C0C]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0C0C0C]/50 to-[#0C0C0C]/95" />
        <div className="absolute inset-0 bg-grain opacity-40 mix-blend-overlay" />
      </div>

      {/* Centerpiece Content */}
      <div className="relative z-10 mx-auto max-w-4xl flex flex-col items-center">
        {/* Tiny Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.4em] text-[#8B5E3C] uppercase mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>JOIN OUR INTIMATE TABLE</span>
        </motion.div>

        {/* Huge Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif-luxury text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-[#F5F2ED] tracking-tight leading-[0.96]"
        >
          YOUR TABLE <br />
          <span className="italic font-serif-luxury text-[#8B5E3C]">IS WAITING.</span>
        </motion.h2>

        {/* Small Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 text-sm sm:text-base md:text-lg text-[#F5F2ED]/85 font-sans-clean font-light max-w-xl leading-relaxed"
        >
          Step out of the rush. Let us pull a double shot of Ethiopian Yirgacheffe, slide a warm cardamom knot onto your plate, and give you the space to stay awhile.
        </motion.p>

        {/* Interactive Big CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={onOpenReservation}
            data-cursor="button"
            className="group flex items-center space-x-3 bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] px-10 py-5 rounded-full font-sans-clean font-semibold tracking-[0.25em] text-xs transition-all duration-300 shadow-[0_8px_32px_rgba(139,94,60,0.4)] hover:shadow-[0_12px_48px_rgba(139,94,60,0.6)] active:scale-95"
          >
            <span>PLAN YOUR VISIT</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <a
            href={`tel:${config.contact.phone}`}
            data-cursor="button"
            className="flex items-center space-x-2 border border-white/20 hover:border-[#8B5E3C] hover:bg-[#8B5E3C]/10 text-[#F5F2ED] px-8 py-5 rounded-full font-sans-clean font-medium tracking-[0.2em] text-xs transition-all duration-300"
          >
            <span>CALL HOST STAND</span>
          </a>
        </motion.div>

        {/* Micro Guarantee Note */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 text-[11px] font-sans-clean tracking-widest text-[#A39F99] uppercase"
        >
          Walk-ins warmly welcomed at all hours · Reservations recommended for parties of 4+
        </motion.span>
      </div>
    </section>
  );
}
