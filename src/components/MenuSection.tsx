import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Flame, Coffee, Utensils, X, ArrowUpRight, MessageCircle, FileText, Printer } from 'lucide-react';
import { CafeConfig, MenuItem } from '../types';
import DeliveryPartners from './DeliveryPartners';

interface MenuSectionProps {
  config: CafeConfig;
  onOpenReservation: () => void;
}

export default function MenuSection({ config, onOpenReservation }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuItem['category']>('coffee');
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const [selectedMobileItem, setSelectedMobileItem] = useState<MenuItem | null>(null);
  const [isFullMenuOpen, setIsFullMenuOpen] = useState(false);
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
      case 'specials':
        return <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />;
    }
  };

  return (
    <section
      id="menu"
      onMouseMove={handleMouseMove}
      className="relative py-24 sm:py-36 px-4 sm:px-12 md:px-16 bg-[#0C0C0C] overflow-hidden"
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
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-12 sm:mb-16">
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>03</span>
            <span>·</span>
            <span>SEASONAL SELECTION</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-xs font-sans-clean tracking-widest text-[#A39F99] uppercase hidden sm:inline">
              ALL PRICES INCLUSIVE OF TAXES
            </span>
            <button
              onClick={() => setIsFullMenuOpen(true)}
              className="inline-flex items-center space-x-1.5 text-xs font-sans-clean font-semibold tracking-wider text-[#8B5E3C] hover:text-[#D4AF37] uppercase transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Full Menu Overview</span>
            </button>
          </div>
        </div>

        {/* Title and Category Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <span className="block text-xs font-sans-clean font-medium tracking-[0.4em] text-[#A39F99] uppercase mb-3">
              CURATED WITH SLOW REVERENCE
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-light text-[#F5F2ED] tracking-tight leading-tight">
              MADE TO <span className="italic text-[#8B5E3C]">LINGER OVER.</span>
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="w-full lg:w-auto overflow-x-auto no-scrollbar py-1">
            <div className="inline-flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full bg-[#181818] border border-white/10 shadow-lg">
              {config.menuCategories.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    data-cursor="button"
                    className={`flex items-center space-x-1.5 sm:space-x-2 px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-sans-clean font-medium tracking-wider transition-all duration-300 relative whitespace-nowrap active:scale-95 ${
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
                    <span className="relative z-10 uppercase">{category.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Menu Items List - High End Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 sm:gap-y-10">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => setSelectedMobileItem(item)}
              data-cursor="taste"
              data-cursor-text={item.formattedPrice}
              className="group relative flex flex-col justify-between py-3 border-b border-white/10 hover:border-[#8B5E3C]/60 transition-colors duration-300 cursor-pointer active:bg-white/[0.02] sm:active:bg-transparent rounded-lg sm:rounded-none px-2 sm:px-0"
            >
              {/* Item Top Row: Name, Dotted Line, Price */}
              <div className="flex items-baseline justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <h3 className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-[#F5F2ED] group-hover:text-[#8B5E3C] transition-colors duration-300 tracking-wide">
                    {item.name}
                  </h3>
                  {item.badge && (
                    <span className="text-[9px] font-sans-clean font-semibold tracking-[0.2em] uppercase px-2 py-0.5 rounded-full bg-[#8B5E3C]/15 text-[#8B5E3C] border border-[#8B5E3C]/30 shrink-0">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Animated Price */}
                <div className="font-serif-luxury text-lg sm:text-2xl text-[#8B5E3C] font-light tracking-wider whitespace-nowrap group-hover:scale-105 transition-transform duration-300 shrink-0">
                  {item.formattedPrice}
                </div>
              </div>

              {/* Description and Notes */}
              <p className="mt-2 text-xs sm:text-sm text-[#A39F99] font-sans-clean font-light leading-relaxed max-w-lg group-hover:text-[#E8D5C4] transition-colors">
                {item.description}
              </p>

              <div className="mt-2 flex items-center justify-between">
                {item.originNotes ? (
                  <span className="text-[10px] font-sans-clean tracking-widest text-[#7C7771] uppercase">
                    {item.originNotes}
                  </span>
                ) : <span />}

                {/* Mobile tap hint */}
                <span className="text-[10px] font-sans-clean text-[#8B5E3C] tracking-wider uppercase inline-flex sm:hidden items-center space-x-1">
                  <span>View Details</span>
                  <ArrowUpRight className="w-2.5 h-2.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu CTA Banner */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between p-6 rounded-2xl bg-[#141414] border border-white/10 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-[#8B5E3C]/15 border border-[#8B5E3C]/30 text-[#8B5E3C]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-lg sm:text-xl text-[#F5F2ED]">
                Looking for the full seasonal catalog?
              </h4>
              <p className="text-xs text-[#A39F99] font-sans-clean">
                Browse our entire selection of espresso, pour-overs, sourdough tartines, fresh deck-oven bakes, and confectionery.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsFullMenuOpen(true)}
            data-cursor="button"
            className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#8B5E3C] hover:bg-[#8B5E3C] text-[#8B5E3C] hover:text-[#0C0C0C] text-xs font-sans-clean font-bold tracking-widest uppercase transition-all duration-300 shrink-0"
          >
            VIEW FULL MENU
          </button>
        </div>

        {/* Delivery Partners Order Online Banner */}
        <div className="mt-10">
          <DeliveryPartners config={config} variant="banner" />
        </div>

        {/* Bottom Menu Notice & Table CTA */}
        <div className="mt-12 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-[#A39F99] font-sans-clean max-w-md text-center sm:text-left">
            We happily accommodate oat, almond, and lactose-free dairy upon request. Please inform our baristas of any allergies before ordering.
          </p>

          <button
            onClick={onOpenReservation}
            data-cursor="button"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] px-8 py-4 rounded-full font-sans-clean font-bold tracking-[0.2em] text-xs transition-all duration-300 shadow-lg active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>BOOK A SEAT ON WHATSAPP</span>
          </button>
        </div>
      </div>

      {/* Mobile Dish Preview Modal / Interactive Drawer */}
      <AnimatePresence>
        {selectedMobileItem && (
          <div 
            className="fixed inset-0 z-[99998] flex items-end sm:items-center justify-center p-0 sm:p-6"
            data-lenis-prevent="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMobileItem(null)}
              className="fixed inset-0 bg-[#0C0C0C]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              data-lenis-prevent="true"
              className="relative z-10 w-full sm:max-w-md bg-[#181818] border-t sm:border border-white/15 rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl max-h-[85vh] flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C0C0C] shrink-0">
                <img
                  src={selectedMobileItem.image}
                  alt={selectedMobileItem.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedMobileItem(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-[#0C0C0C]/70 text-[#F5F2ED] hover:text-[#8B5E3C] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                {selectedMobileItem.badge && (
                  <span className="absolute bottom-4 left-4 text-[10px] font-sans-clean font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full bg-[#8B5E3C] text-[#0C0C0C]">
                    {selectedMobileItem.badge}
                  </span>
                )}
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif-luxury text-2xl text-[#F5F2ED]">
                    {selectedMobileItem.name}
                  </h3>
                  <span className="font-serif-luxury text-2xl text-[#8B5E3C]">
                    {selectedMobileItem.formattedPrice}
                  </span>
                </div>

                <p className="text-sm text-[#A39F99] font-sans-clean font-light leading-relaxed">
                  {selectedMobileItem.description}
                </p>

                {selectedMobileItem.originNotes && (
                  <div className="pt-2 border-t border-white/10 text-xs text-[#8B5E3C] font-mono">
                    {selectedMobileItem.originNotes}
                  </div>
                )}

                <div className="pt-4 flex gap-3">
                  <button
                    onClick={() => {
                      setSelectedMobileItem(null);
                      onOpenReservation();
                    }}
                    className="flex-1 py-3 text-center bg-[#8B5E3C] text-[#0C0C0C] font-sans-clean font-bold tracking-widest text-xs rounded-full"
                  >
                    RESERVE A SEAT
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Full Menu Modal (Curated catalog for sales demo) */}
      <AnimatePresence>
        {isFullMenuOpen && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-8" data-lenis-prevent="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFullMenuOpen(false)}
              className="fixed inset-0 bg-[#0C0C0C]/90 backdrop-blur-xl"
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-[#121212] border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#F5F2ED]"
            >
              {/* Modal Header */}
              <div className="p-6 sm:p-8 border-b border-white/10 flex items-center justify-between shrink-0">
                <div>
                  <span className="text-[10px] font-sans-clean font-semibold tracking-[0.3em] text-[#8B5E3C] uppercase block mb-1">
                    {config.brand.name} · COMPLETE CATALOG
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl">
                    Seasonal Gastronomy & Roasts
                  </h3>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => window.print()}
                    className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-2 rounded-full border border-white/10 text-xs font-sans-clean text-[#A39F99] hover:text-[#F5F2ED] transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Menu</span>
                  </button>
                  <button
                    onClick={() => setIsFullMenuOpen(false)}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#A39F99] hover:text-[#F5F2ED] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body: Organized by Category */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-12">
                {config.menuCategories.map((cat) => {
                  const items = config.menuItems.filter((i) => i.category === cat.id);
                  if (items.length === 0) return null;

                  return (
                    <div key={cat.id} className="space-y-6">
                      <div className="flex items-baseline justify-between border-b border-[#8B5E3C]/30 pb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-[#8B5E3C]">{getCategoryIcon(cat.id)}</span>
                          <h4 className="font-serif-luxury text-2xl text-[#F5F2ED] tracking-wide uppercase">
                            {cat.label}
                          </h4>
                        </div>
                        <span className="text-xs font-sans-clean text-[#A39F99]">
                          {cat.countNote}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                        {items.map((item) => (
                          <div key={item.id} className="flex flex-col justify-between py-2 border-b border-white/5">
                            <div className="flex items-baseline justify-between gap-4">
                              <div className="flex items-center space-x-2">
                                <span className="font-serif-luxury text-lg text-[#F5F2ED]">
                                  {item.name}
                                </span>
                                {item.badge && (
                                  <span className="text-[8px] font-sans-clean uppercase px-1.5 py-0.5 rounded bg-[#8B5E3C]/20 text-[#8B5E3C]">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <span className="font-serif-luxury text-base text-[#8B5E3C]">
                                {item.formattedPrice}
                              </span>
                            </div>
                            <p className="text-xs text-[#A39F99] font-sans-clean mt-1">
                              {item.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-white/10 bg-[#161616] flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
                <p className="text-xs text-[#A39F99] font-sans-clean">
                  All items prepared daily in house. Vegetarian, vegan, and gluten-sensitive selections available.
                </p>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <DeliveryPartners config={config} variant="pills" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
