import { PortfolioItem, Venue, ServiceItem, Testimonial, DecorElement } from '../types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'The Royal Poruwa & Sunset Gala',
    category: 'wedding',
    location: 'Anantara Peace Haven, Tangalle',
    region: 'bentota',
    guests: 320,
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'A cliffside coastal celebration integrating custom hand-carved lotus Poruwa staging, over 5,000 white jasmine vines, traditional Kandyan Ves drummers, and a 7-course seafood gastronomy pairing.',
    highlights: ['Bespoke Golden Poruwa', '20 Magul Bera Drummers', 'Fireworks over Ocean', 'Michelin-Inspired Banquet'],
    year: '2024'
  },
  {
    id: 'p2',
    title: 'Shangri-La Diamond Jubilee Gala',
    category: 'gala',
    location: 'Shangri-La Hotel, Colombo',
    region: 'colombo',
    guests: 500,
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An opulent black-tie charity gala featuring 12-meter crystal chandelier cascades, automated moving light trusses, live symphony orchestrations, and high-end mahogany seating.',
    highlights: ['3D Projection Mapping', 'Custom Crystal Canopy', 'Gourmet 5-Course Dinner', 'VVIP Guest Management'],
    year: '2024'
  },
  {
    id: 'p3',
    title: 'Colonial Heritage Soirée',
    category: 'destination',
    location: 'Amangalla, Galle Fort',
    region: 'galle',
    guests: 180,
    imageUrl: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1200&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Set inside the historic UNESCO World Heritage Galle Fort. Warm amber candle lit courtyard banquet with antique Dutch-period decor elements and acoustic string quartets.',
    highlights: ['Historic Courtyard Layout', 'Antique Brass Lamps', '7000 Floating Candles', 'Vintage Car Procession'],
    year: '2023'
  },
  {
    id: 'p4',
    title: 'High-Country Tea Estate Symphony',
    category: 'wedding',
    location: 'Ceylon Tea Trails, Nuwara Eliya',
    region: 'nuwara-eliya',
    guests: 120,
    imageUrl: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Mist-shrouded mountain luxury surrounded by emerald tea slopes. Glass-domed pavilion equipped with climate control, warm timber accents, and organic botanical floral installations.',
    highlights: ['Glass-Heated Pavilion', 'Emerald Botanical Theme', 'Helicopter Bride Arrival', 'Bespoke Ceylon Tea Bar'],
    year: '2024'
  },
  {
    id: 'p5',
    title: 'South Asian FinTech Global Summit',
    category: 'corporate',
    location: 'Cinnamon Life Integrated Resort, Colombo',
    region: 'colombo',
    guests: 850,
    imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'High-tech corporate summit featuring 4K LED curved screens, spatial audio design, biometric delegate registration, and a gala dinner with interactive laser shows.',
    highlights: ['Seamless Biometric Entry', '4K Curved Screen Stage', 'VIP Lounge Suites', 'Full Simultaneous Translation'],
    year: '2024'
  },
  {
    id: 'p6',
    title: 'Golden Sunset Pavilion Nuptials',
    category: 'destination',
    location: 'Cinnamon Bentota Beach Resort',
    region: 'bentota',
    guests: 220,
    imageUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Geoffrey Bawa architectural masterpiece venue transformed with custom golden timber arches, white floral carpets, and live saxophone jazz by the ocean.',
    highlights: ['Geoffrey Bawa Architecture', 'Custom Timber Arches', 'Beachfront Lounge', 'Fire Dancing Finale'],
    year: '2023'
  }
];

