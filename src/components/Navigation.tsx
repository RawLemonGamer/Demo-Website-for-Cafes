import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Phone, Clock } from 'lucide-react';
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
      const sections = ['hero', 'intro', 'rituals', 'menu', 'featured', 'story', 'atmosphere', 'gallery', 'visit'];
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
    { name: 'RITUALS', href: '#rituals' },
    { name: 'MENU', href: '#menu' },
    { name: 'STORY', href: '#story' },
    { name: 'ATMOSPHERE', href: '#atmosphere' },
    { name: 'GALLERY', href: '#gallery' },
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
            ? 'py-3.5 sm:py-4 px-4 sm:px-8'
            : 'py-6 sm:py-8 px-6 sm:px-12'
        }`}
      >
        <nav
          className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-500 rounded-full ${
            isScrolled
              ? 'bg-[#121212]/90 backdrop-blur-xl border border-white/10 px-6 sm:px-8 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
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
            <span className="text-[9px] font-sans-clean font-medium tracking-[0.3em] text-[#A39F99] uppercase -mt-1 group-hover:text-[#F5F2ED] transition-colors">
              {config.contact.address.city} · {config.contact.address.state}
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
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
            <div className="hidden lg:flex items-center">
              <DeliveryPartners config={config} variant="pills" />
            </div>

            <button
              onClick={onOpenReservation}
              data-cursor="button"
              className="hidden sm:inline-flex items-center justify-center space-x-2 text-[11px] font-sans-clean font-semibold tracking-[0.25em] text-[#0C0C0C] bg-[#8B5E3C] hover:bg-[#A6734B] transition-all duration-300 px-5 py-2.5 rounded-full shadow-[0_4px_16px_rgba(139,94,60,0.3)] hover:shadow-[0_6px_24px_rgba(139,94,60,0.5)] active:scale-95"
            >
              <span>BOOK A SEAT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#F5F2ED] hover:text-[#8B5E3C] transition-colors focus:outline-none"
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

      {/* Mobile Fullscreen Editorial Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0C0C0C] text-[#F5F2ED] flex flex-col justify-between p-8 pt-28 md:hidden"
          >
            {/* Nav list */}
            <div className="flex flex-col space-y-5">
              <span className="text-[10px] font-sans-clean tracking-[0.3em] text-[#8B5E3C] uppercase">
                INDEX · NAVIGATION
              </span>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.06 + 0.1, duration: 0.4 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="group flex items-baseline justify-between border-b border-white/10 pb-2.5"
                >
                  <span className="font-serif-luxury text-2xl sm:text-3xl tracking-wider text-[#F5F2ED] group-hover:text-[#8B5E3C] transition-colors">
                    {link.name}
                  </span>
                  <span className="font-mono text-xs text-[#A39F99] group-hover:text-[#8B5E3C]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Mobile Footer Info & Partners */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full py-4 text-center bg-[#8B5E3C] text-[#0C0C0C] font-sans-clean font-semibold tracking-[0.25em] text-xs rounded-full shadow-lg active:scale-95"
              >
                BOOK A SEAT (WHATSAPP)
              </button>

              <div className="flex flex-col space-y-2">
                <span className="text-[10px] font-sans-clean font-semibold tracking-widest text-[#A39F99] uppercase">
                  ORDER HOME DELIVERY:
                </span>
                <DeliveryPartners config={config} variant="pills" />
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs text-[#A39F99] font-sans-clean pt-1">
                <div className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-[#8B5E3C]" />
                  <span>{config.contact.hours.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-[#8B5E3C]" />
                  <span>{config.contact.phone}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
