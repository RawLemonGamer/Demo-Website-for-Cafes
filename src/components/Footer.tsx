import { ArrowUp, Instagram, Mail, Phone, MapPin, Compass, Download } from 'lucide-react';
import { CafeConfig } from '../types';

interface FooterProps {
  config: CafeConfig;
  onOpenReservation: () => void;
}

export default function Footer({ config, onOpenReservation }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'ABOUT', href: '#story' },
    { name: 'MENU', href: '#menu' },
    { name: 'ATMOSPHERE', href: '#atmosphere' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'REVIEWS', href: '#reviews' },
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
                BOOK A TABLE →
              </button>
            </div>
          </div>

          {/* Col 3: Address & Contacts (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#8B5E3C] uppercase block">
              LOCATION & CONTACT
            </span>
            <div className="space-y-1.5 text-[#A39F99]">
              <p className="text-[#F5F2ED]">{config.contact.address.line1}</p>
              <p>{config.contact.address.city}, {config.contact.address.state} {config.contact.address.pincode}</p>
              <div className="pt-2">
                <a
                  href={`tel:${config.contact.phone}`}
                  className="block text-[#F5F2ED] hover:text-[#8B5E3C] transition-colors"
                >
                  {config.contact.phone}
                </a>
                <a
                  href={`mailto:${config.contact.email}`}
                  className="block text-[#A39F99] hover:text-[#8B5E3C] transition-colors"
                >
                  {config.contact.email}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={config.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-semibold text-[#8B5E3C] hover:text-[#D4AF37] tracking-wider uppercase transition-colors"
                >
                  <span>GET DIRECTIONS →</span>
                </a>
              </div>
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
            © {new Date().getFullYear()} {config.brand.name}. Crafted with slow intention in {config.contact.address.city}, {config.contact.address.state}.
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] tracking-widest uppercase">
            <a
              href="/ember-and-oak-cafe-project.zip"
              download="ember-and-oak-cafe-project.zip"
              className="inline-flex items-center space-x-1.5 text-[#8B5E3C] hover:text-[#D4AF37] transition-colors font-semibold"
              title="Download full project source code ZIP"
            >
              <Download className="w-3.5 h-3.5" />
              <span>DOWNLOAD PROJECT ZIP</span>
            </a>
            <span className="text-white/20">·</span>
            <a
              href={config.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#8B5E3C] transition-colors"
            >
              INSTAGRAM
            </a>
            <span className="text-white/20">·</span>
            <a
              href={config.contact.uberEatsUrl || config.contact.orderingUrl || 'https://www.ubereats.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#10B981] transition-colors"
            >
              UBER EATS
            </a>
            <span className="text-white/20">·</span>
            <a
              href={config.contact.doorDashUrl || 'https://www.doordash.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF5A36] transition-colors"
            >
              DOORDASH
            </a>
            <span className="text-white/20">·</span>
            <span>DIRECT TRADE SPECIALTY ROAST</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
