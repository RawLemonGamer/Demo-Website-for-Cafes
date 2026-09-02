import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { defaultCafeConfig } from './config/cafe';
import { CafeConfig } from './types';
import { redirectToWhatsAppBooking } from './lib/links';

// Components
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import SignatureExperience from './components/SignatureExperience';
import MenuSection from './components/MenuSection';
import FeaturedDish from './components/FeaturedDish';
import StorySection from './components/StorySection';
import AtmosphereSection from './components/AtmosphereSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import InstagramSection from './components/InstagramSection';
import VisitSection from './components/VisitSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [cafeConfig] = useState<CafeConfig>(defaultCafeConfig);

  const handleBookSeat = () => {
    redirectToWhatsAppBooking(cafeConfig);
  };

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0C0C0C] text-[#F5F2ED] font-sans-clean antialiased selection:bg-[#8B5E3C] selection:text-[#0C0C0C]">
      {/* Cinematic Opening Preloader */}
      {!isLoaded && (
        <Preloader
          onComplete={() => setIsLoaded(true)}
          brandName={cafeConfig.brand.name}
          location={`${cafeConfig.contact.address.city} · ${cafeConfig.contact.address.state}`}
        />
      )}

      {/* Desktop Custom Magnetic Cursor */}
      <CustomCursor />

      {/* Subtle Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Floating Luxury Navigation */}
      <Navigation
        config={cafeConfig}
        onOpenReservation={handleBookSeat}
      />

      {/* Main Website Flow */}
      <main className="relative z-10 overflow-hidden">
        {/* 1. Hero Section */}
        <Hero
          config={cafeConfig}
          onOpenReservation={handleBookSeat}
        />

        {/* 2. Brand Introduction & Philosophy */}
        <BrandIntro config={cafeConfig} />

        {/* 3. Signature Experience (Small Rituals) */}
        <SignatureExperience config={cafeConfig} />

        {/* 4. Editorial Menu with Cursor-Follow Previews */}
        <MenuSection
          config={cafeConfig}
          onOpenReservation={handleBookSeat}
        />

        {/* 5. Featured Dish (Today's Obsession — Basque Cheesecake) */}
        <FeaturedDish
          config={cafeConfig}
          onOpenReservation={handleBookSeat}
        />

        {/* 6. Brand Story & Craft Metrics */}
        <StorySection config={cafeConfig} />

        {/* 7. Atmosphere (Diurnal Cadence: 08:00, 15:30, 21:00) */}
        <AtmosphereSection config={cafeConfig} />

        {/* 8. Art-Directed Gallery & Fullscreen Lightbox */}
        <GallerySection config={cafeConfig} />

        {/* 9. Verified Social Proof & Google Reviews */}
        <ReviewsSection config={cafeConfig} />

        {/* 10. Dispatches & Instagram Social Feed */}
        <InstagramSection config={cafeConfig} />

        {/* 10. Visit & Custom Architectural Map */}
        <VisitSection
          config={cafeConfig}
          onOpenReservation={handleBookSeat}
        />

        {/* 11. Final Cinematic Climax CTA */}
        <FinalCTA
          config={cafeConfig}
          onOpenReservation={handleBookSeat}
        />
      </main>

      {/* 12. Minimal Luxury Footer */}
      <Footer
        config={cafeConfig}
        onOpenReservation={handleBookSeat}
      />
    </div>
  );
}

