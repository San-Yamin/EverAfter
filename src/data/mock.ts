export type Vendor = {
  id: number
  name: string
  category: string
  rating: number
  verified: boolean
  startingPrice: number
  location: string
  image: string
  description: string
}

export type WeddingPackage = {
  id: number
  title: string
  vendorName: string
  verified: boolean
  image: string
  priceMMK: number
  categories: string[]
  includes: string[]
  limitedTime?: boolean
}

export const categories = [
  'Makeup',
  'Venue',
  'Photography',
  'Videography',
  'Florist',
  'Catering',
  'Bridal Wear',
  'Groom Styling',
  'Live Music',
  'Decor',
  'Invitations',
  'Transport',
  'Health',
  'Honeymoon',
  'Jewelry',
]

export const weddingPackages: WeddingPackage[] = [
  {
    id: 101,
    title: 'Royal Gold Combo',
    vendorName: 'EverAfter Premium Studio',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 12800000,
    categories: ['Full Combo', 'Luxury', 'Photography', 'Venue'],
    includes: ['🍽 Catering for 300 guests', '📸 Full-day photo + video', '💄 Bridal makeup + touch-up'],
    limitedTime: true,
  },
  {
    id: 102,
    title: 'Classic Bliss Package',
    vendorName: 'Lotus Wedding Collective',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 8200000,
    categories: ['Full Combo', 'Budget-Friendly', 'Venue'],
    includes: ['🏛 Ballroom venue setup', '🍽 Standard catering menu', '🎀 Stage and floral decoration'],
  },
  {
    id: 103,
    title: 'Signature Photo & Glam',
    vendorName: 'Golden Hour Studio',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 5600000,
    categories: ['Photography', 'Luxury', 'Makeup'],
    includes: ['📸 Cinematic pre-wedding photos', '🎥 Highlight teaser reel', '💄 HD bridal makeup session'],
  },
  {
    id: 104,
    title: 'Grand Venue Celebration',
    vendorName: 'Royal Hall Events',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 16900000,
    categories: ['Venue', 'Luxury', 'Decoration'],
    includes: ['🏛 Premium ballroom + lighting', '🌸 Floral tunnel entrance', '🎤 Live emcee coordination'],
    limitedTime: true,
  },
  {
    id: 105,
    title: 'Smart Budget Wedding',
    vendorName: 'Mingalar Services',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 3900000,
    categories: ['Budget-Friendly', 'Catering', 'Decoration'],
    includes: ['🍽 Catering for 150 guests', '🎀 Essential stage decor', '🚗 Bride transport arrangement'],
  },
  {
    id: 106,
    title: 'Elite All-Star Experience',
    vendorName: 'KBZ Signature Partners',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 24500000,
    categories: ['Full Combo', 'Luxury', 'Entertainment'],
    includes: ['🎶 Live band + sound system', '🍽 Premium catering station', '📸 Drone and cinematic coverage'],
  },
  {
    id: 107,
    title: 'Couture Bridal Ensemble',
    vendorName: 'Silk Rose Bridal',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 3200000,
    categories: ['Clothing', 'Luxury'],
    includes: ['Custom gown design + fittings', 'Veil and accessory styling', 'Two alteration appointments'],
  },
  {
    id: 108,
    title: 'Modern Tailored Bride Set',
    vendorName: 'Ivory Tailor House',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1594938328870-9623159c8c99?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 2850000,
    categories: ['Clothing'],
    includes: ['Tailored bridal suit or gown', 'Fabric consultation and swatches', 'Three fitting sessions'],
  },
  {
    id: 109,
    title: 'Aurelia Diamond Heritage Set',
    vendorName: 'Aurelia Jewel House',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 6800000,
    categories: ['Jewelry', 'Luxury'],
    includes: ['Diamond engagement ring', 'Gold wedding bands', 'Certification and warranty'],
  },
  {
    id: 110,
    title: 'Lumiere Bridal Sparkle',
    vendorName: 'Lumiere Diamonds',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 5200000,
    categories: ['Jewelry'],
    includes: ['Pear-cut diamond set', 'Engraving option', 'Lifetime polish service'],
  },
  {
    id: 111,
    title: 'Azure Isles Romance Escape',
    vendorName: 'Azure Isles Travel',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 6200000,
    categories: ['Honeymoon'],
    includes: ['4-star ocean villa stay', 'Airport transfers', 'Daily breakfast and sunset dinner', 'Island tour'],
  },
  {
    id: 112,
    title: 'Sunset Cove Bliss Journey',
    vendorName: 'Sunset Cove Escapes',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 7200000,
    categories: ['Honeymoon', 'Luxury'],
    includes: ['Private beachfront suite', 'Couples spa session', 'Guided island experience', 'Airport pickup'],
  },
  {
    id: 113,
    title: 'Ivory Ride Signature Convoy',
    vendorName: 'Ivory Ride Chauffeur',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 1200000,
    categories: ['Transportation'],
    includes: ['Decorated lead car', 'Chauffeur service (8 hours)', 'Photo-ready fleet coordination'],
  },
  {
    id: 114,
    title: 'Royal Ride Premium Fleet',
    vendorName: 'Royal Ride Convoy',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 1450000,
    categories: ['Transportation'],
    includes: ['Luxury convoy coordination', 'Red carpet arrival', 'On-day route planning'],
  },
  {
    id: 115,
    title: 'Serenity Spa Bridal Wellness',
    vendorName: 'Serenity Spa Wellness',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 880000,
    categories: ['Health'],
    includes: ['Pre-wedding spa ritual', 'Couple massage session', 'Relaxation lounge access'],
  },
  {
    id: 116,
    title: 'Radiant Calm Rituals',
    vendorName: 'Radiant Calm Studio',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 760000,
    categories: ['Health'],
    includes: ['Mindful wellness consultation', 'Hydrating facial treatment', 'Stress relief therapy'],
  },
  {
    id: 117,
    title: 'Paper & Lace Invitation Suite',
    vendorName: 'Paper & Lace Atelier',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1487843499992-df13f8b3c66f?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 520000,
    categories: ['Invitations'],
    includes: ['Custom invitation suite', 'RSVP and details cards', 'Foil stamping accents'],
  },
  {
    id: 118,
    title: 'Golden Script Luxe Stationery',
    vendorName: 'Golden Script Studio',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1487843499992-df13f8b3c66f?auto=format&fit=crop&w=1400&q=80',
    priceMMK: 480000,
    categories: ['Invitations'],
    includes: ['Modern calligraphy design', 'Envelope addressing', 'Premium paper stock'],
  },
]

