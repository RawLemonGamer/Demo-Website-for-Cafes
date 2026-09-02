import { motion } from 'motion/react';
import { Star, ArrowUpRight, MessageSquareQuote, CheckCircle2 } from 'lucide-react';
import { CafeConfig } from '../types';

interface ReviewsSectionProps {
  config: CafeConfig;
}

export default function ReviewsSection({ config }: ReviewsSectionProps) {
  const { reviews } = config;

  return (
    <section
      id="reviews"
      className="relative py-24 sm:py-32 px-6 sm:px-12 md:px-16 bg-[#0E0E0E] border-t border-b border-white/5 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#8B5E3C]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-16">
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>06</span>
            <span>·</span>
            <span>COMMUNITY & PRAISE</span>
          </div>
          <div className="flex items-center space-x-2 text-xs font-sans-clean tracking-widest text-[#A39F99] uppercase">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5E3C]" />
            <span>VERIFIED GUEST REVIEWS</span>
          </div>
        </div>

        {/* Big Metric Banner & Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-8">
            <span className="block text-xs font-sans-clean font-medium tracking-[0.4em] text-[#A39F99] uppercase mb-3">
              WHAT OUR GUESTS SAY
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl text-[#F5F2ED] font-light leading-[1.08]">
              Warm words whispered over <br className="hidden sm:inline" />
              <span className="italic font-serif-luxury text-[#8B5E3C]">steaming cups and slow conversations.</span>
            </h2>
          </div>

          {/* Google Rating Overview Badge */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end">
            <div className="p-6 rounded-2xl bg-[#161616] border border-white/10 shadow-xl w-full sm:w-auto">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 text-[#8B5E3C]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-serif-luxury text-2xl font-light text-[#F5F2ED]">
                  {reviews.rating} <span className="text-sm text-[#7C7771]">/ {reviews.maxRating}</span>
                </span>
              </div>
              <p className="mt-2 text-xs font-sans-clean text-[#A39F99] tracking-wider">
                {reviews.reviewCount}
              </p>
              <a
                href={reviews.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center space-x-1.5 text-xs font-sans-clean font-semibold tracking-wider text-[#8B5E3C] hover:text-[#D4AF37] transition-colors uppercase"
              >
                <span>Read on Google Maps</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="group relative flex flex-col justify-between p-8 rounded-2xl bg-[#141414] border border-white/10 hover:border-[#8B5E3C]/40 transition-all duration-300 shadow-lg hover:shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
            >
              <div>
                {/* Top Row: Stars + Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-1 text-[#8B5E3C]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <MessageSquareQuote className="w-6 h-6 text-white/15 group-hover:text-[#8B5E3C]/40 transition-colors" />
                </div>

                {/* Quote */}
                <p className="font-serif-luxury text-lg sm:text-xl text-[#F5F2ED] font-light italic leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              {/* Author & Context Footer */}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-sans-clean font-semibold text-xs text-[#F5F2ED] tracking-wider uppercase">
                    {item.author}
                  </h4>
                  <p className="text-[11px] font-sans-clean text-[#A39F99] mt-0.5">
                    {item.visitContext}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-[#7C7771]">
                  {item.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-14 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-[#A39F99] font-sans-clean text-center sm:text-left max-w-xl">
            {reviews.summary} We welcome every honest thought and quiet review from our patrons.
          </p>

          <a
            href={reviews.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="button"
            className="group inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-full bg-transparent border border-[#8B5E3C] hover:bg-[#8B5E3C] text-[#8B5E3C] hover:text-[#0C0C0C] font-sans-clean font-bold tracking-[0.2em] text-xs transition-all duration-300 shadow-sm active:scale-95 whitespace-nowrap"
          >
            <span>SEE US ON GOOGLE</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
