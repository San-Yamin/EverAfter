import type { AddOnGroup, ExtraSection, IncludesGroup, Package, PackageTemplate, Policy, Review } from '../../../types/catalog'
import { shops } from '../shops'

const secondaryImages = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80',
]

const templateByCategory: Record<string, PackageTemplate> = {
  'bridal-beauty': 'SERVICE',
  'clothing-fashion': 'PRODUCT',
  'photo-video': 'SERVICE',
  'deco-floral': 'SERVICE',
  'venue-setup': 'SERVICE',
  'catering-cake': 'SERVICE',
  'entertainment-hosting': 'SERVICE',
  'favors-invitations': 'PRODUCT',
  transportation: 'SERVICE',
  'planning-coordination': 'SERVICE',
  'health-fitness': 'SERVICE',
  'honeymoon-travel': 'TRAVEL',
}

const buildPolicies = (shopName: string): Policy => ({
  about: `Tailored by ${shopName} with end-to-end coordination and premium service standards.`,
  deliverables: 'Final confirmation sheet, assigned coordinator, and digital summary.',
  timeline: 'Kick-off 6 to 10 weeks before event date and final lock-in 7 days prior.',
  cancellation: 'Cancellation follows vendor policy and processing time.',
  reschedule: 'One complimentary date change is available with advance notice.',
})

const buildReviews = (shopName: string): Review[] => [
  { id: `${shopName}-r1`, name: 'Su Su', stars: 5, text: `Beautifully executed by ${shopName}. Communication was smooth and professional.`, date: '12 Feb 2026' },
  { id: `${shopName}-r2`, name: 'May & Ko', stars: 5, text: 'Great quality, punctual team, and very friendly support throughout.', date: '28 Jan 2026' },
  { id: `${shopName}-r3`, name: 'Aung & Ei', stars: 4, text: 'Strong value for the package and clear deliverables.', date: '08 Jan 2026' },
]

const includesByCategory = (categoryId: string): IncludesGroup[] => {
  switch (categoryId) {
    case 'bridal-beauty':
      return [
        { title: 'Beauty Prep', items: ['HD bridal makeup', 'Hair styling and pinning', 'Touch-up essentials'] },
        { title: 'Team Support', items: ['Assistant support', 'On-site prep', 'Look transition support'] },
      ]
    case 'clothing-fashion':
      return [
        { title: 'Outfit', items: ['Primary attire set', 'Accessory matching', 'Final fitting session'] },
      ]
    case 'photo-video':
      return [
        { title: 'Coverage', items: ['Full-day coverage', 'Cinematic highlight', 'Edited digital gallery'] },
      ]
    case 'deco-floral':
      return [
        { title: 'Styling', items: ['Stage concept styling', 'Aisle decor setup', 'Centerpiece arrangement'] },
      ]
    case 'venue-setup':
      return [
        { title: 'Venue Bundle', items: ['Hall reservation', 'Basic lighting', 'On-site coordinator'] },
      ]
    case 'catering-cake':
      return [
        { title: 'Food & Beverage', items: ['Menu tasting', 'Service staff', 'Dessert station'] },
      ]
    case 'entertainment-hosting':
      return [
        { title: 'Performance', items: ['Live show set', 'MC support', 'Soundcheck setup'] },
      ]
    case 'favors-invitations':
      return [
        { title: 'Print & Gift', items: ['Invitation cards', 'RSVP inserts', 'Premium paper stock'] },
      ]
    case 'transportation':
      return [
        { title: 'Ride Service', items: ['Lead car', 'Chauffeur', 'Route planning'] },
      ]
    case 'planning-coordination':
      return [
        { title: 'Planning Scope', items: ['Vendor coordination', 'Timeline planning', 'Day-of management'] },
      ]
    case 'health-fitness':
      return [
        { title: 'Wellness', items: ['Program schedule', 'Coach check-ins', 'Progress tracking'] },
      ]
    default:
      return [
        { title: 'Travel Includes', items: ['Hotel stay', 'Airport transfer', 'Breakfast'] },
      ]
  }
}