export const vendors: Vendor[] = [
  {
    id: 1,
    name: 'Golden Hour Studio',
    category: 'Photography',
    rating: 4.9,
    verified: true,
    startingPrice: 850,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
    description:
      'Candid storytelling with premium editing, same-day teaser gallery, and cinematic portraits.',
  },
  {
    id: 2,
    name: 'Lotus Grand Hall',
    category: 'Venue',
    rating: 4.8,
    verified: true,
    startingPrice: 2300,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1400&q=80',
    description:
      'Elegant ballroom for 350 guests with premium lighting, stage setup, and valet options.',
  },
  {
    id: 3,
    name: 'Blush & Glow Bridal',
    category: 'Makeup',
    rating: 4.7,
    verified: true,
    startingPrice: 420,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80',
    description:
      'HD bridal makeup packages with hair styling and trial session for two looks.',
  },
  {
    id: 4,
    name: 'Velvet Table Catering',
    category: 'Catering',
    rating: 4.6,
    verified: true,
    startingPrice: 1600,
    location: 'Naypyidaw',
    image:
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80',
    description:
      'Multi-cuisine wedding menus with live stations, dessert bar, and service team.',
  },
  {
    id: 5,
    name: 'Rosewood Floral Lab',
    category: 'Florist',
    rating: 4.8,
    verified: true,
    startingPrice: 500,
    location: 'Bago',
    image:
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1400&q=80',
    description:
      'Custom floral arches, bridal bouquets, and table arrangements in pastel palettes.',
  },
  {
    id: 6,
    name: 'EverTone Live Band',
    category: 'Live Music',
    rating: 4.5,
    verified: true,
    startingPrice: 700,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=80',
    description:
      'Acoustic-to-party live sets, MC support, and custom playlist coordination.',
  },
  {
    id: 7,
    name: 'Royal Ride Convoy',
    category: 'Transport',
    rating: 4.7,
    verified: true,
    startingPrice: 360,
    location: 'Mawlamyine',
    image:
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=80',
    description:
      'Luxury bridal convoy with decorated lead car, chauffeur service, and flexible routes.',
  },
  {
    id: 8,
    name: 'Frame & Film Collective',
    category: 'Videography',
    rating: 4.9,
    verified: true,
    startingPrice: 980,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80',
    description:
      'Cinematic wedding films with drone scenes, vows capture, and highlight reels.',
  },
]

