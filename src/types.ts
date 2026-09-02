export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  formattedPrice: string;
  category: 'coffee' | 'breakfast' | 'bakes' | 'desserts' | 'specials';
  badge?: string;
  originNotes?: string;
  image: string;
  isSignature?: boolean;
}

export interface AtmosphereMoment {
  time: string;
  period: string;
  title: string;
  tagline: string;
  description: string;
  ambientLight: string;
  image: string;
  badge: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  aspect: 'landscape-large' | 'portrait-tall' | 'square' | 'wide' | 'portrait-regular';
  src: string;
  caption: string;
  locationNote?: string;
}

export interface SocialPost {
  id: string;
  image: string;
  likes: string;
  caption: string;
  date: string;
}

export interface StoryStat {
  value: string;
  label: string;
  sublabel: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  quote: string;
  visitContext: string;
  avatar?: string;
}

export interface CafeReviews {
  rating: number;
  maxRating: number;
  reviewCount: string;
  googleReviewsUrl: string;
  summary: string;
  items: Review[];
}

export interface CafeConfig {
  brand: {
    name: string;
    tagline: string;
    subTagline: string;
    shortBio: string;
    whyVisit?: string;
    establishedYear: string;
    currencySymbol: string;
  };
  contact: {
    address: {
      line1: string;
      line2: string;
      city: string;
      state: string;
      country: string;
      pincode: string;
      coordinates: string;
    };
    phone: string;
    email: string;
    bookingUrl: string;
    whatsappNumber?: string;
    whatsappBookingUrl?: string;
    whatsappMessage?: string;
    orderingUrl?: string;
    uberEatsUrl?: string;
    doorDashUrl?: string;
    instagramHandle: string;
    instagramUrl: string;
    googleMapsUrl: string;
    hours: {
      days: string;
      time: string;
      kitchenClose: string;
    };
  };
  reviews: CafeReviews;
  featuredDish: {
    label: string;
    name: string;
    price: number;
    formattedPrice: string;
    description: string;
    origin: string;
    pairing: string;
    image: string;
  };
  imagery: {
    hero: string;
    heroMobile: string;
    brandIntroLarge: string;
    brandIntroSmall: string;
    signatureExperience: string;
    storyMain: string;
    storySecondary: string;
    finalCta: string;
    mapAtmosphere: string;
  };
  storyStats: StoryStat[];
  atmosphereMoments: AtmosphereMoment[];
  menuCategories: { id: MenuItem['category']; label: string; countNote: string }[];
  menuItems: MenuItem[];
  gallery: GalleryPhoto[];
  socialPosts: SocialPost[];
}

export interface PitchPreset {
  id: string;
  title: string;
  city: string;
  tagline: string;
  heroImage: string;
  accentColor: string;
  config: Partial<CafeConfig>;
}

export type ReservationStatus = 'pending' | 'confirmed' | 'seated' | 'completed' | 'cancelled';

export interface Reservation {
  id: string;
  bookingRef: string;
  fullName: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  seatingZone: string;
  specialNotes?: string;
  status: ReservationStatus;
  createdAt: string;
  source?: string;
}

export interface AdminStats {
  totalBookings: number;
  todayBookings: number;
  totalGuests: number;
  confirmedBookings: number;
  pendingBookings: number;
}

