import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { defaultCafeConfig } from './config/cafe';
import { CafeConfig } from './types';
import { fetchCustomConfig } from './services/api';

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
import InstagramSection from './components/InstagramSection';
import VisitSection from './components/VisitSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';
import PitchCustomizerDrawer from './components/PitchCustomizerDrawer';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [cafeConfig, setCafeConfig] = useState<CafeConfig>(defaultCafeConfig);
  const [isOwnerUnlocked, setIsOwnerUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('is_owner_authenticated') === 'true' || sessionStorage.getItem('ember_admin_auth') === 'true';
    } catch (_) {
      return false;
    }
  });

  const unlockOwner = () => {
    setIsOwnerUnlocked(true);
    try {
      sessionStorage.setItem('is_owner_authenticated', 'true');
      sessionStorage.setItem('ember_admin_auth', 'true');
    } catch (_) {}
  };

  const lockOwner = () => {
    setIsOwnerUnlocked(false);
    try {
      sessionStorage.removeItem('is_owner_authenticated');
      sessionStorage.removeItem('ember_admin_auth');
    } catch (_) {}
  };

  // Hydrate custom configuration if saved on backend
  useEffect(() => {
    async function loadConfig() {
      const custom = await fetchCustomConfig();
      if (custom) {
        setCafeConfig(custom);
      }
    }
    loadConfig();
  }, []);

  // Admin and Owner access shortcuts (hash #admin or #owner or Ctrl+Shift+A or Ctrl+Shift+P)
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#admin' || window.location.hash === '#owner') {
        setIsAdminOpen(true);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', handleHash);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    // Check if user prefers reduced motion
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
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      {/* Main Website Flow */}
      <main className="relative z-10 overflow-hidden">
        {/* 1. Hero Section */}
        <Hero
          config={cafeConfig}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* 2. Brand Introduction & Philosophy */}
        <BrandIntro config={cafeConfig} />

        {/* 3. Signature Experience (Small Rituals) */}
        <SignatureExperience config={cafeConfig} />

        {/* 4. Editorial Menu with Cursor-Follow Previews */}
        <MenuSection
          config={cafeConfig}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* 5. Featured Dish (Today's Obsession — Basque Cheesecake) */}
        <FeaturedDish
          config={cafeConfig}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* 6. Brand Story & Craft Metrics */}
        <StorySection config={cafeConfig} />

        {/* 7. Atmosphere (Diurnal Cadence: 08:00, 15:30, 21:00) */}
        <AtmosphereSection config={cafeConfig} />

        {/* 8. Art-Directed Gallery & Fullscreen Lightbox */}
        <GallerySection config={cafeConfig} />

        {/* 9. Dispatches & Instagram Social Feed */}
        <InstagramSection config={cafeConfig} />

        {/* 10. Visit & Custom Architectural Map */}
        <VisitSection
          config={cafeConfig}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* 11. Final Cinematic Climax CTA */}
        <FinalCTA
          config={cafeConfig}
          onOpenReservation={() => setIsReservationOpen(true)}
        />
      </main>

      {/* 12. Minimal Luxury Footer */}
      <Footer
        config={cafeConfig}
        onOpenReservation={() => setIsReservationOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Table Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        config={cafeConfig}
      />

      {/* Agency Sales Pitch & Live Brand Customizer (Locked to Owner) */}
      <PitchCustomizerDrawer
        currentConfig={cafeConfig}
        onUpdateConfig={(newConfig) => setCafeConfig(newConfig)}
        onResetConfig={() => setCafeConfig(defaultCafeConfig)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        isOwnerUnlocked={isOwnerUnlocked}
        onUnlockOwner={unlockOwner}
        onLockOwner={lockOwner}
      />

      {/* Full-Featured Admin Command & Handover Center */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => {
          setIsAdminOpen(false);
          if (window.location.hash === '#admin') {
            history.replaceState(null, '', ' ');
          }
        }}
        config={cafeConfig}
        onConfigUpdate={(newConfig) => setCafeConfig(newConfig)}
      />
    </div>
  );
}
