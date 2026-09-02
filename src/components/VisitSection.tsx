import { MapPin, Phone, Mail, Clock, Compass, Navigation as NavIcon, ArrowUpRight } from 'lucide-react';
import { CafeConfig } from '../types';

interface VisitSectionProps {
  config: CafeConfig;
  onOpenReservation: () => void;
}

export default function VisitSection({ config, onOpenReservation }: VisitSectionProps) {
  return (
    <section id="visit" className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-16 bg-[#0C0C0C] overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-16">
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>07</span>
            <span>·</span>
            <span>SANCTUARY LOCATION</span>
          </div>
          <span className="text-xs font-sans-clean tracking-widest text-[#A39F99] uppercase">
            PARKING AVAILABLE ONSITE
          </span>
        </div>

        {/* Section Title */}
        <div className="mb-16">
          <span className="block text-xs font-sans-clean font-medium tracking-[0.4em] text-[#A39F99] uppercase mb-3">
            FINDING YOUR WAY
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-light text-[#F5F2ED] tracking-tight leading-none">
            STEP INTO <span className="italic text-[#8B5E3C]">{config.brand.name}.</span>
          </h2>
        </div>

        {/* 2-Column Info & Custom Stylized Architectural Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10 p-8 sm:p-10 bg-[#181818] border border-white/5">
            
            {/* Address */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-xs font-sans-clean tracking-[0.25em] text-[#8B5E3C] uppercase">
                <MapPin className="w-3.5 h-3.5" />
                <span>ADDRESS</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#F5F2ED]">
                {config.contact.address.line1}
              </h3>
              <p className="text-sm text-[#A39F99] font-sans-clean font-light leading-relaxed">
                {config.contact.address.line2} <br />
                {config.contact.address.city}, {config.contact.address.state} {config.contact.address.pincode}, {config.contact.address.country}
              </p>
              <div className="pt-1 text-xs font-mono text-[#8B5E3C]/90">
                {config.contact.address.coordinates}
              </div>
            </div>

            {/* Timings */}
            <div className="space-y-3 border-t border-white/10 pt-6">
              <div className="flex items-center space-x-2 text-xs font-sans-clean tracking-[0.25em] text-[#8B5E3C] uppercase">
                <Clock className="w-3.5 h-3.5" />
                <span>OPENING HOURS</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-serif-luxury text-xl text-[#F5F2ED]">
                  {config.contact.hours.days}
                </span>
                <span className="font-mono text-sm text-[#8B5E3C]">
                  {config.contact.hours.time}
                </span>
              </div>
              <p className="text-xs text-[#A39F99] font-sans-clean">
                {config.contact.hours.kitchenClose}
              </p>
            </div>

            {/* Direct Contacts */}
            <div className="space-y-4 border-t border-white/10 pt-6">
              <div className="flex items-center justify-between text-sm font-sans-clean">
                <span className="text-[#A39F99] flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-[#8B5E3C]" />
                  <span>Telephone</span>
                </span>
                <a
                  href={`tel:${config.contact.phone}`}
                  className="font-mono text-[#F5F2ED] hover:text-[#8B5E3C] transition-colors"
                >
                  {config.contact.phone}
                </a>
              </div>

              <div className="flex items-center justify-between text-sm font-sans-clean">
                <span className="text-[#A39F99] flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-[#8B5E3C]" />
                  <span>Inquiries</span>
                </span>
                <a
                  href={`mailto:${config.contact.email}`}
                  className="text-[#F5F2ED] hover:text-[#8B5E3C] transition-colors"
                >
                  {config.contact.email}
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
              <a
                href={config.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="flex-1 flex items-center justify-center space-x-2 bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] py-3.5 px-6 rounded-full font-sans-clean font-semibold tracking-[0.2em] text-xs transition-all duration-300 shadow-md"
              >
                <span>GET DIRECTIONS</span>
                <NavIcon className="w-3.5 h-3.5" />
              </a>

              <a
                href={`tel:${config.contact.phone}`}
                data-cursor="button"
                className="flex-1 flex items-center justify-center space-x-2 border border-white/20 hover:border-[#8B5E3C] text-[#F5F2ED] hover:text-[#8B5E3C] py-3.5 px-6 rounded-full font-sans-clean font-semibold tracking-[0.2em] text-xs transition-all duration-300"
              >
                <span>CALL US</span>
                <Phone className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Right Column: Custom Architectural Map Visualizer */}
          <div className="lg:col-span-7 relative min-h-[420px] bg-[#181818] border border-white/5 overflow-hidden flex flex-col justify-between p-8 group">
            
            {/* Background Stylized Floorplan / Map Overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src={config.imagery.mapAtmosphere}
                alt="Cafe surroundings and street entrance"
                className="h-full w-full object-cover filter grayscale contrast-125 brightness-[0.3] transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Subtle architectural grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#8B5E3C10_1px,transparent_1px),linear-gradient(to_bottom,#8B5E3C10_1px,transparent_1px)] bg-[size:32px_32px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-transparent to-[#0C0C0C]/60" />
            </div>

            {/* Top Map Badges */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="px-4 py-1.5 rounded-full bg-[#0C0C0C]/90 backdrop-blur-md border border-[#8B5E3C]/30 text-[#8B5E3C] text-[11px] font-mono tracking-widest uppercase">
                {config.contact.address.line2 || 'SOHO · MANHATTAN'}
              </div>

              <span className="text-xs font-mono text-[#A39F99] bg-[#0C0C0C]/80 px-3 py-1 rounded">
                ELEVATION 11M
              </span>
            </div>

            {/* Center Custom Architectural Radar Marker */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center py-10">
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute h-24 w-24 rounded-full bg-[#8B5E3C] opacity-20" />
                <span className="h-16 w-16 rounded-full border border-[#8B5E3C]/50 flex items-center justify-center bg-[#0C0C0C]/90 backdrop-blur-md shadow-2xl">
                  <span className="h-4 w-4 rounded-full bg-[#8B5E3C] shadow-[0_0_15px_#8B5E3C]" />
                </span>
              </div>

              <div className="mt-4 bg-[#0C0C0C]/95 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-lg shadow-xl">
                <span className="block font-serif-luxury text-lg text-[#F5F2ED]">
                  {config.brand.name}
                </span>
                <span className="block text-[10px] font-sans-clean font-semibold tracking-widest text-[#8B5E3C] uppercase">
                  HEARTH & SPECIALTY ROASTERY
                </span>
              </div>
            </div>

            {/* Bottom Map Interactive Prompt */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-4">
              <p className="text-xs text-[#A39F99] font-sans-clean">
                Located on Mercer Street between Prince St & Spring St in SoHo. Steps from Prince St subway (N, R, W).
              </p>

              <a
                href={config.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-sans-clean font-semibold tracking-widest text-[#8B5E3C] hover:text-[#F5F2ED] uppercase flex items-center space-x-1 shrink-0"
              >
                <span>OPEN IN GOOGLE MAPS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