const addOnsByCategory = (categoryId: string): AddOnGroup[] => {
  switch (categoryId) {
    case 'bridal-beauty':
      return [
        {
          title: 'Beauty Add-ons',
          items: [
            { id: 'extra-artist', name: 'Extra artist support', addPriceMMK: 200000 },
            { id: 'premium-kit', name: 'Premium cosmetics kit', addPriceMMK: 180000 },
            { id: 'early-call', name: 'Early call time', addPriceMMK: 120000 },
          ],
        },
      ]
    case 'photo-video':
      return [
        {
          title: 'Media Add-ons',
          items: [
            { id: 'drone', name: 'Drone coverage', addPriceMMK: 250000 },
            { id: 'same-day', name: 'Same-day edit teaser', addPriceMMK: 300000 },
            { id: 'extra-hour', name: 'Extra coverage hour', addPriceMMK: 180000 },
          ],
        },
      ]
    case 'venue-setup':
      return [
        {
          title: 'Venue Add-ons',
          items: [
            { id: 'vip-lounge', name: 'VIP lounge setup', addPriceMMK: 320000 },
            { id: 'premium-light', name: 'Premium light rig', addPriceMMK: 280000 },
            { id: 'after-party', name: 'After-party extension', addPriceMMK: 260000 },
          ],
        },
      ]
    case 'honeymoon-travel':
      return [
        {
          title: 'Travel Upgrades',
          items: [
            { id: 'ocean-view', name: 'Ocean view room', addPriceMMK: 450000 },
            { id: 'private-tour', name: 'Private tour day', addPriceMMK: 520000 },
          ],
        },
      ]
    default:
      return [
        {
          title: 'Optional Add-ons',
          items: [
            { id: 'priority-team', name: 'Priority support team', addPriceMMK: 180000 },
            { id: 'extended-hours', name: 'Extended service hours', addPriceMMK: 220000 },
          ],
        },
      ]
  }
}