vendors.push(
  {
    id: 9,
    name: 'Ivory Tailor House',
    category: 'Bridal Wear',
    rating: 4.8,
    verified: true,
    startingPrice: 1250000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1594938328870-9623159c8c99?auto=format&fit=crop&w=1400&q=80',
    description:
      'Custom bridal gowns, fitting sessions, and hand-finished details for wedding day styling.',
  },
  {
    id: 10,
    name: 'Velvet Decor Atelier',
    category: 'Decor',
    rating: 4.9,
    verified: true,
    startingPrice: 2800000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80',
    description:
      'Stage concepts, lighting mood setups, and premium floral styling for modern receptions.',
  }
)


vendors.push(
  {
    id: 11,
    name: 'Luna Luxe Makeup',
    category: 'Makeup',
    rating: 4.8,
    verified: true,
    startingPrice: 520000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80',
    description:
      'Soft-glow bridal looks with skin prep, touch-up kit, and on-site styling.',
  },
  {
    id: 12,
    name: 'Petal Glow Studio',
    category: 'Makeup',
    rating: 4.7,
    verified: true,
    startingPrice: 460000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80',
    description:
      'Airbrushed bridal makeup with soft rose palettes and HD finish.',
  },
  {
    id: 13,
    name: 'Radiant Veil Artistry',
    category: 'Makeup',
    rating: 4.9,
    verified: true,
    startingPrice: 640000,
    location: 'Bago',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=80',
    description:
      'Luxury bridal glam with premium brands and a curated skin routine.',
  },
  {
    id: 14,
    name: 'Ivory Bloom Beauty',
    category: 'Makeup',
    rating: 4.6,
    verified: true,
    startingPrice: 390000,
    location: 'Naypyidaw',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1400&q=80',
    description:
      'Romantic bridal makeup with soft shimmer and long-wear finish.',
  },
  {
    id: 15,
    name: "Gentlemen's Groom Lab",
    category: 'Groom Styling',
    rating: 4.7,
    verified: true,
    startingPrice: 220000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1400&q=80',
    description:
      'Groom styling, hair design, and skin prep tailored for wedding day.',
  },
  {
    id: 16,
    name: 'Noble Groom Studio',
    category: 'Groom Styling',
    rating: 4.8,
    verified: true,
    startingPrice: 260000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80',
    description:
      'Classic grooming and suit styling with touch-ups throughout the day.',
  },
  {
    id: 17,
    name: 'Classic Groom Atelier',
    category: 'Groom Styling',
    rating: 4.6,
    verified: true,
    startingPrice: 210000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=80',
    description:
      'Elegant grooming and styling for the modern groom.',
  },
  {
    id: 18,
    name: 'Silk Rose Bridal',
    category: 'Bridal Wear',
    rating: 4.9,
    verified: true,
    startingPrice: 1750000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
    description:
      'Modern bridal gowns with handcrafted detailing and fitting sessions.',
  },
  {
    id: 19,
    name: 'Atelier Amour',
    category: 'Bridal Wear',
    rating: 4.8,
    verified: true,
    startingPrice: 1920000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1400&q=80',
    description:
      'Signature bridal silhouettes with soft fabrics and custom tailoring.',
  },
  {
    id: 20,
    name: 'Belle Etoile Gowns',
    category: 'Bridal Wear',
    rating: 4.7,
    verified: true,
    startingPrice: 1550000,
    location: 'Naypyidaw',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80',
    description:
      'Elegant gowns with romantic textures and premium finishing.',
  },
  {
    id: 21,
    name: 'Heirloom Bridal Co.',
    category: 'Bridal Wear',
    rating: 4.6,
    verified: true,
    startingPrice: 1380000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=1400&q=80',
    description:
      'Timeless bridal wear with vintage-inspired elegance.',
  },
  {
    id: 22,
    name: 'Moonlit Couture',
    category: 'Bridal Wear',
    rating: 4.8,
    verified: true,
    startingPrice: 2100000,
    location: 'Bago',
    image:
      'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=1400&q=80',
    description:
      'Luxury couture gowns with bespoke styling and fittings.',
  },
  {
    id: 23,
    name: 'Aurelia Jewel House',
    category: 'Jewelry',
    rating: 4.9,
    verified: true,
    startingPrice: 950000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=80',
    description:
      'Fine bridal jewelry with handcrafted gold and diamond pieces.',
  },
  {
    id: 24,
    name: 'Lumiere Diamonds',
    category: 'Jewelry',
    rating: 4.8,
    verified: true,
    startingPrice: 1200000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1400&q=80',
    description:
      'Certified diamonds and bespoke bridal sets.',
  },
  {
    id: 25,
    name: 'Gilded Vow Atelier',
    category: 'Jewelry',
    rating: 4.7,
    verified: true,
    startingPrice: 840000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1400&q=80',
    description:
      'Elegant wedding bands and bridal accessories.',
  },
  {
    id: 26,
    name: 'Solstice Fine Jewelry',
    category: 'Jewelry',
    rating: 4.6,
    verified: true,
    startingPrice: 760000,
    location: 'Naypyidaw',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80',
    description:
      'Minimal luxury jewelry crafted for wedding moments.',
  },
  {
    id: 27,
    name: 'EverGlow Gems',
    category: 'Jewelry',
    rating: 4.8,
    verified: true,
    startingPrice: 980000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1450297166380-cabe503887e5?auto=format&fit=crop&w=1400&q=80',
    description:
      'Bridal gem sets with premium sparkle and engraving options.',
  },
  {
    id: 28,
    name: 'Opaline Bridal Jewels',
    category: 'Jewelry',
    rating: 4.7,
    verified: true,
    startingPrice: 690000,
    location: 'Bago',
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80',
    description:
      'Pearl and gemstone bridal collections.',
  },
  {
    id: 29,
    name: 'Crown & Carat',
    category: 'Jewelry',
    rating: 4.9,
    verified: true,
    startingPrice: 1100000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1400&q=80',
    description:
      'Luxury bridal jewelry with certification and warranty.',
  },
  {
    id: 30,
    name: 'Azure Isles Travel',
    category: 'Honeymoon',
    rating: 4.9,
    verified: true,
    startingPrice: 4500000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
    description:
      'Curated island honeymoon escapes with premium stays.',
  },
  {
    id: 31,
    name: 'Sunset Cove Escapes',
    category: 'Honeymoon',
    rating: 4.8,
    verified: true,
    startingPrice: 5200000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
    description:
      'Beachfront honeymoon packages with private tours.',
  },
  {
    id: 32,
    name: 'Golden Horizon Getaways',
    category: 'Honeymoon',
    rating: 4.7,
    verified: true,
    startingPrice: 4100000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
    description:
      'Romantic resort stays with curated dining.',
  },
  {
    id: 33,
    name: 'Palma Vista Journeys',
    category: 'Honeymoon',
    rating: 4.6,
    verified: true,
    startingPrice: 3900000,
    location: 'Naypyidaw',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
    description:
      'Tailored honeymoon itineraries with luxury transfers.',
  },
  {
    id: 34,
    name: 'Pearl Lagoon Retreats',
    category: 'Honeymoon',
    rating: 4.8,
    verified: true,
    startingPrice: 4700000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
    description:
      'Private villas, spa experiences, and island tours.',
  },
  {
    id: 35,
    name: 'Serene Skies Travel',
    category: 'Honeymoon',
    rating: 4.7,
    verified: true,
    startingPrice: 4300000,
    location: 'Bago',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
    description:
      'Elegant honeymoon packages with curated experiences.',
  },
  {
    id: 36,
    name: 'Indigo Coast Experiences',
    category: 'Honeymoon',
    rating: 4.9,
    verified: true,
    startingPrice: 5600000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
    description:
      'Luxury coastal retreats and private tours.',
  },
  {
    id: 37,
    name: 'EverAfter Stage Co.',
    category: 'Decor',
    rating: 4.8,
    verified: true,
    startingPrice: 2100000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80',
    description:
      'Signature stage design with modern lighting and floral styling.',
  },
  {
    id: 38,
    name: 'Luxe Scene Decor',
    category: 'Decor',
    rating: 4.7,
    verified: true,
    startingPrice: 1950000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
    description:
      'Refined decor concepts with pastel palettes and curated props.',
  },
  {
    id: 39,
    name: 'Aura Wedding Design',
    category: 'Decor',
    rating: 4.6,
    verified: true,
    startingPrice: 1700000,
    location: 'Bago',
    image:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1400&q=80',
    description:
      'Elegant styling and stage concepts for intimate celebrations.',
  },
  {
    id: 40,
    name: 'Petal Reverie',
    category: 'Florist',
    rating: 4.9,
    verified: true,
    startingPrice: 620000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80',
    description:
      'Luxury floral arches, bouquets, and table styling.',
  },
  {
    id: 41,
    name: 'Bloom & Veil',
    category: 'Florist',
    rating: 4.7,
    verified: true,
    startingPrice: 540000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80',
    description:
      'Soft romantic florals with seasonal blooms.',
  },
  {
    id: 42,
    name: 'Garden Grace Florals',
    category: 'Florist',
    rating: 4.8,
    verified: true,
    startingPrice: 570000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80',
    description:
      'Garden-inspired floral styling for wedding ceremonies.',
  },
  {
    id: 43,
    name: 'Crystal Pavilion',
    category: 'Venue',
    rating: 4.9,
    verified: true,
    startingPrice: 5200000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
    description:
      'Glass pavilion venue with premium lighting and stage setup.',
  },
  {
    id: 44,
    name: 'Emerald Garden Hall',
    category: 'Venue',
    rating: 4.8,
    verified: true,
    startingPrice: 4800000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=80',
    description:
      'Garden hall with outdoor ceremony space and reception lounge.',
  },
  {
    id: 45,
    name: 'The Ivory Terrace',
    category: 'Venue',
    rating: 4.7,
    verified: true,
    startingPrice: 4450000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1400&q=80',
    description:
      'Elegant terrace venue with panoramic views and valet service.',
  },
  {
    id: 46,
    name: 'Starlight Ballroom',
    category: 'Venue',
    rating: 4.8,
    verified: true,
    startingPrice: 5600000,
    location: 'Naypyidaw',
    image:
      'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1400&q=80',
    description:
      'Premium ballroom with custom lighting and stage design.',
  },
  {
    id: 47,
    name: 'Meridian Lakehouse',
    category: 'Venue',
    rating: 4.6,
    verified: true,
    startingPrice: 3900000,
    location: 'Bago',
    image:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80',
    description:
      'Lakehouse venue for intimate celebrations with sunset views.',
  },
  {
    id: 48,
    name: 'Royal Lotus Estate',
    category: 'Venue',
    rating: 4.9,
    verified: true,
    startingPrice: 6200000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1400&q=80',
    description:
      'Estate venue with premium coordination and grand entrance.',
  },
  {
    id: 49,
    name: 'Saffron Feast Catering',
    category: 'Catering',
    rating: 4.7,
    verified: true,
    startingPrice: 1850000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80',
    description:
      'Multi-course wedding menus with live stations and desserts.',
  },
  {
    id: 50,
    name: 'Pearl Table Co.',
    category: 'Catering',
    rating: 4.6,
    verified: true,
    startingPrice: 1500000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80',
    description:
      'Elegant catering with seasonal menus and service staff.',
  },
  {
    id: 51,
    name: 'Moonlight Strings Ensemble',
    category: 'Live Music',
    rating: 4.8,
    verified: true,
    startingPrice: 820000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=80',
    description:
      'String ensemble for ceremony and reception ambiance.',
  },
  {
    id: 52,
    name: 'Velvet Harmony Band',
    category: 'Live Music',
    rating: 4.7,
    verified: true,
    startingPrice: 890000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=80',
    description:
      'Live band with curated wedding playlists and MC support.',
  },
  {
    id: 53,
    name: 'Serenity Spa Wellness',
    category: 'Health',
    rating: 4.8,
    verified: true,
    startingPrice: 320000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80',
    description:
      'Pre-wedding wellness rituals and relaxation therapies.',
  },
  {
    id: 54,
    name: 'Bloom Balance Therapy',
    category: 'Health',
    rating: 4.6,
    verified: true,
    startingPrice: 280000,
    location: 'Bago',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80',
    description:
      'Mindful wellness sessions for brides and grooms.',
  },
  {
    id: 55,
    name: 'Radiant Calm Studio',
    category: 'Health',
    rating: 4.7,
    verified: true,
    startingPrice: 300000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80',
    description:
      'Spa treatments and relaxation care for wedding week.',
  },
  {
    id: 56,
    name: 'Paper & Lace Atelier',
    category: 'Invitations',
    rating: 4.8,
    verified: true,
    startingPrice: 220000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1487843499992-df13f8b3c66f?auto=format&fit=crop&w=1400&q=80',
    description:
      'Custom invitations with premium paper and foil accents.',
  },
  {
    id: 57,
    name: 'Golden Script Studio',
    category: 'Invitations',
    rating: 4.7,
    verified: true,
    startingPrice: 190000,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1487843499992-df13f8b3c66f?auto=format&fit=crop&w=1400&q=80',
    description:
      'Modern typography-led wedding invitations and RSVP cards.',
  },
  {
    id: 58,
    name: 'Ivory Press Co.',
    category: 'Invitations',
    rating: 4.6,
    verified: true,
    startingPrice: 180000,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1487843499992-df13f8b3c66f?auto=format&fit=crop&w=1400&q=80',
    description:
      'Classic letterpress invitations with wax seal options.',
  },
  {
    id: 59,
    name: 'Morning Light Photography',
    category: 'Photography',
    rating: 4.8,
    verified: true,
    startingPrice: 920,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80',
    description:
      'Bright and airy wedding photography with editorial touch.',
  },
  {
    id: 60,
    name: 'Ivory Ride Chauffeur',
    category: 'Transport',
    rating: 4.7,
    verified: true,
    startingPrice: 420,
    location: 'Yangon',
    image:
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=80',
    description:
      'Luxury chauffeur service with decorated lead car.',
  },
  {
    id: 61,
    name: 'Regal Drive Services',
    category: 'Transport',
    rating: 4.6,
    verified: true,
    startingPrice: 390,
    location: 'Mandalay',
    image:
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=80',
    description:
      'Wedding convoy coordination with premium vehicle options.',
  }
)
