import { CafeConfig, PitchPreset } from '../types';

/**
 * =========================================================================
 * MASTER BUSINESS CONFIGURATION (CENTRAL CONTROL PANEL)
 * =========================================================================
 * 
 * Edit this single block to quickly rebrand the entire website for a new client!
 * Every section, navigation item, CTA button, modal, footer element, and SEO metadata
 * references this configuration.
 */
export const DEMO_BUSINESS_CONFIG = {
  // Brand Identity
  businessName: "EMBER & OAK",
  tagline: "Coffee. Conversation. Crafted Slowly.",
  subTagline: "Specialty Roastery & Artisanal Kitchen",
  shortBio: "An intimate sanctuary designed for the art of unhurried mornings, single-origin extractions, and quiet architectural luxury in the heart of SoHo, New York.",
  whyVisit: "Single-origin micro-lots roasted in-house, 48-hour cold-fermented wild sourdough, and slow morning rituals in an intimate architectural space.",
  establishedYear: "EST. 2024",
  currencySymbol: "$",

  // Location & Physical Details (Fictional Demo Address)
  address: "128 Mercer Street",
  addressLine2: "SoHo, Manhattan",
  city: "New York",
  state: "NY",
  zipCode: "10012",
  country: "USA",
  coordinates: "40.7243° N, 73.9984° W",

  // Direct Contact Information (Fictional Demo Placeholders)
  phone: "+1 (212) 555-0198",
  email: "hello@emberandoak-demo.com",

  // Social Channels
  instagramHandle: "@emberandoak.nyc",
  instagramUrl: "https://instagram.com", // Replace with client's real Instagram URL

  // Navigation & Map Link (Generic Google Maps Search for the demo address)
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=128+Mercer+Street,+SoHo,+New+York,+NY+10012",

  // Online Food Ordering (International Platforms)
  orderingUrl: "https://www.ubereats.com", // Default ordering link for primary "Order Online" CTA
  uberEatsUrl: "https://www.ubereats.com", // Replace with client's Uber Eats storefront URL
  doorDashUrl: "https://www.doordash.com", // Replace with client's DoorDash storefront URL

  // Table Reservation / Booking
  // Replace with OpenTable, Resy, Toast, custom restaurant booking link, or a client's WhatsApp booking link
  bookingUrl: "https://www.opentable.com", // Demo placeholder reservation link

  // Optional WhatsApp Booking Support
  // Leave empty ("") if client does NOT use WhatsApp for reservations.
  // When a number is provided (e.g. "+12125550198"), a pre-filled reservation link is generated.
  whatsappNumber: "", // Optional: e.g. "+12125550198" (keep empty by default for demo)
  whatsappBookingUrl: "", // Optional override: explicit custom wa.me URL if needed
  whatsappMessage: "Hi! I'd like to book a table for [number] people on [date] at [time].",

  // Hours of Operation
  openingHours: "Monday — Sunday: 7:30 AM — 10:00 PM",
  kitchenClose: "Kitchen closes at 9:15 PM",

  // Social Proof & Reputation (Demo Placeholders)
  rating: 4.8,
  maxRating: 5.0,
  reviewCount: "300+ Google reviews",
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=128+Mercer+Street,+SoHo,+New+York,+NY+10012",
  reviewsSummary: "Consistently celebrated among New York's most serene specialty coffee roasteries and wild sourdough bakeries.",
};

