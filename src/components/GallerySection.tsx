import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2, Compass } from 'lucide-react';
import { CafeConfig, GalleryPhoto } from '../types';

interface GallerySectionProps {
  config: CafeConfig;
}

export default function GallerySection({ config }: GallerySectionProps) {
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  const photos = config.gallery;

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIdx === null) return;
      if (e.key === 'Escape') setSelectedPhotoIdx(null);
      if (e.key === 'ArrowRight') setSelectedPhotoIdx((prev) => ((prev ?? 0) + 1) % photos.length);
      if (e.key === 'ArrowLeft') setSelectedPhotoIdx((prev) => (((prev ?? 0) - 1 + photos.length) % photos.length));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIdx, photos.length]);

  // Lock body scroll when lightbox is active
  useEffect(() => {
    if (selectedPhotoIdx !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedPhotoIdx]);

  return (
    <section id="gallery" className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-16 bg-[#0C0C0C] overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-16">
          <div className="flex items-center space-x-3 text-xs font-sans-clean font-semibold tracking-[0.35em] text-[#8B5E3C] uppercase">
            <span>06</span>
            <span>·</span>
            <span>VISUAL ESSAY</span>
          </div>
          <span className="text-xs font-sans-clean tracking-widest text-[#A39F99] uppercase">
            CLICK TO EXPAND ARCHIVE
          </span>
        </div>

        {/* Title */}
        <div className="mb-16">
          <span className="block text-xs font-sans-clean font-medium tracking-[0.4em] text-[#A39F99] uppercase mb-3">
            ARCHITECTURAL & SENSORY PERSPECTIVES
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-light text-[#F5F2ED] tracking-tight leading-none">
            FRAMES OF <span className="italic text-[#8B5E3C]">{config.brand.name}.</span>
          </h2>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Item 01: Giant Landscape (Col 1-8) */}
          <div
            onClick={() => setSelectedPhotoIdx(0)}
            data-cursor="view"
            data-cursor-text="EXPAND"
            className="md:col-span-8 group relative overflow-hidden bg-[#181818] cursor-pointer"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={photos[0].src}
                alt={photos[0].title}
                className="h-full w-full object-cover filter brightness-[0.9] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div>
                <span className="text-[10px] font-sans-clean tracking-widest text-[#8B5E3C] uppercase">
                  {photos[0].category}
                </span>
                <h4 className="font-serif-luxury text-2xl text-[#F5F2ED]">{photos[0].title}</h4>
                <p className="text-xs text-[#A39F99] font-sans-clean mt-1">{photos[0].caption}</p>
              </div>
            </div>
          </div>

          {/* Item 02: Tall Portrait (Col 9-12) */}
          <div
            onClick={() => setSelectedPhotoIdx(1)}
            data-cursor="view"
            data-cursor-text="EXPAND"
            className="md:col-span-4 group relative overflow-hidden bg-[#181818] cursor-pointer"
          >
            <div className="aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] overflow-hidden">
              <img
                src={photos[1].src}
                alt={photos[1].title}
                className="h-full w-full object-cover filter brightness-[0.9] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div>
                <span className="text-[10px] font-sans-clean tracking-widest text-[#8B5E3C] uppercase">
                  {photos[1].category}
                </span>
                <h4 className="font-serif-luxury text-xl text-[#F5F2ED]">{photos[1].title}</h4>
              </div>
            </div>
          </div>

          {/* Item 03: Square (Col 1-4) */}
          <div
            onClick={() => setSelectedPhotoIdx(2)}
            data-cursor="view"
            data-cursor-text="EXPAND"
            className="md:col-span-4 group relative overflow-hidden bg-[#181818] cursor-pointer"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={photos[2].src}
                alt={photos[2].title}
                className="h-full w-full object-cover filter brightness-[0.9] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div>
                <span className="text-[10px] font-sans-clean tracking-widest text-[#8B5E3C] uppercase">
                  {photos[2].category}
                </span>
                <h4 className="font-serif-luxury text-xl text-[#F5F2ED]">{photos[2].title}</h4>
              </div>
            </div>
          </div>

          {/* Item 04: Portrait Regular (Col 5-8) */}
          <div
            onClick={() => setSelectedPhotoIdx(3)}
            data-cursor="view"
            data-cursor-text="EXPAND"
            className="md:col-span-4 group relative overflow-hidden bg-[#181818] cursor-pointer"
          >
            <div className="aspect-square sm:aspect-[4/5] overflow-hidden">
              <img
                src={photos[3].src}
                alt={photos[3].title}
                className="h-full w-full object-cover filter brightness-[0.9] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div>
                <span className="text-[10px] font-sans-clean tracking-widest text-[#8B5E3C] uppercase">
                  {photos[3].category}
                </span>
                <h4 className="font-serif-luxury text-xl text-[#F5F2ED]">{photos[3].title}</h4>
              </div>
            </div>
          </div>

          {/* Item 05: Portrait Tall (Col 9-12) */}
          <div
            onClick={() => setSelectedPhotoIdx(5)}
            data-cursor="view"
            data-cursor-text="EXPAND"
            className="md:col-span-4 group relative overflow-hidden bg-[#181818] cursor-pointer"
          >
            <div className="aspect-square sm:aspect-[4/5] overflow-hidden">
              <img
                src={photos[5].src}
                alt={photos[5].title}
                className="h-full w-full object-cover filter brightness-[0.9] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div>
                <span className="text-[10px] font-sans-clean tracking-widest text-[#8B5E3C] uppercase">
                  {photos[5].category}
                </span>
                <h4 className="font-serif-luxury text-xl text-[#F5F2ED]">{photos[5].title}</h4>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Fullscreen Interactive Lightbox */}
      <AnimatePresence>
        {selectedPhotoIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            data-lenis-prevent="true"
            className="fixed inset-0 z-[9999] bg-[#0C0C0C]/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-12 text-[#F5F2ED]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center space-x-3 text-xs font-sans-clean tracking-[0.25em] text-[#8B5E3C] uppercase">
                <Compass className="w-4 h-4" />
                <span>{photos[selectedPhotoIdx].locationNote || config.brand.name}</span>
              </div>

              <div className="flex items-center space-x-4">
                <span className="font-mono text-xs text-[#A39F99]">
                  0{selectedPhotoIdx + 1} / 0{photos.length}
                </span>

                <button
                  onClick={() => setSelectedPhotoIdx(null)}
                  className="p-2.5 rounded-full bg-[#181818] text-[#F5F2ED] hover:text-[#8B5E3C] hover:bg-[#222222] transition-colors"
                  aria-label="Close Lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Center Image with slide animation */}
            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPhotoIdx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="max-h-[72vh] max-w-[88vw] flex items-center justify-center"
                >
                  <img
                    src={photos[selectedPhotoIdx].src}
                    alt={photos[selectedPhotoIdx].title}
                    className="max-h-[72vh] max-w-[88vw] object-contain rounded-sm shadow-2xl border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Prev / Next controls */}
              <button
                onClick={() => setSelectedPhotoIdx((prev) => (((prev ?? 0) - 1 + photos.length) % photos.length))}
                className="absolute left-2 sm:left-6 p-3 rounded-full bg-[#181818]/80 text-[#F5F2ED] hover:bg-[#8B5E3C] hover:text-[#0C0C0C] transition-all duration-300 backdrop-blur-md"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={() => setSelectedPhotoIdx((prev) => ((prev ?? 0) + 1) % photos.length)}
                className="absolute right-2 sm:right-6 p-3 rounded-full bg-[#181818]/80 text-[#F5F2ED] hover:bg-[#8B5E3C] hover:text-[#0C0C0C] transition-all duration-300 backdrop-blur-md"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption & Navigation Hint */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left z-10 border-t border-white/10 pt-4">
              <div>
                <h3 className="font-serif-luxury text-xl sm:text-2xl text-[#F5F2ED]">
                  {photos[selectedPhotoIdx].title}
                </h3>
                <p className="text-xs text-[#A39F99] font-sans-clean mt-0.5">
                  {photos[selectedPhotoIdx].caption}
                </p>
              </div>

              <span className="text-[10px] font-sans-clean tracking-widest text-[#7C7771] uppercase hidden sm:inline">
                USE ARROW KEYS OR ESC TO EXIT
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
