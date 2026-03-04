export const healthFitnessShops = [
  {
    id: 'evercare-medical-center',
    name: 'EverCare Medical Center',
    categoryId: 'health-fitness',
    vendorCategoryLabel: 'Health',
    verified: true,
    rating: 4.7,
    reviewCount: 214,
    startingPriceMMK: 80000,
    location: null,
    serviceTypeText: 'Comprehensive Preventive Health Screening',
    shortDescription: 'Preventive health screening programs with lab tests, specialist review, and annual wellness planning.',
    payment: {
      inAppAllowed: true,
    },
    image:
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80',
    tags: ['Medical Check', 'Wellness', 'Cardio', 'Lab Tests'],
  },
  {
    id: 'purelife-clinic',
    name: 'PureLife Clinic',
    categoryId: 'health-fitness',
    vendorCategoryLabel: 'Health',
    verified: true,
    rating: 4.6,
    reviewCount: 178,
    startingPriceMMK: 120000,
    location: null,
    serviceTypeText: 'Aesthetic Skin & Bridal Treatment Clinic',
    shortDescription: 'Aesthetic skin care treatments tailored for pre-event confidence, glow, and long-lasting results.',
    payment: {
      inAppAllowed: true,
    },
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    tags: ['Aesthetic', 'Skin Care', 'Bridal Glow', 'Anti-Aging'],
  },
  {
    id: 'harmony-health-center',
    name: 'Harmony Health Center',
    categoryId: 'health-fitness',
    vendorCategoryLabel: 'Health',
    verified: true,
    rating: 4.8,
    reviewCount: 263,
    startingPriceMMK: 120000,
    location: null,
    serviceTypeText: 'Family & Preventive Care Center',
    shortDescription: 'Family-focused preventive care packages for children, adults, and seniors with specialist pathways.',
    payment: {
      inAppAllowed: true,
    },
    image:
      'https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=1200&q=80',
    tags: ['Family Care', 'Children', 'Senior Wellness', 'Comprehensive Pack'],
  },
] as const
