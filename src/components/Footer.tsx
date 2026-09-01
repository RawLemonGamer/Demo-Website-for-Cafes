import { ArrowUp, Instagram, Mail, Phone, MapPin, Compass, Lock } from 'lucide-react';
import { CafeConfig } from '../types';

interface FooterProps {
  config: CafeConfig;
  onOpenReservation: () => void;
  onOpenAdmin?: () => void;
}

export default function Footer({ config, onOpenReservation, onOpenAdmin }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'RITUALS', href: '#rituals' },
    { name: 'MENU', href: '#menu' },
    { name: 'STORY', href: '#story' },
    { name: 'ATMOSPHERE', href: '#atmosphere' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'LOCATION', href: '#visit' },
  ];

  return (
    <footer className="relative bg-[#0C0C0C] text-[#F5F2ED] pt-24 pb-12 px-6 sm:px-12 md:px-16 border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        
        {/* Top Footer Row: Grand Brand Statement & Back to Top */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 border-b border-white/10">
          <div>
            <span className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-light tracking-[0.08em] text-[#F5F2ED] block">
              {config.brand.name}
            </span>
            <p className="font-serif-luxury italic text-xl sm:text-2xl text-[#A39F99] mt-2">
              {config.brand.tagline}
            </p>
          </div>

          <button
            onClick={scrollToTop}
            data-cursor="button"
            className="group flex items-center space-x-3 text-xs font-sans-clean tracking-[0.25em] text-[#A39F99] hover:text-[#8B5E3C] uppercase transition-colors self-start md:self-auto"
          >
            <span>BACK TO APEX</span>
            <span className="p-2 rounded-full border border-white/10 group-hover:border-[#8B5E3C] group-hover:bg-[#8B5E3C] group-hover:text-[#0C0C0C] transition-all duration-300">
              <ArrowUp className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Middle Footer Grid: 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 py-16 border-b border-white/10 text-xs font-sans-clean">
          
          {/* Col 1: Navigation (4 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#8B5E3C] uppercase block">
              INDEX
            </span>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#A39F99] hover:text-[#F5F2ED] transition-colors tracking-widest uppercase"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Timings & Hospitality (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#8B5E3C] uppercase block">
              SERVICE HOURS
            </span>
            <div className="space-y-2 text-[#A39F99]">
              <p className="text-[#F5F2ED] font-medium">{config.contact.hours.days}</p>
              <p>{config.contact.hours.time}</p>
              <p className="text-[11px] text-[#706B66]">{config.contact.hours.kitchenClose}</p>
            </div>
            <div className="pt-2">
              <button
                onClick={onOpenReservation}
                className="text-xs font-semibold text-[#8B5E3C] hover:text-[#F5F2ED] tracking-widest uppercase transition-colors"
              >
                BOOK A SEAT →
              </button>
            </div>
          </div>

          {/* Col 3: Address & Contacts (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#8B5E3C] uppercase block">
              LOCATION
            </span>
            <div className="space-y-1 text-[#A39F99]">
              <p className="text-[#F5F2ED]">{config.contact.address.line1}</p>
              <p>{config.contact.address.city}, {config.contact.address.state} — {config.contact.address.pincode}</p>
              <p className="pt-2">{config.contact.phone}</p>
              <p>{config.contact.email}</p>
            </div>
          </div>

          {/* Col 4: Newsletter / Secret Tastings (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#8B5E3C] uppercase block">
              SEASONAL DISPATCHES
            </span>
            <p className="text-[#A39F99] leading-relaxed text-[11px]">
              Receive invites to our private cupping sessions and nocturnal roast releases.
            </p>
            <div className="flex items-center border-b border-white/20 pb-1 focus-within:border-[#8B5E3C] transition-colors">
              <input
                type="email"
                placeholder="Enter email address"
                className="bg-transparent text-xs text-[#F5F2ED] placeholder-[#706B66] focus:outline-none w-full"
              />
              <button
                type="button"
                className="text-[10px] font-semibold tracking-widest text-[#8B5E3C] uppercase shrink-0"
              >
                JOIN
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Minimal Copyright & Watermark */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans-clean text-[#706B66]">
          <div>
            © {new Date().getFullYear()} {config.brand.name}. Crafted with slow intention in {config.contact.address.city}, India.
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] tracking-widest uppercase">
            <a
              href={config.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#8B5E3C] transition-colors"
            >
              INSTAGRAM
            </a>
            <span className="text-white/20">·</span>
            <span>DIRECT TRADE SPECIALTY ROAST</span>
            {onOpenAdmin && (
              <>
                <span className="text-white/20">·</span>
                <button
                  onClick={onOpenAdmin}
                  className="text-white/40 hover:text-[#8B5E3C] font-mono text-[10px] tracking-widest uppercase transition-colors flex items-center space-x-1 group"
                  title="Owner & Staff Secure Management Console"
                >
                  <Lock className="w-2.5 h-2.5 text-white/30 group-hover:text-[#8B5E3C] transition-colors" />
                  <span>OWNER PORTAL</span>
                </button>
              </>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
}
