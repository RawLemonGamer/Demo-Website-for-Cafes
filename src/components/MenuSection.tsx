import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Flame, Coffee, Utensils } from 'lucide-react';
import { CafeConfig, MenuItem } from '../types';

interface MenuSectionProps {
  config: CafeConfig;
  onOpenReservation: () => void;
}

export default function MenuSection({ config, onOpenReservation }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuItem['category']>('coffee');
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const filteredItems = config.menuItems.filter(
    (item) => item.category === activeCategory
  );

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const getCategoryIcon = (category: MenuItem['category']) => {
    switch (category) {
      case 'coffee':
        return <Coffee className="w-3.5 h-3.5" />;
      case 'breakfast':
        return <Utensils className="w-3.5 h-3.5" />;
      case 'bakes':
        return <Flame className="w-3.5 h-3.5" />;
      case 'desserts':
        return <Sparkles className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section
      id="menu"
      onMouseMove={handleMouseMove}
      className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-16 bg-[#0C0C0C] overflow-hidden"
    >
      {/* Floating Hover Image Preview that follows the cursor on desktop */}
      <AnimatePresence>
        {hoveredItem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 0,
              x: mousePos.x + 24,
              y: mousePos.y - 120,
            }}
            exit={{ opacity: 0, scale: 0.8, rotate: 2 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed pointer-events-none z-50 hidden lg:block w-64 h-64 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)] border border-[#8B5E3C]/50"
          >
            <img
              src={hoveredItem.image}
              alt={hoveredItem.name}
              className="w-full h-full object-cover filter brightness-[0.95]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <span className="text-[10px] font-sans-clean font-semibold tracking-widest text-[#8B5E3C] uppercase block">
                {hoveredItem.badge || hoveredItem.category}
              </span>
              <p className="font-serif-luxury text-base text-[#F5F2ED] truncate">
                {hoveredItem.name}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-16">
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>03</span>
            <span>·</span>
            <span>SEASONAL SELECTION</span>
          </div>
          <span className="text-xs font-sans-clean tracking-widest text-[#A39F99] uppercase hidden sm:inline">
            ALL PRICES INCLUSIVE OF TAXES
          </span>
        </div>

        {/* Title and Category Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <span className="block text-xs font-sans-clean font-medium tracking-[0.4em] text-[#A39F99] uppercase mb-3">
              CURATED WITH SLOW REVERENCE
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-light text-[#F5F2ED] tracking-tight leading-none">
              MADE TO <span className="italic text-[#8B5E3C]">LINGER OVER.</span>
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 sm:gap-3 p-1.5 rounded-full bg-[#181818] border border-white/10 self-start lg:self-auto">
            {config.menuCategories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  data-cursor="button"
                  className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-sans-clean font-medium tracking-[0.2em] transition-all duration-300 relative ${
                    isActive
                      ? 'text-[#0C0C0C] font-semibold'
                      : 'text-[#A39F99] hover:text-[#F5F2ED]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryBg"
                      className="absolute inset-0 rounded-full bg-[#8B5E3C] shadow-[0_2px_12px_rgba(139,94,60,0.4)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{getCategoryIcon(category.id)}</span>
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items List - High End Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => setHoveredItem(null)}
              data-cursor="taste"
              data-cursor-text={item.formattedPrice}
              className="group relative flex flex-col justify-between py-3 border-b border-white/10 hover:border-[#8B5E3C]/60 transition-colors duration-300"
            >
              {/* Item Top Row: Name, Dotted Line, Price */}
              <div className="flex items-baseline justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#F5F2ED] group-hover:text-[#8B5E3C] transition-colors duration-300 tracking-wide">
                    {item.name}
                  </h3>
                  {item.badge && (
                    <span className="text-[9px] font-sans-clean font-semibold tracking-[0.2em] uppercase px-2 py-0.5 rounded-full bg-[#8B5E3C]/15 text-[#8B5E3C] border border-[#8B5E3C]/30">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Animated Price */}
                <div className="font-serif-luxury text-xl sm:text-2xl text-[#8B5E3C] font-light tracking-wider whitespace-nowrap group-hover:scale-105 transition-transform duration-300">
                  {item.formattedPrice}
                </div>
              </div>

              {/* Description and Notes */}
              <p className="mt-2 text-xs sm:text-sm text-[#A39F99] font-sans-clean font-light leading-relaxed max-w-lg group-hover:text-[#E8D5C4] transition-colors">
                {item.description}
              </p>

              {item.originNotes && (
                <span className="mt-1 text-[10px] font-sans-clean tracking-widest text-[#7C7771] uppercase">
                  {item.originNotes}
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Menu Notice & Table CTA */}
        <div className="mt-16 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-[#A39F99] font-sans-clean max-w-md text-center sm:text-left">
            We happily accommodate oat, almond, and lactose-free dairy upon request. Please inform our baristas of any allergies before ordering.
          </p>

          <button
            onClick={onOpenReservation}
            data-cursor="button"
            className="inline-flex items-center space-x-3 bg-transparent border border-[#8B5E3C] hover:bg-[#8B5E3C] text-[#8B5E3C] hover:text-[#0C0C0C] px-8 py-3.5 rounded-full font-sans-clean font-semibold tracking-[0.25em] text-xs transition-all duration-300"
          >
            <span>JOIN US FOR COFFEE</span>
          </button>
        </div>
      </div>
    </section>
  );
}
