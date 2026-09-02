import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, MapPin, Sparkles, MessageCircle, Navigation as NavIcon } from 'lucide-react';
import { CafeConfig } from '../types';
import DeliveryPartners from './DeliveryPartners';

interface HeroProps {
  config: CafeConfig;
  onOpenReservation: () => void;
}

export default function Hero({ config, onOpenReservation }: HeroProps) {
  const { scrollY } = useScroll();
  
  // Parallax offsets
  const imageY = useTransform(scrollY, [0, 800], [0, 160]);
  const imageScale = useTransform(scrollY, [0, 800], [1.05, 1.16]);
  const textY = useTransform(scrollY, [0, 600], [0, -70]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0.25]);

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToVisit = () => {
    const el = document.getElementById('visit');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0C0C0C] pt-28 sm:pt-32 pb-12 px-6 sm:px-12 md:px-16"
    >
      {/* Background cinematic photograph with parallax and vignette */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full relative"
        >
          <img
            src={config.imagery.hero}
            alt={config.brand.name}
            className="h-full w-full object-cover object-center filter brightness-[0.38] contrast-[1.14] saturate-[0.9]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Sophisticated gradient scrims for absolute legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/45 to-[#0C0C0C]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0C0C0C]/30 to-[#0C0C0C]/90" />
        
        {/* Subtle fine grain overlay */}
        <div className="absolute inset-0 bg-grain opacity-40 mix-blend-overlay" />
      </div>

      {/* Top Location & Open Status Indicator (WHERE + WHAT) */}
      <motion.div
        style={{ y: textY, opacity }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="relative z-10 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center space-x-3 text-xs tracking-[0.25em] text-[#A39F99] uppercase font-sans-clean">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B5E3C] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8B5E3C]"></span>
          </span>
          <span className="text-[#F5F2ED] font-medium">
            {config.contact.address.city}, {config.contact.address.state}
          </span>
          <span className="text-[#7C7771]">·</span>
          <span className="text-[#A39F99]">{config.contact.hours.time}</span>
        </div>

        <div className="flex items-center space-x-2 text-xs tracking-[0.25em] text-[#8B5E3C] uppercase font-cinzel">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{config.brand.subTagline || "Specialty Roastery & Artisanal Kitchen"}</span>
        </div>
      </motion.div>

      {/* Main Editorial Hero Composition */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 mx-auto my-auto w-full max-w-7xl py-8 sm:py-12"
      >
        {/* Overline: WHAT IT IS */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-4 flex items-center space-x-4"
        >
          <span className="h-[1px] w-10 bg-[#8B5E3C]" />
          <span className="text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            {config.brand.establishedYear} · INDEPENDENT SPECIALTY ROASTERY & HEARTH
          </span>
        </motion.div>

        {/* Grand Editorial Brand Headline */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-luxury text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.06em] font-light text-[#F5F2ED] leading-[0.95]"
          >
            {config.brand.name}
          </motion.h1>
        </div>

        {/* Split Editorial Tagline & Value Proposition (WHY VISIT) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-end"
        >
          <div className="md:col-span-7 lg:col-span-7">
            <h2 className="font-serif-luxury italic text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#E8D5C4] font-light leading-tight tracking-wide">
              {config.brand.tagline}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A39F99] max-w-xl font-sans-clean font-light leading-relaxed">
              {config.brand.whyVisit || config.brand.shortBio}
            </p>
          </div>

          {/* Primary & Secondary Conversion CTAs */}
          <div className="md:col-span-5 lg:col-span-5 flex flex-col items-stretch lg:items-end gap-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              {/* PRIMARY CTA: VIEW MENU (Visually Prominent) */}
              <button
                onClick={scrollToMenu}
                data-cursor="taste"
                data-cursor-text="MENU"
                className="group flex items-center justify-center space-x-2.5 bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] px-7 py-4 rounded-full font-sans-clean font-bold tracking-[0.2em] text-xs transition-all duration-300 shadow-[0_6px_24px_rgba(139,94,60,0.35)] hover:shadow-[0_8px_32px_rgba(139,94,60,0.55)] active:scale-95 whitespace-nowrap"
              >
                <span>VIEW MENU</span>
                <ArrowDown className="w-4 h-4 text-[#0C0C0C] transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>

              {/* SECONDARY CTA: GET DIRECTIONS / VISIT US */}
              <button
                onClick={scrollToVisit}
                data-cursor="button"
                className="group flex items-center justify-center space-x-2 border border-white/20 hover:border-[#8B5E3C] hover:bg-[#8B5E3C]/10 text-[#F5F2ED] px-6 py-4 rounded-full font-sans-clean font-medium tracking-[0.2em] text-xs transition-all duration-300 whitespace-nowrap"
              >
                <NavIcon className="w-3.5 h-3.5 text-[#8B5E3C]" />
                <span>GET DIRECTIONS</span>
              </button>
            </div>

            {/* Quick Secondary Reserve & Order Actions */}
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-3 pt-1">
              <button
                onClick={onOpenReservation}
                className="text-[11px] font-sans-clean tracking-wider text-[#A39F99] hover:text-[#F5F2ED] uppercase flex items-center space-x-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#8B5E3C]" />
                <span>Book a Table</span>
              </button>
              <span className="text-[#7C7771] text-xs">·</span>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-sans-clean tracking-wider text-[#7C7771] uppercase">
                  ORDER ONLINE:
                </span>
                <DeliveryPartners config={config} variant="pills" />
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Coordinates, Location Hint & Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-10 mx-auto w-full max-w-7xl flex items-center justify-between border-t border-white/10 pt-6 text-xs text-[#A39F99] font-sans-clean"
      >
        <div className="flex items-center space-x-3">
          <MapPin className="w-4 h-4 text-[#8B5E3C]" />
          <span className="tracking-[0.2em] uppercase text-[11px]">
            {config.contact.address.line1}, {config.contact.address.city}
          </span>
        </div>

        {/* Animated scroll down indicator */}
        <button
          onClick={scrollToMenu}
          className="group flex items-center space-x-3 text-xs tracking-[0.25em] text-[#A39F99] hover:text-[#F5F2ED] uppercase transition-colors"
          data-cursor="button"
        >
          <span className="hidden sm:inline">DISCOVER THE TASTE</span>
          <div className="flex flex-col items-center">
            <span className="h-7 w-[1px] bg-[#8B5E3C]/40 overflow-hidden relative">
              <motion.span
                animate={{ y: [0, 28, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 left-0 w-full h-3 bg-[#8B5E3C]"
              />
            </span>
          </div>
        </button>

        <div className="hidden sm:block text-right">
          <span className="tracking-[0.2em] uppercase text-[11px] text-[#8B5E3C]">
            MICRO-LOT ROASTERY
          </span>
        </div>
      </motion.div>
    </section>
  );
}
