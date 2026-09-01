import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, SunDim, Moon, Clock, Sparkles } from 'lucide-react';
import { CafeConfig, AtmosphereMoment } from '../types';

interface AtmosphereSectionProps {
  config: CafeConfig;
}

export default function AtmosphereSection({ config }: AtmosphereSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeMoment = config.atmosphereMoments[activeIdx] || config.atmosphereMoments[0];

  const getMomentIcon = (period: string) => {
    if (period.includes('MORNING')) return <Sun className="w-4 h-4" />;
    if (period.includes('AFTERNOON')) return <SunDim className="w-4 h-4" />;
    return <Moon className="w-4 h-4" />;
  };

  return (
    <section
      id="atmosphere"
      className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-16 bg-[#121212] border-t border-b border-white/5 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-16">
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>05</span>
            <span>·</span>
            <span>DIURNAL CADENCE</span>
          </div>
          <div className="flex items-center space-x-2 text-xs font-sans-clean tracking-widest text-[#A39F99] uppercase">
            <Clock className="w-3.5 h-3.5 text-[#8B5E3C]" />
            <span>DAILY 08:00 — 23:00</span>
          </div>
        </div>

        {/* Section Heading and Interactive Time Selector */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 sm:gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="block text-xs font-sans-clean font-medium tracking-[0.4em] text-[#A39F99] uppercase mb-3">
              THREE CHAPTERS OF LIGHT & MOOD
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#F5F2ED] tracking-tight leading-none">
              A DAY AT <span className="italic text-[#8B5E3C]">{config.brand.name}.</span>
            </h2>
          </div>

          {/* Time Tabs - Horizontally scrollable on mobile & Full-Fit */}
          <div className="w-full xl:w-auto overflow-x-auto no-scrollbar py-1 max-w-full">
            <div className="flex items-center gap-1 sm:gap-2 p-1.5 rounded-full bg-[#181818] border border-white/10 w-max max-w-full">
              {config.atmosphereMoments.map((moment, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={moment.time}
                    onClick={() => setActiveIdx(idx)}
                    data-cursor="button"
                    className={`flex items-center space-x-1.5 sm:space-x-2 px-3.5 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-sans-clean font-medium tracking-[0.12em] sm:tracking-[0.18em] transition-all duration-300 relative whitespace-nowrap active:scale-95 ${
                      isActive
                        ? 'text-[#0C0C0C] font-semibold'
                        : 'text-[#A39F99] hover:text-[#F5F2ED]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeAtmosphereBg"
                        className="absolute inset-0 rounded-full bg-[#8B5E3C] shadow-[0_2px_12px_rgba(139,94,60,0.4)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{getMomentIcon(moment.period)}</span>
                    <span className="relative z-10 font-mono text-[10px] sm:text-[11px] opacity-90">{moment.time}</span>
                    <span className="relative z-10">{moment.period}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Chapter Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with AnimatePresence transition */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden bg-[#0C0C0C] shadow-2xl" data-cursor="view" data-cursor-text={activeMoment.period}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMoment.time}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeMoment.image}
                    alt={activeMoment.title}
                    className="h-full w-full object-cover filter brightness-[0.88] contrast-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/80 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Floating Atmosphere Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between pointer-events-none">
                <span className="px-3.5 py-1.5 bg-[#0C0C0C]/90 backdrop-blur-md border border-white/10 text-xs font-sans-clean font-medium tracking-widest text-[#8B5E3C] uppercase">
                  {activeMoment.badge}
                </span>
                <span className="px-3.5 py-1.5 bg-[#0C0C0C]/90 backdrop-blur-md border border-white/10 text-xs font-sans-clean font-medium tracking-widest text-[#A39F99] uppercase hidden sm:inline">
                  {activeMoment.ambientLight}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Moment details & Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMoment.time}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div>
                  <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.3em] text-[#8B5E3C] uppercase mb-2">
                    <span className="font-mono text-base">{activeMoment.time}</span>
                    <span>·</span>
                    <span>{activeMoment.period}</span>
                  </div>
                  <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#F5F2ED] font-light leading-tight">
                    {activeMoment.title}
                  </h3>
                </div>

                <p className="font-serif-luxury italic text-xl text-[#E8D5C4] leading-relaxed">
                  “{activeMoment.tagline}”
                </p>

                <p className="text-sm sm:text-base text-[#A39F99] font-sans-clean font-light leading-relaxed">
                  {activeMoment.description}
                </p>

                {/* Progress Indicators */}
                <div className="pt-4 flex items-center space-x-2">
                  {config.atmosphereMoments.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIdx(i)}
                      className={`h-1.5 transition-all duration-300 rounded-full ${
                        activeIdx === i ? 'w-10 bg-[#8B5E3C]' : 'w-2.5 bg-[#222222] hover:bg-[#A39F99]'
                      }`}
                      aria-label={`Go to atmosphere moment ${i + 1}`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
