export const invitationShops = [
  {
    id: 'inviteme',
    name: 'InviteMe',
    categoryId: 'favors-invitations',
    vendorCategoryLabel: 'Invitations',
    verified: false,
    rating: 4.7,
    reviewCount: 168,
    startingPriceMMK: 240000,
    location: null,
    serviceTypeText: 'Digital Wedding Invitation Website',
    shortDescription: 'Digital invitation websites with RSVP tracking, story sections, and event detail pages.',
    payment: {
      inAppAllowed: false,
    },
    image:
      'https://images.unsplash.com/photo-1511795409834-432f7b1728f2?auto=format&fit=crop&w=1200&q=80',
    tags: ['Digital Invite', 'Wedding Website', 'RSVP'],
  },
  {
    id: 'vowprint',
    name: 'VowPrint',
    categoryId: 'favors-invitations',
    vendorCategoryLabel: 'Invitations',
    verified: false,
    rating: 4.8,
    reviewCount: 241,
    startingPriceMMK: 260000,
    location: null,
    serviceTypeText: 'Printed Wedding Invitation Production',
    shortDescription: 'Printed invitation packages with foil, emboss, laser cut, and premium paper options.',
    payment: {
      inAppAllowed: false,
    },
    image:
      'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=1200&q=80',
    tags: ['Printed Invite', 'Foil', 'Emboss', 'Premium Paper'],
  },
  {
    id: 'blisscard',
    name: 'BlissCard',
    categoryId: 'favors-invitations',
    vendorCategoryLabel: 'Invitations',
    verified: false,
    rating: 4.6,
    reviewCount: 132,
    startingPriceMMK: 380000,
    location: null,
    serviceTypeText: 'Aesthetic Wedding Card & Donation Insert Studio',
    shortDescription: 'Aesthetic card suites with cultural inserts, donation details, and keepsake presentation.',
    payment: {
      inAppAllowed: false,
    },
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    tags: ['Aesthetic Card', 'Donation Insert', 'Wedding Suite'],
  },
] as const
