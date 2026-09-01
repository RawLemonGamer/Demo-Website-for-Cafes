import { motion } from 'motion/react';
import { Instagram, ArrowUpRight, Heart } from 'lucide-react';
import { CafeConfig } from '../types';

interface InstagramSectionProps {
  config: CafeConfig;
}

export default function InstagramSection({ config }: InstagramSectionProps) {
  return (
    <section className="relative py-24 sm:py-32 px-6 sm:px-12 md:px-16 bg-[#121212] border-t border-white/5 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center space-x-2 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase mb-2">
              <Instagram className="w-3.5 h-3.5" />
              <span>DISPATCHES & STORIES</span>
            </div>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl text-[#F5F2ED] font-light">
              {config.contact.instagramHandle}
            </h2>
            <p className="font-serif-luxury italic text-lg sm:text-xl text-[#A39F99] mt-1">
              “See what’s brewing.”
            </p>
          </div>

          <a
            href={config.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="button"
            className="group inline-flex items-center space-x-3 bg-transparent border border-[#8B5E3C]/50 hover:border-[#8B5E3C] hover:bg-[#8B5E3C]/10 text-[#8B5E3C] px-6 py-3 rounded-full font-sans-clean font-semibold tracking-[0.2em] text-xs transition-all duration-300 self-start md:self-auto"
          >
            <span>FOLLOW ON INSTAGRAM</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* 6 Editorial Square / Crop captures */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {config.socialPosts.map((post, idx) => (
            <motion.a
              key={post.id}
              href={config.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              data-cursor="view"
              data-cursor-text="INSTA"
              className="group relative aspect-square overflow-hidden bg-[#181818] block"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="h-full w-full object-cover filter brightness-[0.88] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-110"
                referrerPolicy="no-referrer"
              />

              {/* Hover overlay with likes and subtle caption */}
              <div className="absolute inset-0 bg-[#0C0C0C]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-[#F5F2ED]">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#8B5E3C]">
                  <span className="flex items-center space-x-1">
                    <Heart className="w-3 h-3 fill-[#8B5E3C]" />
                    <span>{post.likes}</span>
                  </span>
                  <span>{post.date}</span>
                </div>

                <p className="text-[11px] font-sans-clean font-light line-clamp-3 text-[#F5F2ED]/80">
                  {post.caption}
                </p>

                <div className="text-[9px] tracking-widest uppercase text-[#8B5E3C] font-sans-clean flex items-center space-x-1">
                  <span>VIEW POST</span>
                  <ArrowUpRight className="w-2.5 h-2.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
