import type { Shop } from '../../../types/catalog'

type ShopSeed = {
  name: string
  vendorCategoryLabel: string
  startingPriceMMK: number
  rating: number
  reviewCount: number
  image: string
  verified: boolean
  tags: string[]
}

const seedByCategory: Record<string, ShopSeed[]> = {
  'bridal-beauty': [
    { name: 'Lumiere Bridal Studio', vendorCategoryLabel: 'Makeup', startingPriceMMK: 950000, rating: 4.9, reviewCount: 184, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['HD', 'Airbrush'] },
    { name: 'Velvet Glow Team', vendorCategoryLabel: 'Makeup', startingPriceMMK: 780000, rating: 4.7, reviewCount: 141, image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Soft Glam', 'On-site'] },
    { name: 'Royal Groom Lounge', vendorCategoryLabel: 'Groom Styling', startingPriceMMK: 620000, rating: 4.6, reviewCount: 98, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Groom', 'Skin Prep'] },
    { name: 'Pearl Touch Beauty', vendorCategoryLabel: 'Makeup', startingPriceMMK: 860000, rating: 4.8, reviewCount: 132, image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Bridal', 'Hair'] },
    { name: 'EverCharm Makeup', vendorCategoryLabel: 'Makeup', startingPriceMMK: 690000, rating: 4.5, reviewCount: 77, image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Budget', 'Natural'] },
  ],
  'clothing-fashion': [
    { name: 'Aurelia Couture House', vendorCategoryLabel: 'Bridal Wear', startingPriceMMK: 1100000, rating: 4.8, reviewCount: 165, image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Custom', 'Luxury'] },
    { name: 'Ivory Thread Atelier', vendorCategoryLabel: 'Bridal Wear', startingPriceMMK: 820000, rating: 4.7, reviewCount: 139, image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Tailor', 'Fittings'] },
    { name: 'Kingsman Groom Tailor', vendorCategoryLabel: 'Groom Styling', startingPriceMMK: 740000, rating: 4.6, reviewCount: 116, image: 'https://images.unsplash.com/photo-1593032465171-8bd5f54f3f35?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Suit', 'Classic'] },
    { name: 'Moonlight Dress Gallery', vendorCategoryLabel: 'Bridal Wear', startingPriceMMK: 900000, rating: 4.7, reviewCount: 108, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Rent', 'Buy'] },
    { name: 'Satin Knot Studio', vendorCategoryLabel: 'Bridal Wear', startingPriceMMK: 680000, rating: 4.5, reviewCount: 84, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Minimal', 'Modern'] },
  ],
  'photo-video': [
    { name: 'Golden Hour Studio', vendorCategoryLabel: 'Photography', startingPriceMMK: 1250000, rating: 4.9, reviewCount: 203, image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Photo', 'Cinematic'] },
    { name: 'EverFrame Productions', vendorCategoryLabel: 'Videography', startingPriceMMK: 1450000, rating: 4.8, reviewCount: 176, image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Video', 'Drone'] },
    { name: 'Rose Lens Collective', vendorCategoryLabel: 'Photography', startingPriceMMK: 980000, rating: 4.7, reviewCount: 144, image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Prewedding', 'Indoor'] },
    { name: 'Moments Reel Co.', vendorCategoryLabel: 'Videography', startingPriceMMK: 1180000, rating: 4.6, reviewCount: 119, image: 'https://images.unsplash.com/photo-1493804714600-6edb1cd93080?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Highlight', 'Teaser'] },
    { name: 'Candid Nest Media', vendorCategoryLabel: 'Photography', startingPriceMMK: 860000, rating: 4.5, reviewCount: 93, image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Budget', 'Natural'] },
  ],
  'deco-floral': [
    { name: 'Bloom & Veil Decor', vendorCategoryLabel: 'Decor', startingPriceMMK: 1300000, rating: 4.9, reviewCount: 188, image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Theme', 'Stage'] },
    { name: 'Petal Aura Florist', vendorCategoryLabel: 'Florist', startingPriceMMK: 920000, rating: 4.8, reviewCount: 157, image: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Floral', 'Bouquet'] },
    { name: 'Dreamlight Setups', vendorCategoryLabel: 'Decor', startingPriceMMK: 1040000, rating: 4.7, reviewCount: 126, image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Lighting', 'Aisle'] },
    { name: 'Garden Story Co.', vendorCategoryLabel: 'Florist', startingPriceMMK: 880000, rating: 4.6, reviewCount: 95, image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Centerpieces', 'Garden'] },
    { name: 'Silk Ribbon Events', vendorCategoryLabel: 'Decor', startingPriceMMK: 760000, rating: 4.4, reviewCount: 71, image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Classic', 'Budget'] },
  ],
  'venue-setup': [
    { name: 'Royal Lake Ballroom', vendorCategoryLabel: 'Venue', startingPriceMMK: 2500000, rating: 4.9, reviewCount: 240, image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Ballroom', 'Luxury'] },
    { name: 'Grand Jasmine Hall', vendorCategoryLabel: 'Venue', startingPriceMMK: 2100000, rating: 4.8, reviewCount: 204, image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Indoor', 'Large'] },
    { name: 'Skyline Terrace Venue', vendorCategoryLabel: 'Venue', startingPriceMMK: 1900000, rating: 4.7, reviewCount: 162, image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Rooftop', 'City'] },
    { name: 'Orchid Garden Resort', vendorCategoryLabel: 'Venue', startingPriceMMK: 1700000, rating: 4.6, reviewCount: 120, image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Outdoor', 'Garden'] },
    { name: 'Riverside Pavilion', vendorCategoryLabel: 'Venue', startingPriceMMK: 1600000, rating: 4.5, reviewCount: 97, image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Riverside', 'Open-air'] },
  ],
  'catering-cake': [
    { name: 'Saffron Banquet Kitchen', vendorCategoryLabel: 'Catering', startingPriceMMK: 980000, rating: 4.8, reviewCount: 211, image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Buffet', 'Premium'] },
    { name: 'HoneyWhisk Cake Studio', vendorCategoryLabel: 'Catering', startingPriceMMK: 760000, rating: 4.7, reviewCount: 149, image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Cake', 'Dessert'] },
    { name: 'Lotus Feast Catering', vendorCategoryLabel: 'Catering', startingPriceMMK: 850000, rating: 4.6, reviewCount: 137, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Traditional', 'Live Station'] },
    { name: 'Velvet Table Co.', vendorCategoryLabel: 'Catering', startingPriceMMK: 690000, rating: 4.5, reviewCount: 103, image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Fusion', 'Canape'] },
    { name: 'EverSweet Patisserie', vendorCategoryLabel: 'Catering', startingPriceMMK: 620000, rating: 4.4, reviewCount: 88, image: 'https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Cake', 'Mini Bites'] },
  ],
  'entertainment-hosting': [
    { name: 'Pulse Live Band', vendorCategoryLabel: 'Live Music', startingPriceMMK: 980000, rating: 4.8, reviewCount: 156, image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Band', 'MC'] },
    { name: 'Starlight DJ Crew', vendorCategoryLabel: 'Live Music', startingPriceMMK: 840000, rating: 4.7, reviewCount: 129, image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['DJ', 'Lighting'] },
    { name: 'Golden Mic Hosts', vendorCategoryLabel: 'Live Music', startingPriceMMK: 760000, rating: 4.6, reviewCount: 102, image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['MC', 'Bilingual'] },
    { name: 'Harmony Strings', vendorCategoryLabel: 'Live Music', startingPriceMMK: 620000, rating: 4.5, reviewCount: 87, image: 'https://images.unsplash.com/photo-1471478331149-c72f17e33c73?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Acoustic', 'Ceremony'] },
    { name: 'Encore Stageworks', vendorCategoryLabel: 'Live Music', startingPriceMMK: 710000, rating: 4.5, reviewCount: 73, image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Dance', 'Show'] },
  ],
  'favors-invitations': [
    { name: 'PaperBloom Studio', vendorCategoryLabel: 'Invitations', startingPriceMMK: 420000, rating: 4.8, reviewCount: 134, image: 'https://images.unsplash.com/photo-1487843499992-df13f8b3c66f?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Letterpress', 'RSVP'] },
    { name: 'Golden Seal Prints', vendorCategoryLabel: 'Invitations', startingPriceMMK: 390000, rating: 4.7, reviewCount: 102, image: 'https://images.unsplash.com/photo-1518972559570-7cc1309f3229?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Foil', 'Wax Seal'] },
    { name: 'Sweet Token Gifts', vendorCategoryLabel: 'Invitations', startingPriceMMK: 480000, rating: 4.6, reviewCount: 96, image: 'https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Favors', 'Packaging'] },
    { name: 'Ivory Script House', vendorCategoryLabel: 'Invitations', startingPriceMMK: 350000, rating: 4.5, reviewCount: 81, image: 'https://images.unsplash.com/photo-1464107687420-01e16879f336?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Calligraphy', 'Minimal'] },
    { name: 'Keepsake Corner', vendorCategoryLabel: 'Invitations', startingPriceMMK: 320000, rating: 4.4, reviewCount: 64, image: 'https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Souvenirs', 'Budget'] },
  ],
  transportation: [
    { name: 'Majestic Ride Fleet', vendorCategoryLabel: 'Transport', startingPriceMMK: 580000, rating: 4.7, reviewCount: 111, image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Luxury Car', 'Chauffeur'] },
    { name: 'Classic Wheels Myanmar', vendorCategoryLabel: 'Transport', startingPriceMMK: 640000, rating: 4.7, reviewCount: 103, image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Vintage', 'Photo-ready'] },
    { name: 'City Limo Partners', vendorCategoryLabel: 'Transport', startingPriceMMK: 520000, rating: 4.6, reviewCount: 95, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Limo', 'Airport'] },
    { name: 'EverRoute Transit', vendorCategoryLabel: 'Transport', startingPriceMMK: 460000, rating: 4.5, reviewCount: 76, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Van', 'Group'] },
    { name: 'Pearl Chauffeur Co.', vendorCategoryLabel: 'Transport', startingPriceMMK: 490000, rating: 4.4, reviewCount: 58, image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Sedan', 'Budget'] },
  ],
  'planning-coordination': [
    { name: 'EverAfter Planners', vendorCategoryLabel: 'Planning', startingPriceMMK: 1300000, rating: 4.9, reviewCount: 199, image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Full Plan', 'Coordinator'] },
    { name: 'White Ribbon Co.', vendorCategoryLabel: 'Planning', startingPriceMMK: 980000, rating: 4.8, reviewCount: 141, image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Partial Plan', 'Timeline'] },
    { name: 'Ceremony Compass', vendorCategoryLabel: 'Planning', startingPriceMMK: 860000, rating: 4.7, reviewCount: 118, image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Day-of', 'Checklist'] },
    { name: 'Milestone Events', vendorCategoryLabel: 'Planning', startingPriceMMK: 740000, rating: 4.5, reviewCount: 86, image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Budget', 'Coordination'] },
    { name: 'Grace Note Weddings', vendorCategoryLabel: 'Planning', startingPriceMMK: 790000, rating: 4.6, reviewCount: 72, image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Vendor Mgmt', 'Design'] },
  ],
  'health-fitness': [
    { name: 'Calm & Glow Wellness', vendorCategoryLabel: 'Health', startingPriceMMK: 460000, rating: 4.7, reviewCount: 109, image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Spa', 'Couple'] },
    { name: 'FitVows Studio', vendorCategoryLabel: 'Health', startingPriceMMK: 390000, rating: 4.6, reviewCount: 88, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Fitness', '12 weeks'] },
    { name: 'Serene Skin Lab', vendorCategoryLabel: 'Health', startingPriceMMK: 420000, rating: 4.6, reviewCount: 93, image: 'https://images.unsplash.com/photo-1470259078422-826894b933aa?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Facial', 'Detox'] },
    { name: 'Vital Couple Clinic', vendorCategoryLabel: 'Health', startingPriceMMK: 370000, rating: 4.5, reviewCount: 69, image: 'https://images.unsplash.com/photo-1576765607924-3f968e0d1f1f?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Nutrition', 'Consult'] },
    { name: 'Balance Body Works', vendorCategoryLabel: 'Health', startingPriceMMK: 340000, rating: 4.4, reviewCount: 57, image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Yoga', 'Stress Relief'] },
  ],
  'honeymoon-travel': [
    { name: 'Azure Escape Travel', vendorCategoryLabel: 'Honeymoon', startingPriceMMK: 1900000, rating: 4.9, reviewCount: 178, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Bali', 'Resort'] },
    { name: 'Luna Voyage Co.', vendorCategoryLabel: 'Honeymoon', startingPriceMMK: 1700000, rating: 4.8, reviewCount: 151, image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Beach', '5D4N'] },
    { name: 'Golden Route Holidays', vendorCategoryLabel: 'Honeymoon', startingPriceMMK: 1580000, rating: 4.7, reviewCount: 127, image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80', verified: true, tags: ['Flights', 'Tours'] },
    { name: 'Pearl Island Getaways', vendorCategoryLabel: 'Honeymoon', startingPriceMMK: 1450000, rating: 4.6, reviewCount: 94, image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Island', 'Private'] },
    { name: 'EverJourney Travels', vendorCategoryLabel: 'Honeymoon', startingPriceMMK: 1320000, rating: 4.5, reviewCount: 79, image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80', verified: false, tags: ['Budget', 'Flexible'] },
  ],
}

export const shops: Shop[] = Object.entries(seedByCategory).flatMap(([categoryId, seedList], categoryIndex) =>
  seedList.map((seed, shopIndex) => ({
    id: `${categoryId}-shop-${shopIndex + 1}`,
    name: seed.name,
    categoryId,
    vendorCategoryLabel: seed.vendorCategoryLabel,
    verified: seed.verified,
    startingPriceMMK: seed.startingPriceMMK,
    location: categoryIndex % 2 === 0 ? 'Yangon' : 'Mandalay',
    image: seed.image,
    rating: seed.rating,
    reviewCount: seed.reviewCount,
    tags: seed.tags,
  })),
)

export const vendorTabToCategoryIds: Record<string, string[]> = {
  All: [],
  'Bridal Beauty': ['bridal-beauty'],
  Catering: ['catering-cake'],
  Clothing: ['clothing-fashion'],
  Decoration: ['deco-floral'],
  Entertainment: ['entertainment-hosting'],
  Health: ['health-fitness'],
  Honeymoon: ['honeymoon-travel'],
  Invitations: ['favors-invitations'],
  Jewelry: ['clothing-fashion'],
  Photography: ['photo-video'],
  Transportation: ['transportation'],
  Venue: ['venue-setup'],
}

export const matchesVendorCategory = (shop: Shop, activeCategory: string) => {
  if (activeCategory === 'All') return true

  if (activeCategory === 'Jewelry') {
    return shop.vendorCategoryLabel === 'Jewelry' || shop.tags.some((tag) => tag.toLowerCase().includes('jewel'))
  }

  const mapped = vendorTabToCategoryIds[activeCategory] ?? []
  return mapped.includes(shop.categoryId)
}
