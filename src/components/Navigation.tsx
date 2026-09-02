import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Phone, Clock, Navigation as NavIcon, Star } from 'lucide-react';
import { CafeConfig } from '../types';
import DeliveryPartners from './DeliveryPartners';

interface NavigationProps {
  config: CafeConfig;
  onOpenReservation: () => void;
}

export default function Navigation({ config, onOpenReservation }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Detect active section for indicator
      const sections = ['hero', 'intro', 'rituals', 'menu', 'featured', 'story', 'atmosphere', 'gallery', 'reviews', 'visit'];
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'ABOUT', href: '#story' },
    { name: 'MENU', href: '#menu' },
    { name: 'ATMOSPHERE', href: '#atmosphere' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'REVIEWS', href: '#reviews' },
    { name: 'VISIT', href: '#visit' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 sm:py-3.5 px-4 sm:px-8'
            : 'py-5 sm:py-7 px-6 sm:px-12'
        }`}
      >
        <nav
          className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-500 rounded-full ${
            isScrolled
              ? 'bg-[#121212]/92 backdrop-blur-xl border border-white/10 px-5 sm:px-7 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
              : 'bg-transparent px-2 py-1'
          }`}
        >
          {/* Logo / Brand Name */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex flex-col items-start"
            data-cursor="button"
          >
            <span className="font-serif-luxury text-xl sm:text-2xl tracking-[0.14em] font-light text-[#F5F2ED] group-hover:text-[#8B5E3C] transition-colors duration-300">
              {config.brand.name}
            </span>
            <span className="text-[9px] font-sans-clean font-medium tracking-[0.3em] text-[#A39F99] uppercase -mt-0.5 group-hover:text-[#F5F2ED] transition-colors">
              {config.contact.address.city} · {config.contact.address.state}
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-7 xl:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`text-[11px] font-sans-clean font-medium tracking-[0.25em] transition-all duration-300 relative py-1 ${
                  activeSection === link.href.substring(1)
                    ? 'text-[#8B5E3C]'
                    : 'text-[#F5F2ED]/75 hover:text-[#F5F2ED]'
                }`}
                data-cursor="hover"
              >
                {link.name}
                {activeSection === link.href.substring(1) && (
                  <motion.span
                    layoutId="navUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#8B5E3C]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Delivery Partner Quick Pills */}
            <div className="hidden xl:flex items-center">
              <DeliveryPartners config={config} variant="pills" />
            </div>

            <button
              onClick={onOpenReservation}
              data-cursor="button"
              className="hidden sm:inline-flex items-center justify-center space-x-2 text-[11px] font-sans-clean font-semibold tracking-[0.2em] text-[#0C0C0C] bg-[#8B5E3C] hover:bg-[#A6734B] transition-all duration-300 px-5 py-2.5 rounded-full shadow-[0_4px_16px_rgba(139,94,60,0.3)] hover:shadow-[0_6px_24px_rgba(139,94,60,0.5)] active:scale-95"
            >
              <span>BOOK A TABLE</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#F5F2ED] hover:text-[#8B5E3C] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              data-cursor="button"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#8B5E3C]" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0C0C0C]/98 backdrop-blur-2xl text-[#F5F2ED] flex flex-col justify-between p-6 sm:p-8 pt-24 lg:hidden overflow-y-auto"
          >
            {/* Nav list */}
            <div className="flex flex-col space-y-3.5 my-auto">
              <span className="text-[10px] font-sans-clean tracking-[0.3em] text-[#8B5E3C] uppercase mb-1 block">
                EXPLORE · NAVIGATION
              </span>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 + 0.08, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="group flex items-baseline justify-between border-b border-white/10 pb-2"
                >
                  <span className="font-serif-luxury text-2xl tracking-wider text-[#F5F2ED] group-hover:text-[#8B5E3C] transition-colors">
                    {link.name}
                  </span>
                  <span className="font-mono text-xs text-[#7C7771] group-hover:text-[#8B5E3C]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Mobile Footer CTAs & Contact */}
            <div className="space-y-4 pt-6 border-t border-white/10 shrink-0">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="py-3.5 text-center bg-[#8B5E3C] text-[#0C0C0C] font-sans-clean font-bold tracking-[0.15em] text-xs rounded-full shadow-lg active:scale-95"
                >
                  BOOK TABLE
                </button>
                <a
                  href={config.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 text-center bg-white/5 border border-white/15 text-[#F5F2ED] font-sans-clean font-semibold tracking-[0.15em] text-xs rounded-full flex items-center justify-center space-x-1.5"
                >
                  <NavIcon className="w-3.5 h-3.5 text-[#8B5E3C]" />
                  <span>DIRECTIONS</span>
                </a>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[10px] font-sans-clean tracking-wider text-[#A39F99] uppercase">
                  ORDER ONLINE:
                </span>
                <DeliveryPartners config={config} variant="pills" />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-[#A39F99] font-sans-clean pt-1 border-t border-white/5">
                <div className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-[#8B5E3C]" />
                  <span className="text-[11px] truncate">{config.contact.hours.time}</span>
                </div>
                <a
                  href={`tel:${config.contact.phone}`}
                  className="flex items-center space-x-2 text-[#F5F2ED] hover:text-[#8B5E3C] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#8B5E3C]" />
                  <span className="text-[11px] font-mono">{config.contact.phone}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
