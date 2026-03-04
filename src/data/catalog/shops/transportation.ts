export const transportationShops = [
  {
    id: 'luxride',
    name: 'LuxRide',
    categoryId: 'transportation',
    vendorCategoryLabel: 'Transportation',
    verified: true,
    rating: 4.8,
    reviewCount: 233,
    startingPriceMMK: 150000,
    location: null,
    serviceTypeText: 'Luxury Wedding Transportation',
    shortDescription: 'Luxury chauffeur fleet for wedding day arrivals, couple transfers, and VIP logistics.',
    payment: {
      inAppAllowed: true,
    },
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
    tags: ['Transportation', 'Luxury', 'Chauffeur', 'Wedding Cars'],
  },
  {
    id: 'royalmove',
    name: 'RoyalMove',
    categoryId: 'transportation',
    vendorCategoryLabel: 'Transportation',
    verified: true,
    rating: 4.7,
    reviewCount: 187,
    startingPriceMMK: 180000,
    location: null,
    serviceTypeText: 'Traditional & Grand Wedding Transport',
    shortDescription: 'Classic, cultural, and grand procession transport services for traditional ceremonies.',
    payment: {
      inAppAllowed: true,
    },
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    tags: ['Transportation', 'Vintage', 'Traditional', 'Ceremony'],
  },
  {
    id: 'evride',
    name: 'EvRide',
    categoryId: 'transportation',
    vendorCategoryLabel: 'Transportation',
    verified: true,
    rating: 4.6,
    reviewCount: 142,
    startingPriceMMK: 220000,
    location: null,
    serviceTypeText: 'Modern City Transport & Guest Shuttle',
    shortDescription: 'Electric city wedding transfers and practical guest shuttle support for event logistics.',
    payment: {
      inAppAllowed: true,
    },
    image:
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80',
    tags: ['Transportation', 'Electric', 'City Transfer', 'Guest Shuttle'],
  },
] as const
