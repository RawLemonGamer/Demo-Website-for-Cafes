import { motion, Variants } from 'motion/react';
import { CafeConfig } from '../types';

interface BrandIntroProps {
  config: CafeConfig;
}

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const headlineVariants: Variants = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.95,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const imageRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const pillarContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const pillarItemVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function BrandIntro({ config }: BrandIntroProps) {
  return (
    <section id="intro" className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-16 bg-[#0C0C0C] overflow-hidden">
      {/* Subtle ambient light gradient in background */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#8B5E3C]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-[#8B5E3C]/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section Number & Category */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between border-b border-white/10 pb-6 mb-16"
        >
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>01</span>
            <span>·</span>
            <span>PHILOSOPHY & SPACE</span>
          </div>
          <span className="font-serif-luxury italic text-sm text-[#A39F99]">
            {config.contact.address.city} · {config.contact.address.state}
          </span>
        </motion.div>

        {/* Large Editorial Headline with staggered entrance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-16 md:mb-24"
        >
          <motion.span
            variants={fadeUpVariants}
            className="block text-xs font-sans-clean font-medium tracking-[0.4em] text-[#A39F99] uppercase mb-4"
          >
            THE ARCHITECTURE OF UNHURRIED LIVING
          </motion.span>
          <motion.h2
            variants={headlineVariants}
            className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#F5F2ED] tracking-tight leading-[1.02] max-w-5xl"
          >
            NOT JUST A PLACE <br className="hidden sm:inline" />
            <span className="italic font-serif-luxury text-[#8B5E3C]">FOR COFFEE.</span>
          </motion.h2>
        </motion.div>

        {/* Asymmetric Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Quote & Short Brand Story */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-70px' }}
            className="lg:col-span-5 flex flex-col justify-between space-y-12"
          >
            <div className="space-y-6">
              <motion.blockquote
                variants={fadeUpVariants}
                className="font-serif-luxury italic text-2xl sm:text-3xl lg:text-4xl text-[#F5F2ED] font-light leading-snug border-l-2 border-[#8B5E3C] pl-6"
              >
                “Some places are designed to be visited. Others are designed to be stayed in.”
              </motion.blockquote>
              
              <motion.p
                variants={fadeUpVariants}
                className="text-sm sm:text-base text-[#A39F99] font-sans-clean font-light leading-relaxed pl-6"
              >
                {config.brand.shortBio ||
                  `We conceived ${config.brand.name} as a deliberate counterweight to the accelerated pace of the modern world. Every material in our space—from the charred oak banquettes to the hand-thrown stoneware cups—was chosen to encourage you to linger over a second pour-over and converse without glancing at the clock.`}
              </motion.p>
            </div>

            {/* Small Image with Editorial Caption */}
            <motion.div
              variants={imageRevealVariants}
              className="relative group overflow-hidden"
              data-cursor="view"
              data-cursor-text="CRAFT"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#121212] rounded-lg">
                <img
                  src={config.imagery.brandIntroSmall}
                  alt="Crafting pour over coffee"
                  className="h-full w-full object-cover filter brightness-[0.85] contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div
                variants={fadeUpVariants}
                className="mt-3 flex items-center justify-between text-[11px] font-sans-clean tracking-widest text-[#A39F99] uppercase"
              >
                <span>[ FIG. 01 — EXTRACTION ]</span>
                <span className="text-[#8B5E3C]">93.5°C STEEP</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Large Hero Image with Off-Center Overlay */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <motion.div
              variants={imageRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="relative group overflow-hidden"
              data-cursor="view"
              data-cursor-text="SPACE"
            >
              <div className="aspect-[4/5] sm:aspect-[16/11] w-full overflow-hidden bg-[#121212] rounded-lg">
                <img
                  src={config.imagery.brandIntroLarge}
                  alt="Atmospheric cafe architecture"
                  className="h-full w-full object-cover filter brightness-[0.9] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Editorial floating tag */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-6 right-6 bg-[#0C0C0C]/90 backdrop-blur-md border border-white/10 px-5 py-3 text-right rounded-sm shadow-xl"
              >
                <span className="block font-serif-luxury italic text-base text-[#F5F2ED]">
                  The Main Dining Solarium
                </span>
                <span className="block text-[10px] font-sans-clean font-medium tracking-[0.25em] text-[#8B5E3C] uppercase">
                  Reclaimed Teak & Fluted Glass
                </span>
              </motion.div>
            </motion.div>

            {/* Three Pillar Points with Staggered Entrance */}
            <motion.div
              variants={pillarContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/10"
            >
              <motion.div variants={pillarItemVariants} className="space-y-1">
                <span className="font-mono text-xs text-[#8B5E3C]">01 / MICRO-LOTS</span>
                <h4 className="font-serif-luxury text-lg text-[#F5F2ED]">Single Origin</h4>
                <p className="text-xs text-[#A39F99] font-sans-clean leading-relaxed">Ethically sourced directly from high-elevation estates.</p>
              </motion.div>

              <motion.div variants={pillarItemVariants} className="space-y-1">
                <span className="font-mono text-xs text-[#8B5E3C]">02 / FERMENT</span>
                <h4 className="font-serif-luxury text-lg text-[#F5F2ED]">Wild Sourdough</h4>
                <p className="text-xs text-[#A39F99] font-sans-clean leading-relaxed">48-hour slow proof with ancient grains and Normandy butter.</p>
              </motion.div>

              <motion.div variants={pillarItemVariants} className="space-y-1">
                <span className="font-mono text-xs text-[#8B5E3C]">03 / ACOUSTICS</span>
                <h4 className="font-serif-luxury text-lg text-[#F5F2ED]">Tuned Intimacy</h4>
                <p className="text-xs text-[#A39F99] font-sans-clean leading-relaxed">Soft acoustics crafted for unhurried conversation.</p>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

