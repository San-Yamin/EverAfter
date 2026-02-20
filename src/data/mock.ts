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