const extraSectionsByCategory = (categoryId: string): ExtraSection[] => {
  switch (categoryId) {
    case 'bridal-beauty':
      return [
        {
          type: 'STYLE_GALLERY',
          title: 'Signature Looks',
          items: [
            { label: 'Natural Glow', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80' },
            { label: 'Soft Glam', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=80' },
          ],
        },
        { type: 'CHOICE_CHIPS', title: 'Look Style', key: 'lookStyle', choices: ['Natural', 'Soft Glam', 'Bold Glam'] },
        {
          type: 'SPEC_TABLE',
          title: 'Team & Brands',
          rows: [
            { label: 'Artists', value: '2 Senior Artists' },
            { label: 'Brands', value: 'Dior / NARS / MAC' },
            { label: 'Touch-ups', value: 'Up to 6 hours' },
          ],
        },
      ]
    case 'clothing-fashion':
      return [
        { type: 'CHOICE_CHIPS', title: 'Size', key: 'size', choices: ['S', 'M', 'L', 'Custom'] },
        { type: 'CHOICE_CHIPS', title: 'Purchase Type', key: 'rentBuy', choices: ['Rent', 'Buy'] },
        {
          type: 'SPEC_TABLE',
          title: 'Garment Specs',
          rows: [
            { label: 'Fabric', value: 'Silk blend / Lace' },
            { label: 'Fittings', value: '2 sessions included' },
            { label: 'Delivery', value: '5-7 days' },
          ],
        },
      ]
    case 'photo-video':
      return [
        {
          type: 'SPEC_TABLE',
          title: 'Deliverables',
          rows: [
            { label: 'Photos', value: '350 edited images' },
            { label: 'Film', value: '5-minute highlight reel' },
            { label: 'Turnaround', value: '14 working days' },
          ],
        },
        { type: 'CHOICE_CHIPS', title: 'Visual Style', key: 'photoStyle', choices: ['Classic', 'Cinematic', 'Editorial'] },
      ]
    case 'deco-floral':
      return [
        {
          type: 'STYLE_GALLERY',
          title: 'Theme Boards',
          items: [
            { label: 'Garden Luxe', image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80' },
            { label: 'Modern White', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80' },
          ],
        },
        { type: 'CHOICE_CHIPS', title: 'Palette', key: 'palette', choices: ['White & Gold', 'Blush', 'Emerald'] },
      ]
    case 'venue-setup':
      return [
        {
          type: 'SPEC_TABLE',
          title: 'Venue Information',
          rows: [
            { label: 'Capacity', value: '300 guests' },
            { label: 'Facilities', value: 'Parking, Generator, AC' },
            { label: 'Setup Access', value: '4 hours before event' },
          ],
        },
        { type: 'CHOICE_CHIPS', title: 'Time Slot', key: 'timeSlot', choices: ['Morning', 'Afternoon', 'Evening'] },
      ]
    case 'catering-cake':
      return [
        {
          type: 'MENU_TIERS',
          title: 'Menu Tiers',
          tiers: [
            { name: 'Standard', priceAdd: 0, highlights: ['3 mains', '2 desserts'] },
            { name: 'Premium', priceAdd: 350000, highlights: ['5 mains', 'live station'] },
            { name: 'Luxury', priceAdd: 650000, highlights: ['7 mains', 'chef carving station'] },
          ],
        },
        { type: 'CHOICE_CHIPS', title: 'Guest Range', key: 'guestRange', choices: ['100-150', '150-250', '250-400'] },
      ]
    case 'entertainment-hosting':
      return [
        { type: 'CHOICE_CHIPS', title: 'Performance Type', key: 'performanceType', choices: ['Live Band', 'DJ', 'Acoustic Duo'] },
        {
          type: 'SPEC_TABLE',
          title: 'Equipment',
          rows: [
            { label: 'Sound', value: '4 speaker rig' },
            { label: 'Lighting', value: 'Stage wash + moving heads' },
            { label: 'Crew', value: '2 technicians' },
          ],
        },
      ]
    case 'favors-invitations':
      return [
        { type: 'CHOICE_CHIPS', title: 'Quantity Pack', key: 'quantityPack', choices: ['100 pcs', '200 pcs', '300 pcs'] },
        {
          type: 'SPEC_TABLE',
          title: 'Print Details',
          rows: [
            { label: 'Material', value: 'Premium cotton stock' },
            { label: 'Proofing', value: '2 revision rounds' },
            { label: 'Production', value: '5 business days' },
          ],
        },
      ]
    case 'transportation':
      return [
        { type: 'CHOICE_CHIPS', title: 'Hours Block', key: 'hoursBlock', choices: ['4 hours', '8 hours', '12 hours'] },
        {
          type: 'SPEC_TABLE',
          title: 'Pickup Zones',
          rows: [
            { label: 'Zone A', value: 'Downtown Yangon' },
            { label: 'Zone B', value: 'North Yangon' },
            { label: 'Zone C', value: 'Airport route' },
          ],
        },
      ]
    case 'planning-coordination':
      return [
        { type: 'CHOICE_CHIPS', title: 'Planning Scope', key: 'planningScope', choices: ['Day-of', 'Partial', 'Full Planning'] },
        {
          type: 'SPEC_TABLE',
          title: 'Milestones',
          rows: [
            { label: 'Kickoff', value: 'Week 1' },
            { label: 'Vendor Lock', value: 'Week 3-5' },
            { label: 'Final Run', value: 'Week 7' },
          ],
        },
      ]
    case 'health-fitness':
      return [
        { type: 'CHOICE_CHIPS', title: 'Program Weeks', key: 'programWeeks', choices: ['4 weeks', '8 weeks', '12 weeks'] },
        {
          type: 'SPEC_TABLE',
          title: 'Session Schedule',
          rows: [
            { label: 'Frequency', value: '3 sessions/week' },
            { label: 'Mode', value: 'In-person + virtual' },
            { label: 'Support', value: 'Diet guide included' },
          ],
        },
      ]
    default:
      return [
        {
          type: 'SPEC_TABLE',
          title: 'Travel Includes',
          rows: [
            { label: 'Hotel', value: '4-star resort stay' },
            { label: 'Transfers', value: 'Airport round trip' },
            { label: 'Excludes', value: 'Flight tickets' },
          ],
        },
        {
          type: 'TRAVEL_MONTHS',
          title: 'Travel Months',
          months: ['November 2026', 'December 2026', 'January 2027'],
        },
      ]
  }
}

const makePackage = (shopId: string, categoryId: string, idx: number): Package => {
  const shop = shops.find((item) => item.id === shopId)
  if (!shop) {
    throw new Error(`Shop not found: ${shopId}`)
  }

  const template = templateByCategory[categoryId] ?? 'SERVICE'
  const basePrice = shop.startingPriceMMK
  const plus = idx === 2 ? Math.round(basePrice * 0.45) : Math.round(basePrice * 0.25)

  return {
    id: `${shop.id}-pkg-${idx}`,
    shopId: shop.id,
    categoryId,
    template,
    title: idx === 1 ? `${shop.name} Signature Package` : `${shop.name} Premium Experience`,
    tagline: idx === 1 ? 'Balanced essentials for a memorable celebration.' : 'Elevated styling with premium enhancements.',
    verified: shop.verified,
    vendorName: shop.name,
    heroImages: [shop.image, secondaryImages[idx % secondaryImages.length], secondaryImages[(idx + 1) % secondaryImages.length]],
    priceMMK: basePrice + plus,
    location: shop.location,
    duration: template === 'TRAVEL' ? '5D4N' : '8 hours',
    guestRange: ['venue-setup', 'catering-cake'].includes(categoryId) ? '150 - 300 guests' : undefined,
    includesGroups: includesByCategory(categoryId),
    addOnGroups: addOnsByCategory(categoryId),
    policies: buildPolicies(shop.name),
    reviews: buildReviews(shop.name),
    extraSections: extraSectionsByCategory(categoryId),
  }
}

const fullPackCategories = new Set(['bridal-beauty', 'photo-video', 'venue-setup'])

export const packages: Package[] = shops.flatMap((shop) => {
  const count = fullPackCategories.has(shop.categoryId) ? 2 : 1
  return Array.from({ length: count }).map((_, index) => makePackage(shop.id, shop.categoryId, index + 1))
})

export const getShopById = (id: string) => shops.find((shop) => shop.id === id) ?? null

export const getPackagesByShopId = (shopId: string) => packages.filter((item) => item.shopId === shopId)

export const getPackageById = (packageId: string) => packages.find((item) => item.id === packageId) ?? null

export const getPackagesByCategory = (categoryId: string) => packages.filter((item) => item.categoryId === categoryId)
