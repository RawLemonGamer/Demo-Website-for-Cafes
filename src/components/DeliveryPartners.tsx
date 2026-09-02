import { ShoppingBag, ExternalLink, UtensilsCrossed } from 'lucide-react';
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
  const uberEatsUrl = config.contact.uberEatsUrl || config.contact.orderingUrl || 'https://www.ubereats.com';
  const doorDashUrl = config.contact.doorDashUrl || 'https://www.doordash.com';

  if (variant === 'pills') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        {/* Uber Eats Pill */}
        <a
          href={uberEatsUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="button"
          aria-label="Order with Uber Eats"
          className="group flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] text-[11px] font-sans-clean font-semibold tracking-wider transition-all duration-300 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#10B981]" />
          <span>UBER EATS</span>
          <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
        </a>

        {/* DoorDash Pill */}
        <a
          href={doorDashUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="button"
          aria-label="Order with DoorDash"
          className="group flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FF3008]/10 hover:bg-[#FF3008]/20 border border-[#FF3008]/30 text-[#FF5A36] text-[11px] font-sans-clean font-semibold tracking-wider transition-all duration-300 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#FF3008]" />
          <span>DOORDASH</span>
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
              ONLINE ORDERING & DELIVERY
            </span>
            <h4 className="font-serif-luxury text-xl sm:text-2xl text-[#F5F2ED]">
              Enjoy {config.brand.name} from the comfort of home.
            </h4>
            <p className="text-xs text-[#A39F99] font-sans-clean font-light mt-1">
              Fresh bakes, signature roasts, and artisan dishes dispatched in thermal eco-friendly packaging.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0 w-full sm:w-auto">
          {/* Uber Eats Button */}
          <a
            href={uberEatsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="button"
            className="flex-1 sm:flex-none flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-full bg-[#10B981] hover:bg-[#059669] text-[#0C0C0C] font-sans-clean font-bold tracking-[0.15em] text-xs transition-all duration-300 shadow-[0_4px_16px_rgba(16,185,129,0.3)] hover:shadow-[0_6px_24px_rgba(16,185,129,0.5)] active:scale-95"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 text-[#0C0C0C]" />
            <span>ORDER WITH UBER EATS</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {/* DoorDash Button */}
          <a
            href={doorDashUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="button"
            className="flex-1 sm:flex-none flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-full bg-[#FF3008] hover:bg-[#E02600] text-[#FFFFFF] font-sans-clean font-bold tracking-[0.15em] text-xs transition-all duration-300 shadow-[0_4px_16px_rgba(255,48,8,0.3)] hover:shadow-[0_6px_24px_rgba(255,48,8,0.5)] active:scale-95"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#FFFFFF]" />
            <span>ORDER WITH DOORDASH</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  // Expanded / Standard Variant
  return (
    <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${className}`}>
      {/* Uber Eats Button */}
      <a
        href={uberEatsUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="button"
        className="group flex items-center justify-center space-x-2.5 px-5 py-3 rounded-full bg-[#10B981]/10 hover:bg-[#10B981] border border-[#10B981]/30 hover:border-[#10B981] text-[#10B981] hover:text-[#0C0C0C] font-sans-clean font-semibold tracking-[0.15em] text-xs transition-all duration-300 shadow-md active:scale-95"
      >
        <UtensilsCrossed className="w-3.5 h-3.5" />
        <span>ORDER WITH UBER EATS</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100" />
      </a>

      {/* DoorDash Button */}
      <a
        href={doorDashUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="button"
        className="group flex items-center justify-center space-x-2.5 px-5 py-3 rounded-full bg-[#FF3008]/10 hover:bg-[#FF3008] border border-[#FF3008]/30 hover:border-[#FF3008] text-[#FF5A36] hover:text-white font-sans-clean font-semibold tracking-[0.15em] text-xs transition-all duration-300 shadow-md active:scale-95"
      >
        <ShoppingBag className="w-3.5 h-3.5" />
        <span>ORDER WITH DOORDASH</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100" />
      </a>
    </div>
  );
}
