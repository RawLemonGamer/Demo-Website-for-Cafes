import { ShoppingBag, ExternalLink } from 'lucide-react';
import { CafeConfig } from '../types';

interface DeliveryPartnersProps {
  config: CafeConfig;
  className?: string;
  variant?: 'compact' | 'expanded' | 'banner' | 'pills';
}

export default function DeliveryPartners({
  config,
  className = '',
  variant = 'compact',
}: DeliveryPartnersProps) {
  const swiggyUrl = config.contact.swiggyUrl || 'https://www.swiggy.com';
  const zomatoUrl = config.contact.zomatoUrl || 'https://www.zomato.com';

  if (variant === 'pills') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        {/* Swiggy Button */}
        <a
          href={swiggyUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="button"
          aria-label="Order on Swiggy"
          className="group flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FC8019]/10 hover:bg-[#FC8019]/25 border border-[#FC8019]/30 text-[#FC8019] text-[11px] font-sans-clean font-semibold tracking-wider transition-all duration-300 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#FC8019]" />
          <span>SWIGGY</span>
          <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
        </a>

        {/* Zomato Button */}
        <a
          href={zomatoUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="button"
          aria-label="Order on Zomato"
          className="group flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#E23744]/10 hover:bg-[#E23744]/25 border border-[#E23744]/30 text-[#E23744] text-[11px] font-sans-clean font-semibold tracking-wider transition-all duration-300 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#E23744]" />
          <span>ZOMATO</span>
          <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#181818] via-[#1F1C18] to-[#181818] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl ${className}`}>
        <div className="flex items-center space-x-4 text-center md:text-left">
          <div className="p-3.5 rounded-xl bg-[#8B5E3C]/20 border border-[#8B5E3C]/30 text-[#8B5E3C] shrink-0 hidden sm:block">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-sans-clean font-semibold tracking-[0.3em] text-[#8B5E3C] uppercase block mb-1">
              ONLINE DELIVERY PARTNERS
            </span>
            <h4 className="font-serif-luxury text-xl sm:text-2xl text-[#F5F2ED]">
              Enjoy {config.brand.name} from the comfort of home.
            </h4>
            <p className="text-xs text-[#A39F99] font-sans-clean font-light mt-1">
              Fresh bakes, signature roasts, and artisan savouries dispatched in tamper-evident packaging.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0 w-full sm:w-auto">
          {/* Swiggy Button */}
          <a
            href={swiggyUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="button"
            className="flex-1 sm:flex-none flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-full bg-[#FC8019] hover:bg-[#ff8f33] text-[#0C0C0C] font-sans-clean font-bold tracking-[0.15em] text-xs transition-all duration-300 shadow-[0_4px_16px_rgba(252,128,25,0.35)] hover:shadow-[0_6px_24px_rgba(252,128,25,0.55)] active:scale-95"
          >
            <span className="font-serif-luxury italic text-sm font-black">S</span>
            <span>ORDER ON SWIGGY</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {/* Zomato Button */}
          <a
            href={zomatoUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="button"
            className="flex-1 sm:flex-none flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-full bg-[#E23744] hover:bg-[#f04553] text-[#FFFFFF] font-sans-clean font-bold tracking-[0.15em] text-xs transition-all duration-300 shadow-[0_4px_16px_rgba(226,55,68,0.35)] hover:shadow-[0_6px_24px_rgba(226,55,68,0.55)] active:scale-95"
          >
            <span className="font-serif-luxury italic text-sm font-black">Z</span>
            <span>ORDER ON ZOMATO</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  // Expanded / Standard Variant
  return (
    <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${className}`}>
      {/* Swiggy Button */}
      <a
        href={swiggyUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="button"
        className="group flex items-center justify-center space-x-2.5 px-5 py-3 rounded-full bg-[#FC8019]/10 hover:bg-[#FC8019] border border-[#FC8019]/40 hover:border-[#FC8019] text-[#FC8019] hover:text-[#0C0C0C] font-sans-clean font-semibold tracking-[0.15em] text-xs transition-all duration-300 shadow-md active:scale-95"
      >
        <span className="font-serif-luxury italic font-bold">S</span>
        <span>ORDER ON SWIGGY</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100" />
      </a>

      {/* Zomato Button */}
      <a
        href={zomatoUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="button"
        className="group flex items-center justify-center space-x-2.5 px-5 py-3 rounded-full bg-[#E23744]/10 hover:bg-[#E23744] border border-[#E23744]/40 hover:border-[#E23744] text-[#E23744] hover:text-white font-sans-clean font-semibold tracking-[0.15em] text-xs transition-all duration-300 shadow-md active:scale-95"
      >
        <span className="font-serif-luxury italic font-bold">Z</span>
        <span>ORDER ON ZOMATO</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100" />
      </a>
    </div>
  );
}
