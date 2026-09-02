import { CafeConfig, PitchPreset } from '../types';

/**
 * =========================================================================
 * EMBER & OAK — MASTER CAFE CONFIGURATION
 * =========================================================================
 * 
 * CLIENT REBRANDING QUICK-START GUIDE (15–30 MINUTES):
 * To personalize this entire website for a new international café or restaurant client:
 * 
 * 1. BRAND IDENTITY: Update `brand` below (name, tagline, subTagline, shortBio, whyVisit, currencySymbol).
 * 2. CONTACT & LOCATION: Update `contact` (address, phone, email, googleMapsUrl, orderingUrl, bookingUrl).
 * 3. SOCIAL PROOF: Update `reviews` (Google rating, count, customer quotes, and Google Maps reviews link).
 * 4. MENU & PRICING: Update `menuCategories` and `menuItems` (categorized under coffee, breakfast, bakes, desserts, specials).
 * 5. CINEMATIC IMAGERY: Replace image URLs in `imagery` and `gallery` with the client's high-resolution photography.
 * 
 * Every section, navigation item, CTA button, modal, footer element, and SEO tag
 * automatically updates from this single source of truth!
 */

export const defaultCafeConfig: CafeConfig = {
  brand: {
    name: "EMBER & OAK",
    tagline: "Coffee. Conversation. Crafted Slowly.",
    subTagline: "Specialty Roastery & Artisanal Kitchen",
    shortBio: "An intimate sanctuary designed for the art of unhurried mornings, single-origin extractions, and quiet architectural luxury in the heart of Haryana.",
    whyVisit: "Single-origin micro-lots roasted in-house, 48-hour cold-fermented wild sourdough, and slow morning rituals in an intimate architectural space.",
    establishedYear: "EST. 2024",
    currencySymbol: "₹",
  },

  contact: {
    address: {
      line1: "Sector 11, Model Town Extension",
      line2: "Near Grand Trunk Heritage Corridor",
      city: "Panipat",
      state: "Haryana",
      country: "India",
      pincode: "132103",
      coordinates: "29.3909° N, 76.9635° E",
    },
    phone: "+91 91402 25637",
    email: "hello@emberandoak.in",
    whatsappNumber: "+919140225637",
    whatsappMessage: "Hey, I would like to book a seat at your cafe",
    swiggyUrl: "https://www.swiggy.com",
    zomatoUrl: "https://www.zomato.com",
    orderingUrl: "https://www.swiggy.com",
    bookingUrl: "https://wa.me/919140225637?text=Hey,%20I%20would%20like%20to%20book%20a%20seat%20at%20your%20cafe",
    instagramHandle: "@emberandoak",
    instagramUrl: "https://instagram.com",
    googleMapsUrl: "https://maps.google.com/?q=Panipat+Haryana",
    hours: {
      days: "Monday — Sunday",
      time: "8:00 AM — 11:00 PM",
      kitchenClose: "Kitchen closes at 10:15 PM",
    },
  },

  reviews: {
    rating: 4.8,
    maxRating: 5.0,
    reviewCount: "350+ Google reviews",
    googleReviewsUrl: "https://maps.google.com/?q=Panipat+Haryana",
    summary: "Consistently rated the highest tier specialty coffee destination and artisanal bakery in Haryana.",
    items: [
      {
        id: "r1",
        author: "Rohan Malhotra",
        rating: 5,
        date: "2 weeks ago",
        visitContext: "Architect & Studio Lead · Regular Guest",
        quote: "The single-origin Ethiopian pour-over and the silence of the solarium make this my sanctuary. You can immediately feel the architectural intention in every charred timber joint and every extraction.",
      },
      {
        id: "r2",
        author: "Dr. Ananya Sharma",
        rating: 5,
        date: "1 month ago",
        visitContext: "Specialty Coffee Enthusiast",
        quote: "Finally, a genuine third-wave café that calibrates extraction temperature, water minerals, and bean elevation with absolute reverence. The Basque cheesecake is nothing short of otherworldly.",
      },
      {
        id: "r3",
        author: "Kabir & Meera Sethi",
        rating: 5,
        date: "3 weeks ago",
        visitContext: "Weekend Brunch Regulars",
        quote: "The 48-hour cold-fermented wild sourdough with whipped ricotta and poached figs on a Sunday morning is our non-negotiable ritual. Warm, hospitable, and beautifully unhurried.",
      },
    ],
  },

  featuredDish: {
    label: "TODAY'S OBSESSION",
    name: "Burnt Basque Cheesecake",
    price: 320,
    formattedPrice: "₹320",
    description: "Baked at high heat for a caramelized, dark umber crust that surrenders to a silken, molten core infused with whole Madagascar bourbon vanilla pods.",
    origin: "San Sebastián Heritage · Cultured Dairy",
    pairing: "Pairs seamlessly with our 18-hour Ethiopia Yirgacheffe Cold Brew",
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
      sublabel: "Direct-trade micro-lots sourced from Chikmagalur & Yirgacheffe",
    },
    {
      value: "24 SEATS",
      label: "INTIMATE DINING ROOM",
      sublabel: "Acoustically tuned for low murmur and deep conversation",
    },
  ],

  atmosphereMoments: [
    {
      time: "08:00",
      period: "MORNING",
      title: "Solitary Light & Fresh Grinds",
      tagline: "Coffee, golden sunlight, and quiet tables.",
      description: "The dawn light slices through the fluted oak glass. The grinder hums quietly. Crisp air carries the scent of cardamom bakes straight from the stone deck ovens. A sacred hour for readers and solo thinkers.",
      ambientLight: "Dawn Amber · 2700K Soft Glow",
      image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=85&w=1600",
      badge: "Quiet Hours",
    },
    {
      time: "15:30",
      period: "AFTERNOON",
      title: "The Warm Murmur of Creative Minds",
      tagline: "Conversations, pour-overs, and artisan plates.",
      description: "Sunlight softens to honeyed amber. Laptops open on charred teak tables, porcelain cups clinking gently against hand-thrown saucers. Cold brew steeping slowly in glass towers.",
      ambientLight: "Golden Hour · Natural Diffused",
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&q=85&w=1600",
      badge: "Lively Energy",
    },
    {
      time: "21:00",
      period: "EVENING",
      title: "Intimacy Under Low Tungsten",
      tagline: "Dessert, warm candlelight, and slow conversations.",
      description: "The street outside slows to silence. Inside, candlelight dances over brass tabletops. Decaf pour-overs, botanical infusions, and Basque cheesecake shared across whispered stories.",
      ambientLight: "Tungsten & Beeswax · Intimate Velvet",
      image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=85&w=1600",
      badge: "Nocturne Mood",
    },
  ],

  menuCategories: [
    { id: 'coffee', label: 'COFFEE', countNote: 'Single Origin & Signatures' },
    { id: 'breakfast', label: 'BREAKFAST', countNote: 'Served till 2:00 PM' },
    { id: 'bakes', label: 'BAKES', countNote: 'Fresh out of the deck oven' },
    { id: 'desserts', label: 'DESSERTS', countNote: 'Small batch confectionery' },
    { id: 'specials', label: 'SPECIALS', countNote: 'Seasonal chef & roaster creations' },
  ],

  menuItems: [
    // Coffee
    {
      id: 'c1',
      name: 'Espresso',
      description: 'Double shot extraction from our estate Chikmagalur micro-lot. Notes of dark cacao, orange zest, and toasted hazelnut.',
      price: 140,
      formattedPrice: '₹140',
      category: 'coffee',
      originNotes: '1,400 MASL · Washed Process',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c2',
      name: 'Cappuccino',
      description: 'Silky micro-foam poured over a dense double ristretto with a dusted dusting of raw cinnamon bark.',
      price: 190,
      formattedPrice: '₹190',
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c3',
      name: 'Flat White',
      description: 'Short, intense, and velvety. Double espresso folded into finely textured whole farm milk.',
      price: 210,
      formattedPrice: '₹210',
      category: 'coffee',
      badge: 'Barista Choice',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c4',
      name: 'Cold Brew',
      description: '18-hour cold steeped heirloom beans. Crisp acidity, subtle notes of dried blackcurrant and wild wildflower honey.',
      price: 230,
      formattedPrice: '₹230',
      category: 'coffee',
      badge: '18hr Steep',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c5',
      name: 'Smoked Vanilla Latte',
      description: 'House-smoked Madagascar vanilla bean syrup, espresso, and creamy oat milk with a touch of flaked sea salt.',
      price: 250,
      formattedPrice: '₹250',
      category: 'coffee',
      badge: 'Signature',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'c6',
      name: 'Aeropress Single Origin',
      description: 'Hand-pressed pour-over using light-roast Ethiopian Yirgacheffe. Jasmine florals and sweet bergamot finish.',
      price: 240,
      formattedPrice: '₹240',
      category: 'coffee',
      originNotes: 'Manual Brew Bar',
      image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=85&w=800',
    },

    // Breakfast
    {
      id: 'b1',
      name: 'Avocado Sourdough',
      description: 'Crushed Hass avocado on toasted 48-hour sourdough, sheep’s milk feta, toasted pepitas, and cold-pressed chili oil.',
      price: 340,
      formattedPrice: '₹340',
      category: 'breakfast',
      badge: 'Popular',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'b2',
      name: 'Wild Mushroom Tartine',
      description: 'Pan-roasted oyster & shiitake mushrooms over whipped garlic ricotta, thyme butter, and sourdough crisp.',
      price: 380,
      formattedPrice: '₹380',
      category: 'breakfast',
      badge: 'Chef Special',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'b3',
      name: 'Baked Shakshuka Skillet',
      description: 'Slow-simmered San Marzano tomatoes, charred bell peppers, two pasture eggs, and grilled focaccia for dipping.',
      price: 360,
      formattedPrice: '₹360',
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'b4',
      name: 'Whipped Ricotta & Fig Brioche',
      description: 'Toasted handmade brioche, house-churned ricotta, seasonal poached figs, and smoked pine honey drizzle.',
      price: 320,
      formattedPrice: '₹320',
      category: 'breakfast',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=800',
    },

    // Bakes
    {
      id: 'k1',
      name: 'Truffle Croissant',
      description: 'Laminated French Normandy butter pastry infused with black summer truffle cream and aged Gruyère crust.',
      price: 260,
      formattedPrice: '₹260',
      category: 'bakes',
      badge: 'Fresh Daily',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'k2',
      name: 'Cardamom Knot Bun',
      description: 'Traditional Nordic braided sweet dough with freshly cracked green cardamom seeds and caramelized pearl sugar.',
      price: 180,
      formattedPrice: '₹180',
      category: 'bakes',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'k3',
      name: 'Pain au Chocolat',
      description: 'Double batons of 70% Valrhona dark chocolate encased in eighty-one paper-thin butter layers.',
      price: 220,
      formattedPrice: '₹220',
      category: 'bakes',
      image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'k4',
      name: 'Rosemary & Sea Salt Focaccia',
      description: 'High-hydration dough generously dimpled with Ligurian extra virgin olive oil and hand-harvested Maldon flakes.',
      price: 190,
      formattedPrice: '₹190',
      category: 'bakes',
      image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&q=85&w=800',
    },

    // Desserts
    {
      id: 'd1',
      name: 'Basque Cheesecake',
      description: 'Our iconic burnt cheesecake. Scorched caramelized top, creamy custard interior, and Tahitian vanilla aroma.',
      price: 320,
      formattedPrice: '₹320',
      category: 'desserts',
      badge: "House Classic",
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'd2',
      name: 'Chocolate Sea Salt Cookie',
      description: 'Baked to order with molten pockets of dark Belgian chocolate, crisp edges, chewy center, and sea salt crystals.',
      price: 150,
      formattedPrice: '₹150',
      category: 'desserts',
      badge: 'Warm & Chewy',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'd3',
      name: 'Espresso Tiramisu Verrine',
      description: 'Savoiardi soaked in our house Ethiopian espresso, whipped mascarpone zabaglione, and raw Dutch cocoa dusting.',
      price: 290,
      formattedPrice: '₹290',
      category: 'desserts',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'd4',
      name: 'Meyer Lemon Olive Oil Cake',
      description: 'Tender crumb enriched with estate olive oil, fresh lemon thyme syrup, and crème fraîche dollop.',
      price: 270,
      formattedPrice: '₹270',
      category: 'desserts',
      image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=85&w=800',
    },

    // Seasonal Specials
    {
      id: 'sp1',
      name: 'Cascara Rose Fizz',
      description: 'Sparkling cascara tea elixir infused with Damascus rose petals, pink peppercorn syrup, and chilled single-estate espresso float.',
      price: 260,
      formattedPrice: '₹260',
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
      price: 240,
      formattedPrice: '₹240',
      category: 'specials',
      badge: 'Deck Oven Special',
      isSignature: true,
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=800',
    },
    {
      id: 'sp3',
      name: 'Smoked Burrata & Charred Peach',
      description: 'Local artisanal burrata, wood-grilled yellow peaches, basil oil, and reduction of 12-year balsamic on warm seeded sourdough.',
      price: 390,
      formattedPrice: '₹390',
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
      caption: 'Custom reclaimed teak and scorched oak wood bar crafted by local artisans.',
      locationNote: 'Main Bar & Roasting Station',
    },
    {
      id: 'g2',
      title: 'Morning Extraction Ritual',
      category: 'Specialty Coffee',
      aspect: 'portrait-tall',
      src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=85&w=1000',
      caption: 'Heirloom Ethiopian Yirgacheffe dripping slowly at 93.5 degrees Celsius.',
      locationNote: 'Pour-Over Counter',
    },
    {
      id: 'g3',
      title: 'Deck Oven Laminations',
      category: 'Artisanal Bakery',
      aspect: 'square',
      src: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=85&w=1000',
      caption: 'Eighty-one butter layers resting before the morning bake.',
      locationNote: 'Pastry Kitchen',
    },
    {
      id: 'g4',
      title: 'Sunlit Reading Alcove',
      category: 'Atmosphere',
      aspect: 'portrait-regular',
      src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=85&w=1000',
      caption: 'Diffused northern light over raw linen cushions and vintage design monographs.',
      locationNote: 'South Solarium',
    },
    {
      id: 'g5',
      title: 'Hand-Thrown Tableware',
      category: 'Details',
      aspect: 'wide',
      src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=85&w=1600',
      caption: 'Custom stoneware ceramics made specifically for our espresso cups and plates.',
      locationNote: 'Service Detail',
    },
    {
      id: 'g6',
      title: 'Nocturne Ambiance',
      category: 'Evening Intimacy',
      aspect: 'portrait-tall',
      src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=85&w=1000',
      caption: 'Low-voltage brass lighting reflecting across polished terrazzo flooring.',
      locationNote: 'Evening Lounge',
    },
  ],

  socialPosts: [
    {
      id: 's1',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=800',
      likes: '1.2k',
      caption: 'Fresh out of the oven: Cardamom knots and sourdough batards at 8:05 AM.',
      date: '2h ago',
    },
    {
      id: 's2',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=85&w=800',
      likes: '890',
      caption: 'Today’s single origin feature: Washed Geisha from Chikmagalur hills.',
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
      caption: 'Micro-foam calibration with barista head Arjun. 62°C perfection.',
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
 * Used by the sales demonstrator to showcase how this exact template rebrands
 * instantaneously for different prospective café clients!
 */
export const pitchPresets: PitchPreset[] = [
  {
    id: 'ember-and-oak',
    title: 'Ember & Oak',
    city: 'Panipat, Haryana',
    tagline: 'Coffee. Conversation. Crafted Slowly.',
    heroImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=85&w=2400',
    accentColor: '#c69255',
    config: defaultCafeConfig,
  },
  {
    id: 'velvet-and-vine',
    title: 'Velvet & Vine',
    city: 'Sunder Nagar, New Delhi',
    tagline: 'Artisan Bistro, Natural Wines & Espresso.',
    heroImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=85&w=2400',
    accentColor: '#b87d60',
    config: {
      brand: {
        name: "VELVET & VINE",
        tagline: "Artisan Bistro, Natural Wines & Espresso.",
        subTagline: "Botanical Dining & Roastery",
        shortBio: "A leafy conservatory celebrating biodynamic plates, heritage fermentations, and specialty pour-overs in South Delhi.",
        establishedYear: "EST. 2023",
        currencySymbol: "₹",
      },
      contact: {
        ...defaultCafeConfig.contact,
        address: {
          line1: "14 Sunder Nagar Market",
          line2: "Near Delhi Golf Club",
          city: "New Delhi",
          state: "Delhi",
          country: "India",
          pincode: "110003",
          coordinates: "28.5995° N, 77.2407° E",
        },
        phone: "+91 99112 33445",
        email: "concierge@velvetandvine.in",
        instagramHandle: "@velvetandvine.delhi",
      },
    },
  },
  {
    id: 'botanical-roast',
    title: 'The Botanical Roast',
    city: 'Sector 9, Chandigarh',
    tagline: 'Greenhouse Micro-Roastery & Farm Table.',
    heroImage: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=85&w=2400',
    accentColor: '#8a9a5b',
    config: {
      brand: {
        name: "BOTANICAL ROAST",
        tagline: "Greenhouse Micro-Roastery & Farm Table.",
        subTagline: "Highland Coffee & Open Fire Bakes",
        shortBio: "Surrounded by lush ferns and architectural glass, serving cold ferments, wood-fired sourdough, and single estate roasts.",
        establishedYear: "EST. 2025",
        currencySymbol: "₹",
      },
      contact: {
        ...defaultCafeConfig.contact,
        address: {
          line1: "Inner Market, Sector 9-D",
          line2: "Corbusier Architecture District",
          city: "Chandigarh",
          state: "Punjab",
          country: "India",
          pincode: "160009",
          coordinates: "30.7415° N, 76.7681° E",
        },
        phone: "+91 98140 12345",
        email: "hello@botanicalroast.in",
        instagramHandle: "@botanicalroast.chd",
      },
    },
  },
];