export const defaultCafeConfig: CafeConfig = {
  brand: {
    name: DEMO_BUSINESS_CONFIG.businessName,
    tagline: DEMO_BUSINESS_CONFIG.tagline,
    subTagline: DEMO_BUSINESS_CONFIG.subTagline,
    shortBio: DEMO_BUSINESS_CONFIG.shortBio,
    whyVisit: DEMO_BUSINESS_CONFIG.whyVisit,
    establishedYear: DEMO_BUSINESS_CONFIG.establishedYear,
    currencySymbol: DEMO_BUSINESS_CONFIG.currencySymbol,
  },

  contact: {
    address: {
      line1: DEMO_BUSINESS_CONFIG.address,
      line2: DEMO_BUSINESS_CONFIG.addressLine2,
      city: DEMO_BUSINESS_CONFIG.city,
      state: DEMO_BUSINESS_CONFIG.state,
      country: DEMO_BUSINESS_CONFIG.country,
      pincode: DEMO_BUSINESS_CONFIG.zipCode,
      coordinates: DEMO_BUSINESS_CONFIG.coordinates,
    },
    phone: DEMO_BUSINESS_CONFIG.phone,
    email: DEMO_BUSINESS_CONFIG.email,
    bookingUrl: DEMO_BUSINESS_CONFIG.bookingUrl,
    whatsappNumber: DEMO_BUSINESS_CONFIG.whatsappNumber,
    whatsappBookingUrl: DEMO_BUSINESS_CONFIG.whatsappBookingUrl,
    whatsappMessage: DEMO_BUSINESS_CONFIG.whatsappMessage,
    orderingUrl: DEMO_BUSINESS_CONFIG.orderingUrl,
    uberEatsUrl: DEMO_BUSINESS_CONFIG.uberEatsUrl,
    doorDashUrl: DEMO_BUSINESS_CONFIG.doorDashUrl,
    instagramHandle: DEMO_BUSINESS_CONFIG.instagramHandle,
    instagramUrl: DEMO_BUSINESS_CONFIG.instagramUrl,
    googleMapsUrl: DEMO_BUSINESS_CONFIG.googleMapsUrl,
    hours: {
      days: "Monday — Sunday",
      time: "7:30 AM — 10:00 PM",
      kitchenClose: DEMO_BUSINESS_CONFIG.kitchenClose,
    },
  },

  reviews: {
    rating: DEMO_BUSINESS_CONFIG.rating,
    maxRating: DEMO_BUSINESS_CONFIG.maxRating,
    reviewCount: DEMO_BUSINESS_CONFIG.reviewCount,
    googleReviewsUrl: DEMO_BUSINESS_CONFIG.googleReviewsUrl,
    summary: DEMO_BUSINESS_CONFIG.reviewsSummary,
    items: [
      {
        id: "r1",
        author: "Elena Vance",
        rating: 5,
        date: "2 weeks ago",
        visitContext: "Architect & Design Director · Regular Guest",
        quote: "The single-origin Colombian pour-over and the serene acoustics on Mercer Street make this my sanctuary. You can immediately feel the architectural intention in every charred timber joint and every extraction.",
      },
      {
        id: "r2",
        author: "Marcus Chen",
        rating: 5,
        date: "1 month ago",
        visitContext: "Specialty Coffee Enthusiast & Writer",
        quote: "Finally, a genuine third-wave roastery in SoHo that calibrates extraction temperature, water mineral profile, and bean elevation with monastic reverence. The Basque cheesecake is nothing short of otherworldly.",
      },
      {
        id: "r3",
        author: "Sophie Laurent",
        rating: 5,
        date: "3 weeks ago",
        visitContext: "Food & Travel Journalist · Weekend Brunch Regular",
        quote: "The 48-hour cold-fermented wild sourdough with whipped ricotta and poached figs on a Sunday morning is our non-negotiable ritual. Warm, hospitable, and beautifully unhurried.",
      },
    ],
  },

  featuredDish: {
    label: "TODAY'S OBSESSION",
    name: "Burnt Basque Cheesecake",
    price: 9.0,
    formattedPrice: "$9.00",
    description: "Baked at high heat for a caramelized, dark umber crust that surrenders to a silken, molten core infused with whole Madagascar bourbon vanilla pods.",
    origin: "San Sebastián Heritage · Cultured Jersey Cream",
    pairing: "Pairs seamlessly with our 18-hour Guji Cold Brew",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=85&w=1600",
  },

  imagery: {
    hero: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=85&w=2400",
    heroMobile: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=85&w=1200",
    brandIntroLarge: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=85&w=1400",
    brandIntroSmall: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=85&w=900",
    signatureExperience: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=85&w=1400",
    storyMain: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=85&w=1600",
    storySecondary: "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&q=85&w=900",
    finalCta: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=85&w=2200",
    mapAtmosphere: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=85&w=1400",
  },

  storyStats: [
    {
      value: "93°C",
      label: "PRECISION EXTRACTION",
      sublabel: "Water calibrated to within 0.2 degrees for floral clarity",
    },
    {
      value: "48 HRS",
      label: "SOURDOUGH SLOW PROOF",
      sublabel: "Wild yeast fermentation with stone-ground heritage grains",
    },
    {
      value: "100%",
      label: "SINGLE ORIGIN TRACEABILITY",
      sublabel: "Direct-trade micro-lots sourced from Huila & Guji",
    },
    {
      value: "28 SEATS",
      label: "INTIMATE DINING ROOM",
      sublabel: "Acoustically tuned for low murmur and deep conversation",
    },
  ],

  atmosphereMoments: [
    {
      time: "07:30 — 11:30",
      period: "MORNING",
      title: "The First Extraction",
      tagline: "Golden angle sunlight through Mercer Street loft windows.",
      description: "Quiet contemplation, fresh filter coffee, and warm sourdough straight from our stone deck ovens.",
      ambientLight: "Crisp natural light, warm oak wood grain, steam rising from ceramic mugs.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=85&w=1200",
      badge: "Dawn Ritual",
    },
    {
      time: "12:00 — 16:30",
      period: "AFTERNOON",
      title: "Unhurried Conversations",
      tagline: "Soft acoustic hum and the aroma of roasted beans.",
      description: "Pour-overs, slow lunches, and friends lingering across charred teak tables without looking at their watches.",
      ambientLight: "Diffused courtyard shadows, chilled cold brew glasses, low chatter.",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=85&w=1200",
      badge: "Midday Repose",
    },
    {
      time: "17:00 — 22:00",
      period: "DUSK & EVENING",
      title: "Amber & Shadows",
      tagline: "Dim incandescent bulbs and the cadence of evening.",
      description: "Cascara tea infusions, warm brioche plates, and intimate evening tables after the neighborhood slows down.",
      ambientLight: "Subtle amber glows, jazz vinyl on the turntable, candles flickering on cast iron.",
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&q=85&w=1200",
      badge: "Evening Sanctuary",
    },
  ],

  menuCategories: [
    { id: 'coffee', label: 'SPECIALTY COFFEE', countNote: '6 Selections' },
    { id: 'breakfast', label: 'BREAKFAST & BRUNCH', countNote: '4 Selections' },
    { id: 'bakes', label: 'HEARTH BAKERY', countNote: '4 Selections' },
    { id: 'desserts', label: 'DESSERTS & PASTRY', countNote: '4 Selections' },
    { id: 'specials', label: 'CHEF SPECIALS', countNote: '3 Selections' },
  ],

  menuItems: [
    // Coffee
    {
      id: 'c1',
      name: 'Single-Origin Espresso',
      description: 'Double shot extraction from our estate Huila micro-lot. Notes of dark cacao, orange zest, and toasted hazelnut.',
      price: 4.0,
      formattedPrice: '$4.00',
      category: 'coffee',
      originNotes: '1,800 MASL · Fully Washed Process',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c2',
      name: 'Cappuccino',
      description: 'Silky micro-foam poured over a dense double ristretto with a dusted touch of raw Ceylon cinnamon bark.',
      price: 5.0,
      formattedPrice: '$5.00',
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c3',
      name: 'Flat White',
      description: 'Short, intense, and velvety. Double espresso folded into finely textured organic Hudson Valley farm milk.',
      price: 5.5,
      formattedPrice: '$5.50',
      category: 'coffee',
      badge: 'Barista Choice',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c4',
      name: 'Cold Brew Cascara',
      description: '18-hour cold steeped heirloom beans. Crisp acidity, subtle notes of dried blackcurrant and wild clover honey.',
      price: 6.0,
      formattedPrice: '$6.00',
      category: 'coffee',
      badge: '18hr Steep',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c5',
      name: 'Smoked Vanilla Latte',
      description: 'House-smoked Madagascar vanilla bean syrup, double espresso, and creamy oat milk with a touch of flaked sea salt.',
      price: 6.5,
      formattedPrice: '$6.50',
      category: 'coffee',
      badge: 'Signature',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c6',
      name: 'Aeropress Single Origin',
      description: 'Hand-pressed pour-over using light-roast Ethiopian Guji. Jasmine florals and sweet bergamot finish.',
      price: 6.0,
      formattedPrice: '$6.00',
      category: 'coffee',
      originNotes: 'Manual Brew Bar · Light Roast',
      image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=85&w=800',
    },

    // Breakfast
    {
      id: 'b1',
      name: 'Avocado Sourdough Tartine',
      description: 'Crushed Hass avocado on toasted 48-hour sourdough, sheep’s milk feta, toasted pepitas, and cold-pressed chili oil.',
      price: 15.0,
      formattedPrice: '$15.00',
      category: 'breakfast',
      badge: 'Popular',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'b2',
      name: 'Wild Mushroom Tartine',
      description: 'Pan-roasted oyster & shiitake mushrooms over whipped garlic ricotta, fresh thyme butter, and sourdough crisp.',
      price: 16.5,
      formattedPrice: '$16.50',
      category: 'breakfast',
      badge: 'Chef Special',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'b3',
      name: 'Baked Shakshuka Skillet',
      description: 'Slow-simmered San Marzano tomatoes, charred bell peppers, two pasture eggs, and grilled sourdough focaccia.',
      price: 16.0,
      formattedPrice: '$16.00',
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'b4',
      name: 'Whipped Ricotta & Fig Brioche',
      description: 'Toasted handmade brioche, house-churned ricotta, seasonal poached black mission figs, and smoked pine honey.',
      price: 14.5,
      formattedPrice: '$14.50',
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=800',
    },

    // Bakes
    {
      id: 'k1',
      name: 'Truffle Gruyère Croissant',
      description: 'Laminated French Normandy butter pastry infused with black summer truffle cream and aged Gruyère crust.',
      price: 7.5,
      formattedPrice: '$7.50',
      category: 'bakes',
      badge: 'Fresh Daily',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'k2',
      name: 'Cardamom Knot Bun',
      description: 'Traditional Nordic braided sweet dough with freshly cracked green cardamom seeds and caramelized pearl sugar.',
      price: 5.5,
      formattedPrice: '$5.50',
      category: 'bakes',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'k3',
      name: 'Pain au Chocolat',
      description: 'Double batons of 70% Valrhona dark chocolate encased in eighty-one paper-thin butter layers.',
      price: 6.0,
      formattedPrice: '$6.00',
      category: 'bakes',
      image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'k4',
      name: 'Rosemary & Sea Salt Focaccia',
      description: 'High-hydration dough generously dimpled with Ligurian extra virgin olive oil and hand-harvested Maldon flakes.',
      price: 5.0,
      formattedPrice: '$5.00',
      category: 'bakes',
      image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&q=85&w=800',
    },

    // Desserts
    {
      id: 'd1',
      name: 'Basque Burnt Cheesecake',
      description: 'Our iconic burnt cheesecake. Scorched caramelized top, creamy custard interior, and Tahitian vanilla aroma.',
      price: 9.0,
      formattedPrice: '$9.00',
      category: 'desserts',
      badge: "House Classic",
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'd2',
      name: 'Chocolate Sea Salt Cookie',
      description: 'Baked to order with molten pockets of dark Belgian chocolate, crisp edges, chewy center, and Maldon sea salt.',
      price: 4.5,
      formattedPrice: '$4.50',
      category: 'desserts',
      badge: 'Warm & Chewy',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'd3',
      name: 'Espresso Tiramisu Tart',
      description: 'Savoiardi soaked in house espresso, whipped mascarpone zabaglione, and raw Dutch dark cocoa dusting.',
      price: 8.5,
      formattedPrice: '$8.50',
      category: 'desserts',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'd4',
      name: 'Meyer Lemon Olive Oil Cake',
      description: 'Tender crumb enriched with estate olive oil, fresh lemon thyme syrup, and crème fraîche dollop.',
      price: 7.5,
      formattedPrice: '$7.50',
      category: 'desserts',
      image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=85&w=800',
    },

    // Seasonal Specials
    {
      id: 'sp1',
      name: 'Cascara Rose Fizz',
      description: 'Sparkling cascara tea elixir infused with Damascus rose petals, pink peppercorn syrup, and single-estate espresso float.',
      price: 7.0,
      formattedPrice: '$7.00',
      category: 'specials',
      badge: 'Limited Run',
      isSignature: true,
      originNotes: 'Coffee Cherry Upcycle · Sparkling',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'sp2',
      name: 'Pistachio Cardamom Cruffin',
      description: 'Hybrid croissant-muffin rolled in green cardamom sugar, filled with slow-roasted Sicilian pistachio diplomat cream.',
      price: 6.5,
      formattedPrice: '$6.50',
      category: 'specials',
      badge: 'Deck Oven Special',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'sp3',
      name: 'Smoked Burrata & Charred Peach',
      description: 'Local artisanal burrata, wood-grilled yellow peaches, basil oil, and reduction of 12-year Modena balsamic on seeded sourdough.',
      price: 17.0,
      formattedPrice: '$17.00',
      category: 'specials',
      badge: 'Chef Feature',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=85&w=800',
    },
  ],

  gallery: [
    {
      id: 'g1',
      title: 'The Charred Oak Counter',
      category: 'Interior Architecture',
      aspect: 'landscape-large',
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=85&w=1600',
      caption: 'Custom reclaimed timber and scorched oak wood bar crafted for unhurried service.',
    },
    {
      id: 'g2',
      title: 'The Solarium Corner',
      category: 'Atmosphere & Light',
      aspect: 'portrait-tall',
      src: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&q=85&w=1200',
      caption: 'Morning sun filtering across our library shelves and botanical nook.',
    },
    {
      id: 'g3',
      title: 'Deck Oven Sourdough',
      category: 'Artisanal Bakery',
      aspect: 'square',
      src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=1000',
      caption: '48-hour fermented wild mother sourdough, blistering under 250°C stone heat.',
    },
    {
      id: 'g4',
      title: 'Extraction Bar',
      category: 'Coffee Craft',
      aspect: 'wide',
      src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=85&w=1600',
      caption: 'Custom matte black 3-group espresso machine and precision manual brew station.',
    },
    {
      id: 'g5',
      title: 'Cast Bronze Details',
      category: 'Finishes & Materials',
      aspect: 'portrait-regular',
      src: 'https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&q=85&w=1000',
      caption: 'Tactile brass cutlery, unglazed stoneware ceramics, and linen table napery.',
    },
    {
      id: 'g6',
      title: 'Dusk at Ember & Oak',
      category: 'Evening Intimacy',
      aspect: 'landscape-large',
      src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=85&w=1600',
      caption: 'Low ambient amber lighting, acoustic warmth, and late pour-overs.',
    },
  ],

  socialPosts: [
    {
      id: 's1',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=800',
      likes: '1.2k',
      caption: 'Fresh out of the deck oven: Cardamom knots and sourdough batards at 7:35 AM.',
      date: '2h ago',
    },
    {
      id: 's2',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=85&w=800',
      likes: '890',
      caption: 'Today’s single origin feature: Washed Geisha from Huila micro-lots.',
      date: '1d ago',
    },
    {
      id: 's3',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=85&w=800',
      likes: '2.4k',
      caption: 'Caramelized to perfection. The Basque slice that started it all.',
      date: '2d ago',
    },
    {
      id: 's4',
      image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&q=85&w=800',
      likes: '960',
      caption: 'Quiet afternoon light in the solarium. Bring a book and stay awhile.',
      date: '3d ago',
    },
    {
      id: 's5',
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=85&w=800',
      likes: '1.5k',
      caption: 'Micro-foam calibration with barista lead Julian. 62°C perfection.',
      date: '4d ago',
    },
    {
      id: 's6',
      image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=85&w=800',
      likes: '1.8k',
      caption: 'Acoustic evening sessions. Low lights, slow conversations, warm cups.',
      date: '5d ago',
    },
  ],
};