export const VENUES: Venue[] = [
  {
    id: 'v1',
    name: 'Shangri-La Ballroom',
    region: 'Colombo',
    category: 'Ballroom',
    capacity: 1500,
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    locationDetails: 'Galle Face Green Promenade, Colombo 02',
    features: ['Pillarless Grand Ballroom', 'Oceanfront Lawn', 'State-of-art Rigging', 'Helipad Access'],
    priceTier: 'Royal Reserve',
    description: 'Sri Lanka’s largest pillar-less ballroom overlooking the Indian Ocean. Ideal for high-profile galas, royal weddings, and international conventions.'
  },
  {
    id: 'v2',
    name: 'Anantara Peace Haven Resort',
    region: 'Tangalle / Bentota',
    category: 'Beachfront',
    capacity: 450,
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    rating: 4.95,
    locationDetails: 'Goyambokka Estate, Tangalle',
    features: ['Private Cliffside Beach', 'Secluded Ocean Pavilions', 'Luxury Villa Suites', 'Ayurvedic Spa Onsite'],
    priceTier: 'Ultra-Luxury',
    description: 'Perched on a rocky cliff along Sri Lanka’s southern coast, surrounded by 22 acres of coconut palm groves and golden sands.'
  },
  {
    id: 'v3',
    name: 'Amangalla Heritage Fort',
    region: 'Galle Fort',
    category: 'Heritage Fort',
    capacity: 200,
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    locationDetails: '10 Church Street, Fort, Galle',
    features: ['17th Century Dutch Architecture', 'Frangipani Garden', 'Verandah Dining', 'Bespoke Vintage Style'],
    priceTier: 'Royal Reserve',
    description: 'An iconic heritage property steeped in history, providing an intimate, timeless atmosphere for elite celebrations.'
  },
  {
    id: 'v4',
    name: 'Ceylon Tea Trails Bungalows',
    region: 'Nuwara Eliya',
    category: 'Tea Estate',
    capacity: 150,
    imageUrl: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
    rating: 4.92,
    locationDetails: 'Hatton, Central Highlands',
    features: ['Restored Colonial Tea Bungalows', 'Lakeside Lawns', 'Helicopter Transfer', 'Personalized Butler Service'],
    priceTier: 'Ultra-Luxury',
    description: 'The world’s first tea bungalow resort in the UNESCO World Heritage Central Highlands. Crisp mountain breeze and breathtaking tea valley vistas.'
  },
  {
    id: 'v5',
    name: 'Heritance Kandalama',
    region: 'Kandy / Dambulla',
    category: 'Lakeside Sanctuary',
    capacity: 350,
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    rating: 4.88,
    locationDetails: 'Kandalama Lake, Dambulla',
    features: ['Sigiriya Rock Fortress Views', 'Eco-Architectural Marvel', 'Infinity Lake Pools', 'Cliffside Deck'],
    priceTier: 'Luxury',
    description: 'Designed by legendary architect Geoffrey Bawa, seamless integration with jungle cliffs overlooking the ancient Sigiriya fortress.'
  },
  {
    id: 'v6',
    name: 'Cinnamon Grand Oak Room',
    region: 'Colombo',
    category: 'Ballroom',
    capacity: 800,
    imageUrl: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80',
    rating: 4.85,
    locationDetails: '77 Galle Road, Colombo 03',
    features: ['Central City Location', 'Custom Illumination System', 'Executive Lounge', 'Master Chef Brigade'],
    priceTier: 'Luxury',
    description: 'The golden standard of Colombo indoor luxury. Celebrated for world-class culinary finesse and immaculate hospitality.'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Bespoke Royal Weddings',
    subtitle: 'From Hand-Carved Poruwa Ceremonies to Oceanfront Receptions',
    description: 'We weave timeless Sri Lankan traditions with contemporary high-fashion aesthetics. Every element—from traditional Jayamangala Gatha chorales to golden floral canopies—is meticulously curated.',
    iconName: 'Crown',
    features: ['Custom Poruwa & Stage Fabrication', 'Traditional Kandyan & Sabaragamuwa Dancers', 'Signature Floral Installations', 'Full Bridal Concierge'],
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's2',
    title: 'High-Society Galas & Banquets',
    subtitle: 'Opulent Black-Tie Affairs & Charity Balls',
    description: 'Exquisite gala management tailored for diplomats, luxury brands, and philanthropic foundations. Featuring custom lighting rigs, crystal chandeliers, and world-class entertainment.',
    iconName: 'Sparkles',
    features: ['Architectural Lighting & 3D Mapping', 'VIP Protocol & Security Coordination', 'Sommelier & Michelin Guest Chefs', 'Custom Invitations & Gifting'],
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's3',
    title: 'Destination Events & Travel Concierge',
    subtitle: 'Seamless Luxury for Global Jetsetters',
    description: 'Full end-to-end event production for international clients celebrating in Sri Lanka. Helicopter charters, luxury villa buyouts, private jet logistics, and bespoke island tours.',
    iconName: 'Compass',
    features: ['Private Jet & Helicopter Charters', 'Luxury Resort Villa Buyouts', 'Guest VVIP Airport Transfers', 'Bespoke Excursion Itineraries'],
    imageUrl: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's4',
    title: '3D Spatial Planning & Scenic Design',
    subtitle: 'Photorealistic Renderings & Interactive Floorplans',
    description: 'Preview your event in full 3D before a single flower is placed. Our in-house architectural team crafts spatial layouts, seating flow, and lighting simulations.',
    iconName: 'Layers',
    features: ['3D CAD Floorplan Simulation', 'Virtual Reality Walkthroughs', 'Custom Stage & Truss Design', 'Acoustic Sound Mapping'],
    imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Visakha & Sanjeev Aluwihare',
    eventTitle: 'Destination Wedding in Tangalle',
    location: 'Anantara Tangalle',
    quote: 'Royal Gala turned our dream oceanfront wedding into a masterpiece. The golden lotus Poruwa standing over the sea took our 300 international guests’ breath away. Indispensable professionalism!',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    year: '2024'
  },
  {
    id: 't2',
    clientName: 'Sir Rohan & Lady De Silva',
    eventTitle: 'Golden Jubilee Charity Ball',
    location: 'Shangri-La Colombo',
    quote: 'The level of sophistication was unparalleled in Sri Lanka. From the 12-meter crystal drops to the flawless protocol for foreign diplomats, Royal Gala set the standard.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    year: '2024'
  },
  {
    id: 't3',
    clientName: 'Julian & Camilla Thorne',
    eventTitle: 'High Country Tea Estate Soirée',
    location: 'Tea Trails Nuwara Eliya',
    quote: 'Planning a Sri Lankan destination wedding from London felt daunting until we partnered with Royal Gala. Their AI concierge and 3D floorplan tool gave us total confidence.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    year: '2023'
  }
];