/**
 * PITCH PRESETS:
 * Demonstrates how this exact template seamlessly rebrands for different international clients!
 */
export const pitchPresets: PitchPreset[] = [
  {
    id: 'ember-and-oak',
    title: 'Ember & Oak',
    city: 'SoHo, New York',
    tagline: 'Coffee. Conversation. Crafted Slowly.',
    heroImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=85&w=2400',
    accentColor: '#c69255',
    config: defaultCafeConfig,
  },
  {
    id: 'velvet-and-vine',
    title: 'Velvet & Vine',
    city: 'Notting Hill, London',
    tagline: 'Artisan Bistro, Natural Wines & Espresso.',
    heroImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=85&w=2400',
    accentColor: '#b87d60',
    config: {
      brand: {
        name: "VELVET & VINE",
        tagline: "Artisan Bistro, Natural Wines & Espresso.",
        subTagline: "Botanical Dining & Roastery",
        shortBio: "A leafy conservatory celebrating biodynamic small plates, heritage fermentations, and specialty pour-overs in West London.",
        establishedYear: "EST. 2023",
        currencySymbol: "£",
      },
      contact: {
        ...defaultCafeConfig.contact,
        address: {
          line1: "42 Westbourne Grove",
          line2: "Notting Hill",
          city: "London",
          state: "Greater London",
          country: "United Kingdom",
          pincode: "W11 2RG",
          coordinates: "51.5155° N, 0.1989° W",
        },
        phone: "+44 20 7946 0192",
        email: "concierge@velvetandvine-demo.co.uk",
        instagramHandle: "@velvetandvine.ldn",
      },
    },
  },
  {
    id: 'botanical-hearth',
    title: 'Atelier Botanique',
    city: 'Le Marais, Paris',
    tagline: 'Greenhouse Micro-Roastery & Wood-Fired Bakes.',
    heroImage: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=85&w=2400',
    accentColor: '#8a9a5b',
    config: {
      brand: {
        name: "ATELIER BOTANIQUE",
        tagline: "Greenhouse Micro-Roastery & Wood-Fired Bakes.",
        subTagline: "Highland Coffee & Open Hearth",
        shortBio: "Surrounded by lush flora and historic Parisian stone, serving natural ferments, sourdough pastries, and single-estate roasts.",
        establishedYear: "EST. 2024",
        currencySymbol: "€",
      },
      contact: {
        ...defaultCafeConfig.contact,
        address: {
          line1: "18 Rue des Francs-Bourgeois",
          line2: "Le Marais",
          city: "Paris",
          state: "Île-de-France",
          country: "France",
          pincode: "75004",
          coordinates: "48.8575° N, 2.3592° E",
        },
        phone: "+33 1 42 68 55 00",
        email: "bonjour@atelierbotanique-demo.fr",
        instagramHandle: "@atelierbotanique.paris",
      },
    },
  },
];