export const AVAILABLE_DECOR_ELEMENTS: DecorElement[] = [
  { id: 'el-poruwa', name: 'Royal Lotus Poruwa', category: 'stage', icon: '🏛️', width: 3, height: 2, description: 'Hand-carved wooden Poruwa with gold lotus leaf filigree' },
  { id: 'el-oil-lamp', name: 'Traditional Brass Oil Lamp', category: 'cultural', icon: '🪔', width: 1, height: 1, description: '7-tiered ceremonial Sri Lankan brass oil lamp' },
  { id: 'el-table-10', name: 'VIP Round Table (10 Seat)', category: 'seating', icon: '⭕', width: 2, height: 2, description: '10-person round banquet table with silk linen' },
  { id: 'el-head-table', name: 'Royal Head Table (12 Seat)', category: 'seating', icon: '🛋️', width: 4, height: 1, description: 'Elevated head table with floral cascade runner' },
  { id: 'el-floral-arch', name: 'White Jasmine Arch', category: 'floral', icon: '🌸', width: 3, height: 1, description: 'Grand entrance arch with fresh orchids and jasmine' },
  { id: 'el-chandelier', name: 'Crystal Chandelier Truss', category: 'lighting', icon: '💡', width: 2, height: 2, description: 'Overhead crystal chandelier with dimmable warm gold LEDs' },
  { id: 'el-dance-floor', name: 'Monogrammed Dance Floor', category: 'stage', icon: '💃', width: 4, height: 3, description: 'Seamless white glossy dance floor with golden monogram' },
];
