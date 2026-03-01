import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Calculator,
  Camera,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Film,
  Gem,
  Gift,
  Heart,
  HelpCircle,
  Home,
  History,
  Info,
  LoaderCircle,
  MapPin,
  Music,
  Package,
  Paintbrush,
  Plane,
  Search,
  Settings2,
  Shirt,
  Sparkles,
  Star,
  Stethoscope,
  Store,
  Utensils,
  User,
  WandSparkles,
  X,
} from 'lucide-react'
import { vendors, weddingPackages, type Vendor, type WeddingPackage } from './data/mock'

type View =
  | 'home'
  | 'packages'
  | 'packageDetail'
  | 'vendors'
  | 'vendorDetail'
  | 'selection'
  | 'profile'
  | 'saved'
  | 'ai'
  | 'orderHistory'
  | 'orderDetail'

type HomeActionItem = {
  name: string
  icon: ComponentType<{ size?: number; className?: string }>
  onClick: () => void
}

type HomeCategoryItem = {
  name: string
  icon: ComponentType<{ size?: number; className?: string }>
}

type FilterState = {
  priceRange: [number, number]
  categories: string[]
}

type SelectedPackage = (typeof weddingPackages)[number] & { selected: boolean }
type ProfileModalKey = 'account' | 'about' | 'partner' | 'terms' | 'faq'
type ProfileMenuKey = ProfileModalKey | 'orders'

type OrderStatus = 'Paid' | 'Pending' | 'Failed'
type PaymentStep = 'idle' | 'method' | 'pin' | 'success'
type OrderItem = {
  id: string
  productName: string
  vendorName: string
  orderDate: string
  totalMMK: number
  status: OrderStatus
  bookingDate: string
  options: string[]
  category: string
  location?: string
  duration?: string
  paymentRef: string
  paymentDate: string
}

const MMK_MAX = 50_000_000
const PRICE_STEP = 500_000

const moneyMMK = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const moneyMMKDecimal = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const shopNameHints = vendors.map((vendor) => vendor.name)

const filterCategories = [
  'Photography',
  'Venue',
  'Full Combo',
  'Luxury',
  'Budget-Friendly',
  'Decoration',
  'Catering',
  'Makeup',
  'Entertainment',
  'Transportation',
  'Invitations',
  'Clothing',
  'Jewelry',
  'Honeymoon',
  'Health',
]

const vendorTabs = [
  'All',
  'Bridal Beauty',
  'Catering',
  'Clothing',
  'Decoration',
  'Entertainment',
  'Health',
  'Honeymoon',
  'Invitations',
  'Jewelry',
  'Photography',
  'Transportation',
  'Venue',
]

const profileMenuItems: { key: ProfileMenuKey; title: string; icon: ComponentType<{ size?: number; className?: string }> }[] = [
  { key: 'account' as const, title: 'User Account', icon: User },
  { key: 'orders' as const, title: 'Order History', icon: History },
  { key: 'about' as const, title: 'About Us', icon: Info },
  { key: 'partner' as const, title: 'Become a Shop Partner', icon: Store },
  { key: 'terms' as const, title: 'Terms and Conditions', icon: FileText },
  { key: 'faq' as const, title: 'FAQ', icon: HelpCircle },
]

const initialFilters: FilterState = {
  priceRange: [0, MMK_MAX],
  categories: [],
}

const heroSlides = [
  {
    title: 'Royal Ocean Package',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Luxe Ballroom Package',
    image:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Garden Bliss Package',
    image:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Cinematic Memories Package',
    image:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Intimate Signature Package',
    image:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1800&q=80',
  },
]


const orderHistoryData: OrderItem[] = [
  {
    id: 'EVR-2026-00091',
    productName: 'Royal Gold Combo',
    vendorName: 'EverAfter Premium Studio',
    orderDate: '12 Feb 2026',
    totalMMK: 12_800_000,
    status: 'Paid',
    bookingDate: '20 Mar 2026',
    options: ['Full-day photo + video', 'Catering for 300 guests', 'Stage floral styling'],
    category: 'Full Combo',
    location: 'Yangon',
    duration: '12 hours',
    paymentRef: 'KBZ-PAID-8821',
    paymentDate: '12 Feb 2026',
  },
  {
    id: 'EVR-2026-00104',
    productName: 'Signature Photo & Glam',
    vendorName: 'Golden Hour Studio',
    orderDate: '02 Feb 2026',
    totalMMK: 5_600_000,
    status: 'Pending',
    bookingDate: '05 Apr 2026',
    options: ['Cinematic pre-wedding', 'HD bridal makeup', 'Highlight teaser reel'],
    category: 'Photography',
    location: 'Yangon',
    duration: '8 hours',
    paymentRef: 'KBZ-PEND-4102',
    paymentDate: '02 Feb 2026',
  },
  {
    id: 'EVR-2026-00118',
    productName: 'Aurelia Diamond Heritage Set',
    vendorName: 'Aurelia Jewel House',
    orderDate: '27 Jan 2026',
    totalMMK: 6_800_000,
    status: 'Failed',
    bookingDate: 'N/A',
    options: ['Gold band set', 'Certification & warranty'],
    category: 'Jewelry',
    paymentRef: 'KBZ-FAIL-0933',
    paymentDate: '27 Jan 2026',
  },
]

const orderStatusStyles: Record<OrderStatus, string> = {
  Paid: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  Pending: 'border-amber-200 bg-amber-50 text-amber-700',
  Failed: 'border-rose-200 bg-rose-50 text-rose-700',
}

const fallbackHeroImage =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="900" viewBox="0 0 1400 900">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#E8F1FB"/>
          <stop offset="1" stop-color="#CFE3FA"/>
        </linearGradient>
      </defs>
      <rect width="1400" height="900" fill="url(#g)"/>
      <circle cx="260" cy="210" r="160" fill="rgba(13,92,171,0.08)"/>
      <circle cx="1120" cy="260" r="180" fill="rgba(13,92,171,0.1)"/>
    </svg>`,
  )

const packageImageByCategory: Record<string, string> = {
  Photography:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
  Venue:
    'https://images.unsplash.com/photo-1465495976277-4387d4b0d799?auto=format&fit=crop&w=1400&q=80',
  Decoration:
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80',
  Catering:
    'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80',
  Entertainment:
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=80',
  Transportation:
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=80',
  Invitations:
    'https://images.unsplash.com/photo-1487843499992-df13f8b3c66f?auto=format&fit=crop&w=1400&q=80',
  Clothing:
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80',
  Jewelry:
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=80',
  Honeymoon:
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
  Health:
    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80',
  Makeup:
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80',
}

const homeCategories: HomeCategoryItem[] = [
  { name: 'Bridal Beauty', icon: Sparkles },
  { name: 'Catering', icon: Utensils },
  { name: 'Clothing', icon: Shirt },
  { name: 'Decoration', icon: Paintbrush },
  { name: 'Entertainment', icon: WandSparkles },
  { name: 'Health', icon: Stethoscope },
  { name: 'Honeymoon', icon: Plane },
  { name: 'Invitations', icon: Gift },
  { name: 'Jewelry', icon: Gem },
  { name: 'Photography', icon: Camera },
  { name: 'Transportation', icon: Car },
  { name: 'Venue', icon: MapPin },
]

const vendorCategoryToPackageCategory: Record<string, string> = {
  Makeup: 'Makeup',
  'Groom Styling': 'Makeup',
  Decor: 'Decoration',
  Florist: 'Decoration',
  Photography: 'Photography',
  Videography: 'Photography',
  Venue: 'Venue',
  Catering: 'Catering',
  'Live Music': 'Entertainment',
  Transport: 'Transportation',
  Jewelry: 'Jewelry',
  Honeymoon: 'Honeymoon',
  'Bridal Wear': 'Clothing',
  Health: 'Health',
  Invitations: 'Invitations',
}

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

const formatMMK = (value: number) => `${moneyMMK.format(value)} MMK`

const cleanFeatureText = (text: string) => text.replace(/^[^a-zA-Z0-9]+/g, '').trim()

const getFeatureIcon = (text: string) => {
  const normalized = text.toLowerCase()

  if (/(photo|photography|camera)/.test(normalized)) return Camera
  if (/(video|cinematic|film)/.test(normalized)) return Film
  if (/(makeup|glam|beauty)/.test(normalized)) return Sparkles
  if (/(catering|menu|dessert|buffet|dinner)/.test(normalized)) return Utensils
  if (/(venue|ballroom|hall)/.test(normalized)) return MapPin
  if (/(band|music|sound)/.test(normalized)) return Music
  if (/(decor|floral|stage)/.test(normalized)) return Paintbrush
  if (/(transport|ride|car|chauffeur|fleet)/.test(normalized)) return Car
  if (/(invitation|stationery|rsvp|calligraphy)/.test(normalized)) return Gift
  if (/(jewel|diamond|gold|ring|carat|gem)/.test(normalized)) return Gem
  if (/(dress|gown|suit|tailor|fabric|couture)/.test(normalized)) return Shirt
  if (/(spa|wellness|health|massage|therapy|relax)/.test(normalized)) return Stethoscope
  if (/(honeymoon|travel|flight|resort|hotel|island)/.test(normalized)) return Plane

  return Sparkles
}

const normalizeVendorPrice = (price: number) => (price < 10_000 ? price * 1000 : price)

const getPackageImage = (pack: WeddingPackage) => {
  const matchedCategory = pack.categories.find((category) => packageImageByCategory[category])
  return packageImageByCategory[matchedCategory ?? ''] ?? pack.image ?? fallbackHeroImage
}

const buildVendorIncludes = (category: string, vendorCategory: string) => {
  if (vendorCategory === 'Groom Styling') {
    return ['Groom styling and hair design', 'Skin prep and touch-ups', 'On-day grooming support']
  }

  if (vendorCategory === 'Bridal Wear') {
    return ['Custom fittings and tailoring', 'Fabric consultation', 'Accessory styling support']
  }

  if (vendorCategory === 'Florist') {
    return ['Bridal bouquet and boutonniere', 'Ceremony floral styling', 'Table centerpiece designs']
  }

  if (vendorCategory === 'Decor') {
    return ['Stage styling and florals', 'Lighting mood setup', 'Ceremony aisle decor']
  }

  if (vendorCategory === 'Videography') {
    return ['Full-day cinematic coverage', 'Highlight film delivery', 'Drone shots upon request']
  }

  if (vendorCategory === 'Photography') {
    return ['Full-day coverage', 'Edited gallery delivery', 'Cinematic highlight session']
  }

  if (vendorCategory === 'Transport') {
    return ['Decorated lead car', 'Chauffeur service (8 hours)', 'Route planning support']
  }

  if (vendorCategory === 'Live Music') {
    return ['Live band or DJ set', 'Sound system setup', 'MC coordination']
  }

  if (vendorCategory === 'Catering') {
    return ['Multi-course menu tasting', 'Service staff', 'Dessert and beverage station']
  }

  switch (category) {
    case 'Makeup':
      return ['HD bridal makeup', 'Hair styling and prep', 'Touch-up kit included']
    case 'Decoration':
      return ['Stage styling and florals', 'Lighting mood setup', 'Ceremony aisle decor']
    case 'Venue':
      return ['Hall rental (6 hours)', 'Basic lighting setup', 'On-site coordinator']
    case 'Clothing':
      return ['Custom fittings and tailoring', 'Fabric consultation', 'Accessory styling support']
    case 'Jewelry':
      return ['Certified materials', 'Engraving options', 'Warranty and care']
    case 'Honeymoon':
      return ['4-star hotel stay', 'Airport transfers', 'Daily breakfast']
    case 'Transportation':
      return ['Decorated lead car', 'Chauffeur service (8 hours)', 'Route planning support']
    case 'Health':
      return ['Pre-wedding spa ritual', 'Couple massage session', 'Relaxation lounge access']
    case 'Invitations':
      return ['Custom invitation suite', 'RSVP cards', 'Premium paper stock']
    default:
      return ['Premium consultation', 'On-day coordination', 'Curated service add-ons']
  }
}

const buildVendorPackages = (vendor: Vendor) => {
  const baseCategory = vendorCategoryToPackageCategory[vendor.category] ?? vendor.category
  const basePrice = normalizeVendorPrice(vendor.startingPrice)
  const signatureIncludes = buildVendorIncludes(baseCategory, vendor.category)
  const premiumIncludes = [
    ...signatureIncludes.slice(0, 2),
    'Priority coordination',
    'On-day support team',
  ]

  return [
    {
      id: 1000 + vendor.id * 10 + 1,
      title: `${vendor.name} Signature Package`,
      vendorName: vendor.name,
      verified: vendor.verified,
      image: vendor.image,
      priceMMK: Math.round(basePrice * 3),
      categories: [baseCategory],
      includes: signatureIncludes,
    },
    {
      id: 1000 + vendor.id * 10 + 2,
      title: `${vendor.name} Premium Experience`,
      vendorName: vendor.name,
      verified: vendor.verified,
      image: vendor.image,
      priceMMK: Math.round(basePrice * 4.5),
      categories: [baseCategory, 'Luxury'],
      includes: premiumIncludes,
    },
  ]
}

const matchesVendorCategory = (vendor: Vendor, activeCategory: string) => {
  if (activeCategory === 'All') return true

  if (activeCategory === 'Bridal Beauty') {
    return ['Makeup', 'Groom Styling'].includes(vendor.category)
  }

  if (activeCategory === 'Catering') {
    return vendor.category === 'Catering'
  }

  if (activeCategory === 'Clothing') {
    return ['Bridal Wear', 'Groom Styling'].includes(vendor.category)
  }

  if (activeCategory === 'Decoration') {
    return vendor.category === 'Decor'
  }

  if (activeCategory === 'Entertainment') {
    return vendor.category === 'Live Music'
  }

  if (activeCategory === 'Health') {
    return vendor.category === 'Health'
  }

  if (activeCategory === 'Honeymoon') {
    return vendor.category === 'Honeymoon'
  }

  if (activeCategory === 'Invitations') {
    return vendor.category === 'Invitations'
  }

  if (activeCategory === 'Jewelry') {
    return vendor.category === 'Jewelry'
  }

  if (activeCategory === 'Photography') {
    return ['Photography', 'Videography'].includes(vendor.category)
  }

  if (activeCategory === 'Transportation') {
    return vendor.category === 'Transport'
  }

  if (activeCategory === 'Venue') {
    return vendor.category === 'Venue'
  }

  return false
}

function App() {
  const [view, setView] = useState<View>('home')
  const [viewHistory, setViewHistory] = useState<View[]>(['home'])
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [ripples, setRipples] = useState<number[]>([])
  const [activeSlide, setActiveSlide] = useState(0)
  const [searchHintIndex, setSearchHintIndex] = useState(0)
  const [homeSearch, setHomeSearch] = useState('')
  const [homeSearchError, setHomeSearchError] = useState('')

  const [packageSearch, setPackageSearch] = useState('')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(initialFilters)
  const [draftFilters, setDraftFilters] = useState<FilterState>(initialFilters)

  const [vendorSearch, setVendorSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeProfileModal, setActiveProfileModal] = useState<ProfileModalKey | null>(null)
  const [selectedPackageDetail, setSelectedPackageDetail] = useState<(typeof weddingPackages)[number] | null>(null)
  const [detailSlideIndex, setDetailSlideIndex] = useState(0)
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null)
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    about: true,
    deliverables: false,
    timeline: false,
    cancellation: false,
  })
  const [selectedServiceOptions, setSelectedServiceOptions] = useState<Record<string, boolean>>({})
  const [selectedTier, setSelectedTier] = useState<'Basic' | 'Standard' | 'Premium'>('Standard')
  const [selectedSize, setSelectedSize] = useState('M')
  const [selectedMaterial, setSelectedMaterial] = useState('Gold')
  const [selectedEngraving, setSelectedEngraving] = useState(false)
  const [selectedRental, setSelectedRental] = useState<'Rent' | 'Buy'>('Rent')
  const [selectedTravelMonth, setSelectedTravelMonth] = useState('November 2026')

  const [selectedPackages, setSelectedPackages] = useState<SelectedPackage[]>(
    weddingPackages.slice(0, 5).map((item) => ({ ...item, selected: true })),
  )
  const [savedPackages, setSavedPackages] = useState<WeddingPackage[]>([])
  const [isRecalculating, setIsRecalculating] = useState(false)
  const [hasCalculated, setHasCalculated] = useState(false)
  const [isTermsPromptOpen, setIsTermsPromptOpen] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [paymentStep, setPaymentStep] = useState<PaymentStep>('idle')
  const [pinCode, setPinCode] = useState('')
  const [transactionNo, setTransactionNo] = useState('01003877277368126989')
  const [transactionTime, setTransactionTime] = useState('07/08/2025 21:25:34')
  const vendorTabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const vendorTabContainerRef = useRef<HTMLDivElement | null>(null)
  const scrollPositionsRef = useRef<Record<string, number>>({})
  const prevViewRef = useRef<View>(view)

  const preserveScrollViews = useMemo(() => new Set<View>(['vendors', 'packages']), [])

  useEffect(() => {
    const sliderTimer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 4200)

    return () => window.clearInterval(sliderTimer)
  }, [])

  useEffect(() => {
    if (shopNameHints.length === 0) return
    const searchTimer = window.setInterval(() => {
      setSearchHintIndex((current) => (current + 1) % shopNameHints.length)
    }, 2400)

    return () => window.clearInterval(searchTimer)
  }, [])

  const findBestVendorMatch = (query: string) => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return null

    const candidates = vendors.filter((vendor) => {
      const name = vendor.name.toLowerCase()
      const category = vendor.category.toLowerCase()
      return name.includes(normalized) || category.includes(normalized)
    })

    if (candidates.length === 0) return null

    return candidates.sort((a, b) => {
      const nameA = a.name.toLowerCase()
      const nameB = b.name.toLowerCase()
      const exactA = nameA === normalized
      const exactB = nameB === normalized
      if (exactA !== exactB) return exactA ? -1 : 1
      const startsA = nameA.startsWith(normalized)
      const startsB = nameB.startsWith(normalized)
      if (startsA !== startsB) return startsA ? -1 : 1
      return nameA.localeCompare(nameB)
    })[0]
  }

  const handleHomeSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const fallbackQuery = shopNameHints[searchHintIndex] ?? ''
    const query = homeSearch.trim().length > 0 ? homeSearch : fallbackQuery
    const match = findBestVendorMatch(query)

    if (!match) {
      setHomeSearchError('No shop found.')
      return
    }

    setHomeSearchError('')
    openVendorDetail(match)
  }

  useEffect(() => {
    if (view !== 'vendors') return
    const tab = vendorTabRefs.current[activeCategory]
    if (!tab) return
    tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [activeCategory, view])

  useLayoutEffect(() => {
    const previousView = prevViewRef.current
    if (previousView === view) return

    if (preserveScrollViews.has(previousView)) {
      scrollPositionsRef.current[previousView] = window.scrollY
    }

    const nextScroll = preserveScrollViews.has(view) ? scrollPositionsRef.current[view] ?? 0 : 0
    window.scrollTo({ top: nextScroll, left: 0, behavior: 'auto' })
    prevViewRef.current = view
  }, [preserveScrollViews, view])

  useEffect(() => {
    if (view !== 'home') return
    setHomeSearch('')
    setHomeSearchError('')
  }, [view])

  useEffect(() => {
    if (view !== 'packageDetail') return
    const slideTimer = window.setInterval(() => {
      setDetailSlideIndex((current) => (current + 1) % 3)
    }, 4200)

    return () => window.clearInterval(slideTimer)
  }, [view, selectedPackageDetail?.id])

  const triggerCalculatorRipple = () => {
    const id = Date.now()
    setRipples((current) => [...current, id])

    window.setTimeout(() => {
      setRipples((current) => current.filter((item) => item !== id))
    }, 520)
  }

  const navigateTo = (next: View) => {
    setViewHistory((current) => {
      const last = current[current.length - 1]
      if (last === next) return current
      return [...current, next]
    })
    setView(next)
  }

  const openSelectionPage = () => {
    triggerCalculatorRipple()
    navigateTo('selection')
  }

  const openSaved = () => {
    navigateTo('saved')
  }

  const openPackages = () => {
    navigateTo('packages')
  }

  const openAIChat = () => {
    navigateTo('ai')
  }

  const goBack = () => {
    setViewHistory((current) => {
      if (current.length <= 1) return current
      const nextHistory = current.slice(0, -1)
      setView(nextHistory[nextHistory.length - 1])
      return nextHistory
    })
  }

  const openProfile = () => {
    navigateTo('profile')
  }

  const openOrderHistory = () => {
    navigateTo('orderHistory')
  }

  const openOrderDetail = (order: OrderItem) => {
    setSelectedOrder(order)
    navigateTo('orderDetail')
  }

  const goPrevSlide = () => {
    setActiveSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length)
  }

  const goNextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length)
  }

  const openVendors = (category?: string) => {
    setVendorSearch('')
    setActiveCategory(category ?? 'All')
    navigateTo('vendors')
  }

  const openFilterDrawer = () => {
    setDraftFilters(appliedFilters)
    setIsFilterOpen(true)
  }

  const openPackageDetail = (pack: (typeof weddingPackages)[number]) => {
    setSelectedPackageDetail(pack)
    setDetailSlideIndex(0)
    setOpenAccordions({
      about: true,
      deliverables: false,
      timeline: false,
      cancellation: false,
    })
    setSelectedServiceOptions({})
    setSelectedTier('Standard')
    setSelectedSize('M')
    setSelectedMaterial('Gold')
    setSelectedEngraving(false)
    setSelectedRental('Rent')
    setSelectedTravelMonth('November 2026')
    navigateTo('packageDetail')
  }

  const filteredPackages = useMemo(() => {
    const query = packageSearch.trim().toLowerCase()

    return weddingPackages.filter((item) => {
      const inPriceRange = item.priceMMK >= appliedFilters.priceRange[0] && item.priceMMK <= appliedFilters.priceRange[1]
      const inCategory =
        appliedFilters.categories.length === 0 || appliedFilters.categories.some((selected) => item.categories.includes(selected))

      const matchesQuery =
        query.length === 0 ||
        item.title.toLowerCase().includes(query) ||
        item.vendorName.toLowerCase().includes(query) ||
        item.includes.join(' ').toLowerCase().includes(query)

      return inPriceRange && inCategory && matchesQuery
    })
  }, [appliedFilters, packageSearch])

  const filteredVendors = useMemo(() => {
    const query = vendorSearch.trim().toLowerCase()

    return vendors.filter((vendor) => {
      const categoryMatch = matchesVendorCategory(vendor, activeCategory)
      const searchMatch = query.length === 0 || vendor.name.toLowerCase().includes(query)

      return categoryMatch && searchMatch
    })
  }, [vendorSearch, activeCategory])

  const vendorPackages = useMemo(() => {
    if (!selectedVendor) return []

    const directMatch = weddingPackages.filter((pack) => pack.vendorName === selectedVendor.name)
    if (directMatch.length > 0) return directMatch
    return buildVendorPackages(selectedVendor)
  }, [selectedVendor])

  const appliedFilterCount = useMemo(() => {
    let count = 0

    if (appliedFilters.priceRange[0] > 0 || appliedFilters.priceRange[1] < MMK_MAX) {
      count += 1
    }

    count += appliedFilters.categories.length

    return count
  }, [appliedFilters])

  const grandTotal = useMemo(() => {
    return selectedPackages.reduce((sum, item) => sum + item.priceMMK, 0)
  }, [selectedPackages])

  const activeNav = useMemo(() => {
    if (view === 'vendors' || view === 'vendorDetail' || view === 'packageDetail') return 'shops'
    if (view === 'profile') return 'profile'
    if (view === 'saved') return 'saved'
    return 'home'
  }, [view])

  const toggleSelectedPackage = (id: number) => {
    setSelectedPackages((current) =>
      current.map((item) => {
        if (item.id !== id) return item

        return {
          ...item,
          selected: !item.selected,
        }
      }),
    )
  }

  const handleCalculate = () => {
    setIsRecalculating(true)

    window.setTimeout(() => {
      setSelectedPackages((packages) => packages.filter((p) => p.selected))
      setIsRecalculating(false)
      setHasCalculated(true)
      setAcceptedTerms(false)
      setIsTermsPromptOpen(false)
      setPaymentStep('idle')
      setPinCode('')
    }, 700)
  }

  const openTermsPrompt = () => {
    setAcceptedTerms(false)
    setIsTermsPromptOpen(true)
  }

  const agreeTermsAndContinue = () => {
    setIsTermsPromptOpen(false)
    setPaymentStep('method')
  }

  const proceedToPin = () => {
    setPinCode('')
    setPaymentStep('pin')
  }

  const closePaymentFlow = () => {
    setPaymentStep('idle')
    setPinCode('')
  }

  const finishPaymentSuccess = () => {
    const now = new Date()
    const date = now.toLocaleDateString('en-GB').replace(/\//g, '/')
    const time = now.toLocaleTimeString('en-US', { hour12: false })

    setTransactionNo(`0100${Math.floor(100000000000000 + Math.random() * 900000000000000)}`)
    setTransactionTime(`${date} ${time}`)
    setPaymentStep('success')
    setPinCode('')
    setIsTermsPromptOpen(false)
  }

  const onPinKeyPress = (value: string) => {
    setPinCode((current) => {
      if (value === 'backspace') {
        return current.slice(0, -1)
      }

      if (current.length >= 6) return current
      const next = `${current}${value}`

      if (next.length === 6) {
        window.setTimeout(() => {
          finishPaymentSuccess()
        }, 250)
      }

      return next
    })
  }

  const goHomeAfterPayment = () => {
    setPaymentStep('idle')
    setHasCalculated(false)
    setSelectedPackages(weddingPackages.slice(0, 5).map((item) => ({ ...item, selected: true })))
    navigateTo('home')
  }

  const updateDraftMinPrice = (value: number) => {
    setDraftFilters((current) => ({
      ...current,
      priceRange: [Math.min(value, current.priceRange[1]), current.priceRange[1]],
    }))
  }

  const updateDraftMaxPrice = (value: number) => {
    setDraftFilters((current) => ({
      ...current,
      priceRange: [current.priceRange[0], Math.max(value, current.priceRange[0])],
    }))
  }

  const toggleCategory = (category: string) => {
    setDraftFilters((current) => {
      const exists = current.categories.includes(category)

      return {
        ...current,
        categories: exists ? current.categories.filter((item) => item !== category) : [...current.categories, category],
      }
    })
  }

  const applyFilters = () => {
    setAppliedFilters(draftFilters)
    setIsFilterOpen(false)
  }

  const resetDraftFilters = () => {
    setDraftFilters(initialFilters)
  }

  const openVendorDetail = (vendor: Vendor) => {
    setSelectedVendor(vendor)
    navigateTo('vendorDetail')
  }

  const toggleSavedPackage = (pack: WeddingPackage) => {
    setSavedPackages((current) => {
      const exists = current.some((item) => item.id === pack.id)
      return exists ? current.filter((item) => item.id !== pack.id) : [...current, pack]
    })
  }

  const isPackageSaved = (packId: number) => savedPackages.some((pack) => pack.id === packId)

  const applyBudgetPreset = (min: number, max: number) => {
    const nextFilters = {
      ...initialFilters,
      priceRange: [min, max],
    }
    setAppliedFilters(nextFilters)
    setDraftFilters(nextFilters)
    setPackageSearch('')
    navigateTo('packages')
  }

  const profileModalContent: Record<ProfileModalKey, { title: string; content: ReactNode }> = {
    account: {
      title: 'User Account',
      content: (
        <div className="space-y-2 text-sm text-slate-700">
          <p>
            <span className="font-semibold text-slate-900">Name:</span> Su Su
          </p>
          <p>
            <span className="font-semibold text-slate-900">Phone Number:</span> +95 9 123 456 789
          </p>
          <p>
            <span className="font-semibold text-slate-900">Gender:</span> Female
          </p>
          <p>
            <span className="font-semibold text-slate-900">BirthDate:</span> 12 Dec 1998
          </p>
        </div>
      ),
    },
    about: {
      title: 'About Us',
      content: (
        <p className="text-sm text-slate-700">
          EverAfter is a KBZPay-integrated wedding planning platform that connects couples with trusted vendors,
          curated packages, and secure digital booking.
        </p>
      ),
    },
    partner: {
      title: 'Become a Shop Partner',
      content: (
        <div className="text-sm text-slate-700">
          <p>Join EverAfter as a verified vendor partner.</p>
          <p className="mt-2">Requirements: business profile, service portfolio, pricing plan, and bank/KBZPay settlement info.</p>
        </div>
      ),
    },
    terms: {
      title: 'Terms and Conditions',
      content: (
        <p className="text-sm text-slate-700">
          All bookings are subject to package terms, vendor availability, payment verification, and cancellation policies set at
          checkout and confirmed in your digital receipt.
        </p>
      ),
    },
    faq: {
      title: 'FAQ',
      content: (
        <div className="space-y-2 text-sm text-slate-700">
          <p>
            <span className="font-semibold text-slate-900">How do I book?</span> Select a package or vendor, then complete KBZPay
            checkout.
          </p>
          <p>
            <span className="font-semibold text-slate-900">Can I cancel?</span> Yes, based on vendor cancellation terms.
          </p>
          <p>
            <span className="font-semibold text-slate-900">How do I contact support?</span> Use in-app chat from the bookings page.
          </p>
        </div>
      ),
    },
  }

  const homeActions: HomeActionItem[] = [
    { name: 'Packages', icon: Package, onClick: openPackages },
    { name: 'Shops', icon: Store, onClick: () => openVendors() },
    { name: 'Profile', icon: User, onClick: openProfile },
    { name: 'AI ChatBox', icon: Bot, onClick: openAIChat },
  ]

  const bottomNavItems = [
    { key: 'home', label: 'Home', icon: Home, onClick: () => navigateTo('home') },
    { key: 'shops', label: 'Shops', icon: Store, onClick: () => openVendors() },
    { key: 'saved', label: 'Saved', icon: Heart, onClick: openSaved },
    { key: 'profile', label: 'Profile', icon: User, onClick: openProfile },
  ]

  const homePage = (
    <main className="mx-auto max-w-[480px] px-4 pb-24 pt-4">
      <section className="relative h-[30vh] min-h-[220px] overflow-hidden rounded-3xl border border-[#CFE3FA] bg-[#E8F1FB] shadow-[0_14px_30px_rgba(13,92,171,0.2)] sm:h-[34vh]">
        <AnimatePresence mode="wait">
          <motion.img
            key={heroSlides[activeSlide].image}
            src={heroSlides[activeSlide].image}
            alt={heroSlides[activeSlide].title}
            className="absolute inset-0 h-full w-full object-cover"
            onError={(event) => {
              event.currentTarget.src = fallbackHeroImage
            }}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.75, ease: 'easeInOut' }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D5CAB]/40 via-[#0D5CAB]/18 to-[#0D5CAB]/8" />
        <button
          type="button"
          onClick={goPrevSlide}
          className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#0D5CAB] shadow-[0_8px_18px_rgba(13,92,171,0.18)] backdrop-blur-sm transition-transform active:scale-[0.96]"
          aria-label="Previous slide"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={goNextSlide}
          className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#0D5CAB] shadow-[0_8px_18px_rgba(13,92,171,0.18)] backdrop-blur-sm transition-transform active:scale-[0.96]"
          aria-label="Next slide"
        >
          <ChevronRight size={18} />
        </button>
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {heroSlides.map((slide, index) => (
            <span
              key={slide.title}
              className={`h-1.5 w-1.5 rounded-full transition ${index === activeSlide ? 'w-4 bg-white' : 'bg-white/60'}`}
            />
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-2xl bg-white px-5 pb-6 pt-7 shadow-[0_16px_30px_rgba(13,92,171,0.18)]">
          <motion.h1
            className="text-center text-[3.3rem] font-bold text-[#0D5CAB] tracking-[-0.02em]"
            style={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700 }}
            animate={{
              textShadow: [
                '0 0 6px rgba(13,92,171,0.14)',
                '0 0 14px rgba(13,92,171,0.22)',
                '0 0 6px rgba(13,92,171,0.14)',
              ],
              filter: ['blur(0px)', 'blur(0.2px)', 'blur(0px)'],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            EverAfter
          </motion.h1>
          <p className="mt-3 text-center text-xs font-medium tracking-[0.08em] text-[#6B7280]">
            From <span className="font-semibold text-[#0D5CAB]">YES</span> to EverAfter
          </p>

          <form
            onSubmit={handleHomeSearchSubmit}
            className="relative mt-4 flex h-12 items-center rounded-2xl bg-white px-4 shadow-[0_8px_18px_rgba(13,92,171,0.16)]"
          >
            <Search size={18} className="text-[#0D5CAB]" />
            <input
              value={homeSearch}
              onChange={(event) => {
                setHomeSearch(event.target.value)
                setHomeSearchError('')
              }}
              className="w-full bg-transparent pl-3 text-sm text-[#1F2937] outline-none placeholder:text-slate-400"
              aria-label="Search shops"
            />
            {!homeSearch && (
              <div className="pointer-events-none absolute left-11 right-20 text-sm text-slate-400">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={shopNameHints[searchHintIndex] ?? 'Search shops...'}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="block"
                  >
                    {shopNameHints[searchHintIndex] ?? 'Search shops...'}
                  </motion.span>
                </AnimatePresence>
              </div>
            )}
            <button
              type="submit"
              className="ml-2 inline-flex h-8 items-center justify-center rounded-full bg-[#E8F1FB] px-3 text-xs font-semibold text-[#0D5CAB] transition hover:bg-[#D9E8FB]"
            >
              Search
            </button>
          </form>
          {homeSearchError && (
            <p className="mt-2 text-xs font-medium text-[#B91C1C]">{homeSearchError}</p>
          )}

          <div className="mt-4 grid grid-cols-4 gap-3">
            {homeActions.map((item) => {
              const Icon = item.icon
              return (
                <motion.button
                  key={item.name}
                  type="button"
                  onClick={item.onClick}
                  whileTap={{ scale: 1.04 }}
                  className="flex min-h-11 flex-col items-center text-center"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_8px_16px_rgba(13,92,171,0.16)]">
                    <Icon size={22} className="text-[#0D5CAB]" />
                  </span>
                  <span className="mt-2 text-[11px] font-semibold text-[#1F2937]">{item.name}</span>
                </motion.button>
              )
            })}
          </div>
      </section>

      <section className="mt-5 rounded-2xl bg-[#E8F1FB] p-4">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Category Explorer</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {homeCategories.map((category) => {
              const Icon = category.icon
              return (
                <motion.button
                  type="button"
                  key={category.name}
                  onClick={() => openVendors(category.name)}
                  whileTap={{ scale: 1.04 }}
                  className="flex min-h-11 flex-col items-center justify-center rounded-xl bg-white px-1 py-3 text-center"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F1FB]">
                    <Icon size={16} className="text-[#0D5CAB]" />
                  </span>
                  <span className="mt-1.5 text-[10px] font-medium leading-tight text-[#1F2937]">{category.name}</span>
                </motion.button>
              )
            })}
          </div>
      </section>
    </main>
  )

  const profilePage = (
    <motion.main
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="mx-auto max-w-[480px] pb-4"
    >
      <header className="relative h-[15vh] min-h-[120px] bg-gradient-to-b from-[#0D5CAB] to-[#1A73D9] px-4 pt-4 text-white">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15"
          aria-label="Back"
        >
          <ArrowLeft size={20} className="text-white" />
        </button>

        <div className="absolute bottom-0 left-1/2 h-24 w-24 -translate-x-1/2 translate-y-1/2 rounded-full border-4 border-white bg-[#E8F1FB] p-1 shadow-sm">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#CFE3FA] text-[#0D5CAB]">
            <User size={34} />
          </div>
        </div>
      </header>

      <section className="px-4 pt-14">
        <div className="text-center">
          <h1 className="text-lg font-semibold text-slate-800">Su Su</h1>
        </div>

        <div className="mt-5 space-y-3">
          {profileMenuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                type="button"
                key={item.title}
                onClick={() => {
                  if (item.key === 'orders') {
                    openOrderHistory()
                  } else {
                    setActiveProfileModal(item.key)
                  }
                }}
                className="flex min-h-[86px] w-full items-center justify-between rounded-xl border border-[#CFE3FA] bg-white px-4 py-6 text-left transition hover:bg-[#E8F1FB] active:bg-[#E8F1FB]"
              >
                <span className="inline-flex items-center gap-3">
                  <Icon size={18} className="text-[#0D5CAB]" />
                  <span className="text-sm font-medium text-slate-800">{item.title}</span>
                </span>
              </button>
            )
          })}
        </div>
      </section>

    </motion.main>
  )

  const orderHistoryPage = (
    <main className="mx-auto max-w-[480px] pb-24 font-poppins">
      <header className="rounded-b-[32px] bg-white px-4 pb-4 pt-5 shadow-[0_12px_26px_rgba(13,92,171,0.12)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={goBack}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-sm"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Order History</h1>
        </div>
      </header>

      <section className="space-y-4 px-4 pt-6">
        {orderHistoryData.length === 0 ? (
          <div className="rounded-2xl bg-white p-6 text-center text-sm text-slate-600 shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
            You have no orders yet.
          </div>
        ) : (
          orderHistoryData.map((order) => (
            <article
              key={order.id}
              onClick={() => openOrderDetail(order)}
              className="cursor-pointer rounded-xl bg-white p-4 shadow-[0_12px_24px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{order.productName}</h3>
                  <p className="mt-1 text-xs text-[#6B7A90]">{order.vendorName}</p>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${orderStatusStyles[order.status]}`}
                >
                  {order.status}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-[#6B7A90]">
                <span>{order.orderDate}</span>
                <span className="text-sm font-semibold text-[#0D5CAB]">
                  {moneyMMK.format(order.totalMMK)} <span className="text-[10px] font-semibold text-[#0D5CAB]/60">MMK</span>
                </span>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  )

  const orderDetailPage = selectedOrder ? (
    <main className="mx-auto max-w-[480px] pb-24 font-poppins">
      <header className="rounded-b-[32px] bg-white px-4 pb-4 pt-5 shadow-[0_12px_26px_rgba(13,92,171,0.12)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={goBack}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-sm"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Order Detail</h1>
        </div>
        <p className="mt-2 text-center text-xs text-[#6B7A90]">Order ID: {selectedOrder.id}</p>
      </header>

      <section className="space-y-4 px-4 pt-6">
        <div className="rounded-2xl bg-white p-4 shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Order Summary</h2>
          <div className="mt-3 space-y-2 text-sm text-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-[#6B7A90]">Product</span>
              <span className="font-medium text-slate-900">{selectedOrder.productName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6B7A90]">Vendor</span>
              <span className="font-medium text-slate-900">{selectedOrder.vendorName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6B7A90]">Booking Date</span>
              <span className="font-medium text-slate-900">{selectedOrder.bookingDate}</span>
            </div>
            <div>
              <span className="text-[#6B7A90]">Selected options</span>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                {selectedOrder.options.map((option) => (
                  <li key={option} className="flex items-center gap-2">
                    <Check size={14} className="text-[#0D5CAB]" />
                    <span>{option}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Payment Information</h2>
          <div className="mt-3 space-y-2 text-sm text-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-[#6B7A90]">Amount paid</span>
              <span className="font-semibold text-[#0D5CAB]">
                {moneyMMK.format(selectedOrder.totalMMK)} <span className="text-[10px] font-semibold text-[#0D5CAB]/60">MMK</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6B7A90]">KBZPay reference</span>
              <span className="font-medium text-slate-900">{selectedOrder.paymentRef}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6B7A90]">Payment date</span>
              <span className="font-medium text-slate-900">{selectedOrder.paymentDate}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#6B7A90]">Status</span>
              <span
                className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                  selectedOrder.status === 'Paid'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : selectedOrder.status === 'Pending'
                      ? 'border-amber-200 bg-amber-50 text-amber-700'
                      : 'border-rose-200 bg-rose-50 text-rose-700'
                }`}
              >
                {selectedOrder.status === 'Paid' ? 'Success' : selectedOrder.status}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Service Details</h2>
          <div className="mt-3 space-y-2 text-sm text-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-[#6B7A90]">Category</span>
              <span className="font-medium text-slate-900">{selectedOrder.category}</span>
            </div>
            {selectedOrder.location && (
              <div className="flex items-center justify-between">
                <span className="text-[#6B7A90]">Location</span>
                <span className="font-medium text-slate-900">{selectedOrder.location}</span>
              </div>
            )}
            {selectedOrder.duration && (
              <div className="flex items-center justify-between">
                <span className="text-[#6B7A90]">Duration</span>
                <span className="font-medium text-slate-900">{selectedOrder.duration}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-3 pt-2">
          <button
            type="button"
            className="inline-flex h-12 items-center justify-center rounded-full border border-[#CFE3FA] bg-white text-sm font-semibold text-[#0D5CAB] shadow-[0_8px_16px_rgba(13,92,171,0.12)]"
          >
            Contact Vendor
          </button>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#0D5CAB] to-[#1A73D9] text-sm font-semibold text-white shadow-[0_12px_24px_rgba(13,92,171,0.28)]"
          >
            Back to Home
          </button>
        </div>
      </section>
    </main>
  ) : (
    <main className="mx-auto max-w-[480px] pb-24 font-poppins">
      <header className="rounded-b-[32px] bg-white px-4 pb-4 pt-5 shadow-[0_12px_26px_rgba(13,92,171,0.12)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={goBack}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-sm"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Order Detail</h1>
        </div>
      </header>
      <section className="px-4 pt-6">
        <div className="rounded-2xl bg-white p-6 text-center text-sm text-slate-600 shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
          No order selected.
        </div>
      </section>
    </main>
  )

  const packagePage = (
    <>
      <main className="mx-auto max-w-[480px] pb-40">
        <header className="rounded-b-[32px] bg-white px-5 pb-5 pt-5 shadow-[0_12px_26px_rgba(13,92,171,0.12)]">
          <div className="relative flex items-center justify-center">
            <button
              type="button"
              onClick={goBack}
              className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-sm"
              aria-label="Back"
            >
              <ArrowLeft size={20} className="text-[#0D5CAB]" />
            </button>
            <h1 className="text-xl font-semibold text-slate-900">Full Packages</h1>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <label className="flex h-12 flex-1 items-center gap-3 rounded-full bg-[#F5F7FA] px-4 text-slate-600 shadow-[0_6px_16px_rgba(15,23,42,0.08)]">
              <Search size={18} className="text-[#0D5CAB]" />
              <input
                value={packageSearch}
                onChange={(event) => setPackageSearch(event.target.value)}
                placeholder="Search by shop..."
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>
            <button
              type="button"
              onClick={openFilterDrawer}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-[0_6px_16px_rgba(15,23,42,0.08)]"
              aria-label="Open filters"
            >
              <Settings2 size={20} />
            </button>
          </div>
        </header>

        {appliedFilterCount > 0 && (
          <div className="px-5 pt-3">
            <span className="inline-flex rounded-full bg-[#0D5CAB] px-3 py-1 text-xs font-semibold text-white">
              {appliedFilterCount} Filters Applied
            </span>
          </div>
        )}

        <section className="grid grid-cols-2 gap-4 px-5 pt-4">
          {filteredPackages.length === 0 && (
            <article className="col-span-2 rounded-2xl bg-white p-5 text-center text-sm text-slate-600 shadow-sm">
              No packages found for your current search and filters.
            </article>
          )}

          {filteredPackages.map((pack) => (
            <article
              key={pack.id}
              onClick={() => openPackageDetail(pack)}
              className="cursor-pointer overflow-hidden rounded-3xl border border-[#E8F1FB] bg-white shadow-[0_16px_32px_rgba(13,92,171,0.12)] transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="relative">
                <img src={getPackageImage(pack)} alt={pack.title} className="h-32 w-full object-cover" loading="lazy" />
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    toggleSavedPackage(pack)
                  }}
                  className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F1FB]/90 text-[#0D5CAB] shadow-sm"
                  aria-label="Favorite package"
                >
                  <Heart
                    size={16}
                    className={isPackageSaved(pack.id) ? 'fill-[#0D5CAB]/20 text-[#0D5CAB]' : 'text-[#0D5CAB]'}
                  />
                </button>
                {pack.limitedTime && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#FFE8EF] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#B21F44]">
                    Limited
                  </span>
                )}
              </div>

              <div className="p-3">
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900">{pack.title}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-1 text-[11px] text-[#6B7A90]">
                  <span>{pack.vendorName}</span>
                  {pack.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F1FB] px-2 py-0.5 text-[10px] font-semibold text-[#0D5CAB]">
                      <CheckCircle2 size={10} /> Verified
                    </span>
                  )}
                </div>

                <ul className="mt-2 space-y-1.5 text-[11px] font-medium text-[#6B7A90]">
                  {pack.includes.slice(0, 2).map((item) => {
                    const Icon = getFeatureIcon(item)
                    return (
                      <li key={item} className="flex items-start gap-2">
                        <Icon size={14} className="mt-0.5 text-[#7A93B8]" />
                        <span className="line-clamp-2">{cleanFeatureText(item)}</span>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-4 flex items-center justify-between">
                  <p className="text-lg font-bold text-[#0D5CAB]">
                    {moneyMMK.format(pack.priceMMK)}
                    <span className="text-[10px] font-semibold text-[#0D5CAB]/60"> MMK</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(event) => event.stopPropagation()}
                  className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#0D5CAB] to-[#1A73D9] text-xs font-semibold text-white shadow-[0_10px_20px_rgba(13,92,171,0.28)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98]"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 z-40 bg-slate-900/45"
            />

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[84vh] w-full max-w-[480px] rounded-t-3xl bg-white"
            >
              <div className="max-h-[84vh] overflow-y-auto px-5 pb-28 pt-4">
                <div className="mb-5 flex items-center justify-between">
                  <button type="button" onClick={resetDraftFilters} className="text-sm font-semibold text-[#0D5CAB]">
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFilterOpen(false)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>

                <section>
                  <h2 className="text-base font-semibold text-slate-900">Price Range</h2>
                  <div className="mt-2 rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
                    <p>Min: {formatMMK(draftFilters.priceRange[0])}</p>
                    <p className="mt-1">Max: {formatMMK(draftFilters.priceRange[1])}</p>
                  </div>

                  <div className="mt-3 space-y-4">
                    <div>
                      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">Minimum</p>
                      <input
                        type="range"
                        min={0}
                        max={MMK_MAX}
                        step={PRICE_STEP}
                        value={draftFilters.priceRange[0]}
                        onChange={(event) => updateDraftMinPrice(Number(event.target.value))}
                        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#dbe7f7] accent-[#0D5CAB]"
                      />
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">Maximum</p>
                      <input
                        type="range"
                        min={0}
                        max={MMK_MAX}
                        step={PRICE_STEP}
                        value={draftFilters.priceRange[1]}
                        onChange={(event) => updateDraftMaxPrice(Number(event.target.value))}
                        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#dbe7f7] accent-[#0D5CAB]"
                      />
                    </div>
                  </div>
                </section>

                <section className="mt-6">
                  <h2 className="text-base font-semibold text-slate-900">Categories</h2>
                  <div className="mt-3 grid max-h-56 grid-cols-2 gap-2 overflow-y-auto pr-1">
                    {filterCategories.map((category) => {
                      const selected = draftFilters.categories.includes(category)

                      return (
                        <button
                          type="button"
                          key={category}
                          onClick={() => toggleCategory(category)}
                          className={`rounded-full border px-3 py-2 text-sm font-medium transition ${
                            selected
                              ? 'border-[#0D5CAB] bg-[#0D5CAB] text-white'
                              : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {category}
                        </button>
                      )
                    })}
                  </div>
                </section>
              </div>

              <div className="absolute inset-x-0 bottom-0 border-t border-slate-100 bg-white p-4">
                <button
                  type="button"
                  onClick={applyFilters}
                  className="h-12 w-full rounded-full bg-[#0D5CAB] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(13,92,171,0.35)]"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )

  const vendorsPage = (
    <main className="mx-auto max-w-[480px] pb-24 font-poppins">
      <header className="rounded-b-[32px] bg-white px-4 pb-5 pt-5 shadow-[0_12px_26px_rgba(13,92,171,0.12)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={goBack}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-sm"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Shops</h1>
        </div>

        <div className="mt-4">
          <label className="flex h-12 items-center gap-3 rounded-full bg-[#F5F7FA] px-4 shadow-[0_6px_16px_rgba(15,23,42,0.08)]">
            <Search size={18} className="text-[#0D5CAB]" />
            <input
              value={vendorSearch}
              onChange={(event) => setVendorSearch(event.target.value)}
              placeholder="Search shops..."
              className="w-full bg-transparent text-sm font-normal text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        </div>

        <div ref={vendorTabContainerRef} className="scrollbar-hide mt-4 overflow-x-auto pb-1">
          <div className="inline-flex min-w-max gap-2">
            {vendorTabs.map((tab) => {
              const active = tab === activeCategory

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  ref={(el) => {
                    vendorTabRefs.current[tab] = el
                  }}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-[#E8F1FB] text-[#0D5CAB] shadow-[inset_0_0_0_1px_rgba(13,92,171,0.12)]'
                      : 'text-slate-500 hover:bg-white hover:text-slate-700'
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </div>
        </div>

      </header>

      <section className="px-4 pt-5">
        {filteredVendors.length === 0 ? (
          <article className="rounded-xl bg-white p-5 text-center text-sm text-slate-600 shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
            No shops match this category or search.
          </article>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${vendorSearch}`}
              variants={listVariants}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="space-y-4"
            >
              {filteredVendors.map((vendor) => (
                <motion.article
                  key={vendor.id}
                  variants={itemVariants}
                  className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
                >
                  <img src={vendor.image} alt={vendor.name} className="h-16 w-16 rounded-xl object-cover" loading="lazy" />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-semibold text-slate-900">{vendor.name}</h3>
                    <p className="text-xs text-slate-500">{vendor.category}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F1FB] px-2 py-0.5 text-[11px] font-semibold text-[#0D5CAB]">
                        Verified
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                        <Star size={12} className="fill-[#F4C430] text-[#F4C430]" /> {vendor.rating}/5
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-slate-500">
                      Starting from {moneyMMK.format(vendor.startingPrice)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openVendorDetail(vendor)}
                    className="shrink-0 rounded-full bg-[#0D5CAB] px-4 py-2 text-xs font-medium text-white shadow-[0_8px_18px_rgba(13,92,171,0.25)] transition-colors hover:bg-[#0B4E92]"
                  >
                    View Shop
                  </button>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </section>
    </main>
  )

  const vendorDetailPage = (
    <main className="mx-auto max-w-[480px] pb-44 font-poppins">
      <header className="rounded-b-[32px] bg-white px-4 pb-4 pt-5 shadow-[0_12px_26px_rgba(13,92,171,0.12)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={goBack}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-sm"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Shop Detail</h1>
        </div>
      </header>

      {selectedVendor && (
        <section className="space-y-4 px-4 pt-4">
          <article className="overflow-hidden rounded-3xl border border-[#E8F1FB] bg-white shadow-[0_10px_22px_rgba(13,92,171,0.12)]">
            <div className="relative h-52">
              <img src={selectedVendor.image} alt={selectedVendor.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent" />
            </div>
            <div className="p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-semibold text-slate-900">{selectedVendor.name}</h2>
                <span className="inline-flex items-center rounded-full bg-[#E8F1FB] px-3 py-1 text-xs font-semibold text-[#0D5CAB]">
                  {selectedVendor.category}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-700">{selectedVendor.description}</p>
              <div className="mt-5">
                <p className="text-xs font-medium text-slate-500">Starting from</p>
                <p className="text-xl font-semibold text-[#0D5CAB]">
                  {moneyMMK.format(selectedVendor.startingPrice)} <span className="text-xs font-semibold text-[#0D5CAB]/70">MMK</span>
                </p>
              </div>
            </div>
          </article>

          <div className="rounded-2xl bg-[#F5F7FA] p-3">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Services &amp; Offers</h2>
              <span className="text-xs text-slate-500">Curated essentials.</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {vendorPackages.length === 0 ? (
                <div className="col-span-2 rounded-2xl bg-white p-4 text-center text-sm text-slate-600 shadow-[0_12px_24px_rgba(13,92,171,0.1)]">
                  No curated packages match this shop yet.
                </div>
              ) : (
                vendorPackages.map((pack) => (
                  <article
                    key={pack.id}
                    onClick={() => openPackageDetail(pack)}
                    className="cursor-pointer overflow-hidden rounded-3xl border border-[#E8F1FB] bg-white shadow-[0_16px_32px_rgba(13,92,171,0.12)] transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="relative">
                      <img src={getPackageImage(pack)} alt={pack.title} className="h-32 w-full object-cover" loading="lazy" />
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation()
                          toggleSavedPackage(pack)
                        }}
                        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F1FB]/90 text-[#0D5CAB] shadow-sm"
                        aria-label="Favorite package"
                      >
                        <Heart
                          size={16}
                          className={isPackageSaved(pack.id) ? 'fill-[#0D5CAB]/20 text-[#0D5CAB]' : 'text-[#0D5CAB]'}
                        />
                      </button>
                      {pack.limitedTime && (
                        <span className="absolute left-3 top-3 rounded-full bg-[#FFE8EF] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#B21F44]">
                          Limited
                        </span>
                      )}
                    </div>

                    <div className="p-3">
                      <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900">{pack.title}</h3>
                      <div className="mt-1 flex flex-wrap items-center gap-1 text-[11px] text-[#6B7A90]">
                        <span>{pack.vendorName}</span>
                        {pack.verified && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F1FB] px-2 py-0.5 text-[10px] font-semibold text-[#0D5CAB]">
                            <CheckCircle2 size={10} /> Verified
                          </span>
                        )}
                      </div>

                      <ul className="mt-2 space-y-1.5 text-[11px] font-medium text-[#6B7A90]">
                        {pack.includes.slice(0, 2).map((item) => {
                          const Icon = getFeatureIcon(item)
                          return (
                            <li key={item} className="flex items-start gap-2">
                              <Icon size={14} className="mt-0.5 text-[#7A93B8]" />
                              <span className="line-clamp-2">{cleanFeatureText(item)}</span>
                            </li>
                          )
                        })}
                      </ul>

                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-lg font-bold text-[#0D5CAB]">
                          {moneyMMK.format(pack.priceMMK)}
                          <span className="text-[10px] font-semibold text-[#0D5CAB]/60"> MMK</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(event) => event.stopPropagation()}
                        className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#0D5CAB] to-[#1A73D9] text-xs font-semibold text-white shadow-[0_10px_20px_rgba(13,92,171,0.28)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98]"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  )

  const savedPage = (
    <main className="mx-auto max-w-[480px] pb-24 font-poppins">
      <header className="rounded-b-[32px] bg-white px-4 pb-4 pt-5 shadow-[0_12px_26px_rgba(13,92,171,0.12)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={goBack}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-sm"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Saved</h1>
        </div>
      </header>

      <section className="px-4 pt-6">
        {savedPackages.length === 0 ? (
          <div className="rounded-2xl bg-white p-6 text-center shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
            <div className="mx-auto mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F1FB] text-[#0D5CAB]">
              <Heart size={26} />
            </div>
            <p className="text-sm font-medium text-slate-700">No saved items yet.</p>
            <p className="mt-1 text-xs text-slate-500">Tap the heart on packages to save them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {savedPackages.map((pack) => (
              <article
                key={pack.id}
                onClick={() => openPackageDetail(pack)}
                className="cursor-pointer overflow-hidden rounded-3xl border border-[#E8F1FB] bg-white shadow-[0_16px_32px_rgba(13,92,171,0.12)] transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="relative">
                  <img src={getPackageImage(pack)} alt={pack.title} className="h-28 w-full object-cover" loading="lazy" />
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      toggleSavedPackage(pack)
                    }}
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F1FB]/90 text-[#0D5CAB] shadow-sm"
                    aria-label="Remove from saved"
                  >
                    <Heart size={16} className="fill-[#0D5CAB]/20 text-[#0D5CAB]" />
                  </button>
                </div>

                <div className="p-3">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900">{pack.title}</h3>
                  <p className="mt-1 text-[11px] text-[#6B7A90]">{pack.vendorName}</p>
                  <p className="mt-3 text-base font-bold text-[#0D5CAB]">
                    {moneyMMK.format(pack.priceMMK)}
                    <span className="text-[10px] font-semibold text-[#0D5CAB]/60"> MMK</span>
                  </p>
                  <button
                    type="button"
                    onClick={(event) => event.stopPropagation()}
                    className="mt-3 inline-flex h-8 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#0D5CAB] to-[#1A73D9] text-[11px] font-semibold text-white shadow-[0_10px_20px_rgba(13,92,171,0.28)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98]"
                  >
                    View Detail
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )

  const renderPackageDetailPage = (pack: WeddingPackage) => {
    const category = pack.categories[0] ?? 'Package'
    const isProductCategory = ['Clothing', 'Jewelry'].includes(category)
    const isHoneymoon = category === 'Honeymoon'
    const isServiceDetail = !isProductCategory && !isHoneymoon
    const isClothing = category === 'Clothing'
    const isJewelry = category === 'Jewelry'
    const detailTitle = isServiceDetail ? 'Service Detail' : 'Package Detail'
    const ctaLabel = isHoneymoon ? 'Book Package' : isServiceDetail ? 'Book Now' : 'Add to Cart'

    const heroImages = [getPackageImage(pack), heroSlides[1].image, heroSlides[2].image]

    const serviceIncludes = [
      ...pack.includes,
      'Dedicated coordinator',
      'On-day support',
      'Premium styling guidance',
    ].slice(0, 6)

    const serviceOptions = [
      { label: 'Extra hour (+300k)', key: 'extraHour' },
      { label: 'Premium floral theme (+500k)', key: 'floralTheme' },
      { label: 'VIP seating (+200k)', key: 'vipSeating' },
    ]

    return (
      <main className="mx-auto max-w-[480px] pb-40 font-poppins">
        <header className="sticky top-0 z-40 bg-[#F5F7FA]/80 px-4 pt-3 backdrop-blur-md">
          <div className="flex items-center justify-between rounded-full bg-white/90 px-3 py-2 shadow-[0_10px_24px_rgba(13,92,171,0.12)]">
            <button
              type="button"
              onClick={goBack}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB]"
              aria-label="Back"
            >
              <ArrowLeft size={18} />
            </button>
            <span className="text-sm font-semibold text-slate-700">{detailTitle}</span>
            <button
              type="button"
              onClick={() => toggleSavedPackage(pack)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB]"
              aria-label="Save package"
            >
              <Heart
                size={18}
                className={
                  isPackageSaved(pack.id)
                    ? 'fill-[#0D5CAB]/20 text-[#0D5CAB]'
                    : 'text-[#0D5CAB]'
                }
              />
            </button>
          </div>
        </header>

        <section className="px-4 pt-4">
          <article className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_36px_rgba(13,92,171,0.12)]">
            <div className="relative">
              <img
                src={heroImages[detailSlideIndex % heroImages.length]}
                alt={pack.title}
                className="h-64 w-full object-cover"
                onError={(event) => {
                  event.currentTarget.src = fallbackHeroImage
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-slate-900/10 to-transparent" />
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
                {heroImages.map((_, index) => (
                  <span
                    key={index}
                    className={`h-1.5 w-1.5 rounded-full ${
                      index === detailSlideIndex ? 'w-5 bg-white' : 'bg-white/60'
                    }`}
                  />
                ))}
              </div>
              {pack.verified && (
                <div className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#E8F1FB] px-3 py-1 text-xs font-semibold text-[#0D5CAB]">
                  <CheckCircle2 size={12} /> Verified
                </div>
              )}
              <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#0D5CAB]">
                {category}
              </div>
            </div>
          </article>

          <div className="mt-4 rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.1)]">
            <h1 className="text-2xl font-semibold text-slate-900">{pack.title}</h1>
            <p className="mt-1 text-sm text-[#6B7A90]">{pack.vendorName}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1 text-[#0D5CAB]">
                <Star size={14} className="fill-[#F4C430] text-[#F4C430]" /> 4.9 (120 reviews)
              </span>
              <span className="text-[#6B7A90]">Starting from</span>
              <span className="text-lg font-semibold text-[#0D5CAB]">
                {moneyMMK.format(pack.priceMMK)} <span className="text-xs font-semibold text-[#0D5CAB]/60">MMK</span>
              </span>
            </div>

            {isServiceDetail && (
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#6B7A90]">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={14} className="text-[#0D5CAB]" /> Yangon
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={14} className="text-[#0D5CAB]" /> 8 hours
                </span>
              </div>
            )}
          </div>

          {isServiceDetail && (
            <>
              <div className="mt-4 rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.1)]">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">What’s Included</h2>
                <ul className="mt-3 space-y-2 text-sm text-[#6B7A90]">
                  {serviceIncludes.map((item) => {
                    const Icon = getFeatureIcon(item)
                    return (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8F1FB] text-[#0D5CAB]">
                          <Icon size={14} />
                        </span>
                        <span className="font-medium text-slate-700">{cleanFeatureText(item)}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="mt-4 rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.1)]">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Customization</h2>
                <div className="mt-3 space-y-2">
                  {serviceOptions.map((option) => {
                    const checked = !!selectedServiceOptions[option.key]
                    return (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() =>
                          setSelectedServiceOptions((current) => ({
                            ...current,
                            [option.key]: !current[option.key],
                          }))
                        }
                        className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                          checked
                            ? 'border-[#0D5CAB]/40 bg-[#E8F1FB] text-[#0D5CAB]'
                            : 'border-[#E8F1FB] bg-white text-slate-700'
                        }`}
                      >
                        <span>{option.label}</span>
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${
                            checked ? 'border-[#0D5CAB] bg-[#0D5CAB] text-white' : 'border-[#CBD5E1] bg-white text-transparent'
                          }`}
                        >
                          <Check size={14} />
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </>
          )}

          {!isServiceDetail && (
            <>
              {isClothing && (
                <div className="mt-4 rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.1)]">
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Options</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['S', 'M', 'L', 'Custom'].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold ${
                          selectedSize === size ? 'bg-[#E8F1FB] text-[#0D5CAB]' : 'bg-white text-[#6B7A90]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2">
                    {(['Rent', 'Buy'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedRental(option)}
                        className={`flex-1 rounded-2xl px-4 py-2 text-xs font-semibold ${
                          selectedRental === option ? 'bg-[#E8F1FB] text-[#0D5CAB]' : 'bg-white text-[#6B7A90]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isJewelry && (
                <div className="mt-4 rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.1)]">
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Options</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Gold', 'Diamond', 'Silver'].map((material) => (
                      <button
                        key={material}
                        type="button"
                        onClick={() => setSelectedMaterial(material)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold ${
                          selectedMaterial === material ? 'bg-[#E8F1FB] text-[#0D5CAB]' : 'bg-white text-[#6B7A90]'
                        }`}
                      >
                        {material}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedEngraving((current) => !current)}
                    className={`mt-3 flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium ${
                      selectedEngraving
                        ? 'border-[#0D5CAB]/40 bg-[#E8F1FB] text-[#0D5CAB]'
                        : 'border-[#E8F1FB] bg-white text-slate-700'
                    }`}
                  >
                    Engraving
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${
                        selectedEngraving ? 'border-[#0D5CAB] bg-[#0D5CAB] text-white' : 'border-[#CBD5E1] bg-white text-transparent'
                      }`}
                    >
                      <Check size={14} />
                    </span>
                  </button>
                </div>
              )}

              {isHoneymoon && (
                <div className="mt-4 rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.1)]">
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Package Includes</h2>
                  <ul className="mt-3 space-y-2 text-sm text-[#6B7A90]">
                    {['4-star hotel', 'Airport transfer', 'Daily breakfast', 'Island tour'].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8F1FB] text-[#0D5CAB]">
                          <Check size={14} />
                        </span>
                        <span className="font-medium text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 grid gap-3 text-xs text-[#6B7A90]">
                    <div className="flex justify-between rounded-2xl border border-[#E8F1FB] bg-[#F8FAFF] px-4 py-3">
                      <span>Duration</span>
                      <span className="font-semibold text-slate-900">5D4N</span>
                    </div>
                    <div className="flex justify-between rounded-2xl border border-[#E8F1FB] bg-[#F8FAFF] px-4 py-3">
                      <span>Destination</span>
                      <span className="font-semibold text-slate-900">Bali</span>
                    </div>
                    <div className="flex justify-between rounded-2xl border border-[#E8F1FB] bg-[#F8FAFF] px-4 py-3">
                      <span>Flights</span>
                      <span className="font-semibold text-slate-900">Not Included</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="text-xs font-semibold text-[#6B7A90]">Travel Month</label>
                    <select
                      value={selectedTravelMonth}
                      onChange={(event) => setSelectedTravelMonth(event.target.value)}
                      className="mt-2 w-full rounded-2xl border border-[#E8F1FB] bg-white px-4 py-3 text-sm text-slate-700"
                    >
                      {['November 2026', 'December 2026', 'January 2027'].map((month) => (
                        <option key={month} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </>
          )}

          <div className="mt-4 space-y-3">
            {[
              {
                key: 'about',
                title: 'About Service',
                body: `A tailored experience by ${pack.vendorName}, designed for an elegant celebration with thoughtful details.`,
              },
              { key: 'deliverables', title: 'Deliverables', body: 'Digital gallery, highlight film, styling coordination, and on-day support.' },
              { key: 'timeline', title: 'Timeline', body: 'Planning starts 8–10 weeks prior. Final delivery within 14 days after event.' },
              { key: 'cancellation', title: 'Cancellation', body: 'Flexible rescheduling with 14-day notice. Deposits follow vendor policy.' },
            ].map((section) => (
              <button
                key={section.key}
                type="button"
                onClick={() =>
                  setOpenAccordions((current) => ({
                    ...current,
                    [section.key]: !current[section.key],
                  }))
                }
                className="w-full rounded-2xl bg-white px-4 py-4 text-left shadow-[0_12px_24px_rgba(13,92,171,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">{section.title}</span>
                  <ChevronDown
                    size={16}
                    className={`text-[#7A93B8] transition-transform ${openAccordions[section.key] ? 'rotate-180' : ''}`}
                  />
                </div>
                {openAccordions[section.key] && <p className="mt-2 text-sm text-[#6B7A90]">{section.body}</p>}
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.1)]">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Reviews</h2>
            <div className="mt-3 space-y-3 text-sm text-slate-700">
              {[
                { name: 'Su Su', note: 'Romantic styling and seamless coordination. Everything felt effortless.' },
                { name: 'May & Ko', note: 'Premium service and beautiful delivery. Highly recommended.' },
              ].map((review) => (
                <div key={review.name} className="rounded-2xl border border-[#E8F1FB] bg-[#F8FAFF] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{review.name}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#0D5CAB]">
                      <Star size={12} className="fill-[#F4C430] text-[#F4C430]" /> 5.0
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#6B7A90]">{review.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-white/60 bg-white/90 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-[0_14px_28px_rgba(13,92,171,0.14)]">
            <div>
              <p className="text-xs text-[#6B7A90]">Total price</p>
              <p className="text-lg font-semibold text-[#0D5CAB]">
                {moneyMMK.format(pack.priceMMK)}
                <span className="text-[10px] font-semibold text-[#0D5CAB]/60"> MMK</span>
              </p>
            </div>
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#0D5CAB] to-[#1A73D9] px-6 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(13,92,171,0.28)] transition-transform active:scale-[0.96]"
            >
              {ctaLabel}
            </button>
          </div>
        </div>
      </main>
    )
  }

  const packageDetailPage = selectedPackageDetail ? (
    renderPackageDetailPage(selectedPackageDetail)
  ) : (
    <main className="mx-auto max-w-[480px] pb-24 font-poppins">
      <header className="rounded-b-[32px] bg-white px-4 pb-4 pt-5 shadow-[0_12px_26px_rgba(13,92,171,0.12)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={goBack}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-sm"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Package Detail</h1>
        </div>
      </header>

      <section className="px-4 pt-6">
        <div className="rounded-2xl bg-white p-6 text-center text-sm text-slate-600 shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
          No package selected.
        </div>
      </section>
    </main>
  )

  const selectionPage = (() => {
    const paymentPreviewItem = selectedPackages[0]

    if (paymentStep === 'success') {
      return (
        <main className="mx-auto flex min-h-screen max-w-[480px] flex-col bg-white px-5 pb-7 pt-5">
          <h1 className="text-3xl font-bold text-slate-900">Hotel Yangon</h1>
          <p className="mt-5 text-sm font-semibold text-slate-800">Transaction Details</p>

          <div className="mt-14 text-center">
            <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#0D5CAB] text-white">
              <Check size={38} />
            </div>
            <p className="mt-4 text-base font-medium text-slate-700">Payment Successful</p>
            <p className="mt-1 text-[44px] font-semibold leading-none text-slate-900">
              -{moneyMMKDecimal.format(grandTotal)} <span className="ml-1 text-base font-medium text-slate-500">Ks</span>
            </p>
          </div>

          <div className="mt-12 border-t border-slate-200 pt-6 text-xs">
            {[
              ['Transaction Time', transactionTime],
              ['Transaction No.', transactionNo],
              ['Transaction Type', 'Online Payment'],
              ['Transfer To', '7010092872618 - 91817628 Hotel Yangon'],
              ['Amount', `-${moneyMMKDecimal.format(grandTotal)} Ks`],
              ['Service Fee', '0.00 Ks'],
              ['Total Amount', `-${moneyMMKDecimal.format(grandTotal)} Ks`],
            ].map(([label, value]) => (
              <div key={label} className="mb-2 flex items-center justify-between gap-4 text-slate-500">
                <span>{label}</span>
                <span className="max-w-[57%] text-right font-medium text-slate-800">{value}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={goHomeAfterPayment}
            className="mt-auto inline-flex h-11 w-full items-center justify-center rounded-md bg-[#0D5CAB] text-sm font-semibold text-white"
          >
            Go to Home
          </button>
        </main>
      )
    }

    return (
      <main className="mx-auto max-w-[480px] pb-40">
        <header className="bg-[#0D5CAB] px-4 pb-4 pt-4 text-white shadow-[0_10px_26px_rgba(13,92,171,0.35)]">
          <div className="relative flex items-center justify-center">
            <button
              type="button"
              onClick={goBack}
              className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/20"
              aria-label="Back"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-lg font-semibold">Reservation Review to Pay</h1>
          </div>
        </header>

        <section className="space-y-3 px-4 pt-4">
          {selectedPackages.length === 0 ? (
            <div className="rounded-2xl bg-white px-5 py-10 text-center shadow-sm">
              <div className="mx-auto mb-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#fbe8ee] text-[#D72638]">
                <Heart size={30} className="fill-[#D72638]/20" />
              </div>
              <p className="text-sm font-medium text-slate-700">
                Your dream wedding starts with a selection! Go back to explore packages.
              </p>
            </div>
          ) : (
            <AnimatePresence>
              {selectedPackages.map((item) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -120 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className={`rounded-2xl bg-white p-4 shadow-sm ${item.selected ? 'opacity-100' : 'opacity-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleSelectedPackage(item.id)}
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 transition ${
                        item.selected
                          ? 'border-[#0D5CAB] bg-[#0D5CAB] text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                      aria-label={item.selected ? 'Deselect package' : 'Select package'}
                    >
                      <Check size={16} />
                    </button>

                    <img src={item.image} alt={item.title} className="h-14 w-14 rounded-xl object-cover" />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-slate-900">{item.title}</h3>
                      <p className="truncate text-xs text-slate-600">{item.vendorName}</p>
                      {!item.selected && <p className="mt-0.5 text-xs font-medium text-[#FF0000]">Deselected</p>}
                    </div>

                    <p className="text-sm font-bold text-[#0D5CAB]">{formatMMK(item.priceMMK)}</p>
                  </div>

                  {isRecalculating && (
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                        className="h-full w-1/2 bg-[#0D5CAB]/70"
                      />
                    </div>
                  )}
                </motion.article>
              ))}
            </AnimatePresence>
          )}

          {hasCalculated && selectedPackages.length > 0 && (
            <article className="rounded-3xl bg-white p-4 shadow-sm">
              <h2 className="text-sm font-semibold text-slate-900">Reservation Review</h2>
              <div className="mt-3 space-y-1 text-xs text-slate-500">
                <p className="flex items-center justify-between">
                  <span>Reservation by</span>
                  <span className="font-medium text-slate-900">Ko Maung</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Phone Number</span>
                  <span className="font-medium text-slate-900">09782312316</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Date of Arrival</span>
                  <span className="font-medium text-slate-900">21/07/2023</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Date of Departure</span>
                  <span className="font-medium text-slate-900">23/07/2023</span>
                </p>
              </div>
              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="flex items-center justify-between text-sm font-semibold text-slate-900">
                  <span>Total</span>
                  <span>{moneyMMK.format(grandTotal)} MMK</span>
                </p>
              </div>
            </article>
          )}
        </section>

        <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-slate-100 bg-white/95 p-4 backdrop-blur-sm">
          {hasCalculated && selectedPackages.length > 0 && (
            <div className="mb-3 flex items-center justify-between rounded-2xl bg-[#E8F1FB] px-4 py-3">
              <p className="text-sm font-medium text-slate-700">Grand Total</p>
              <p className="text-lg font-bold text-[#0D5CAB]">{formatMMK(grandTotal)}</p>
            </div>
          )}

          {hasCalculated && selectedPackages.length > 0 ? (
            <button
              type="button"
              onClick={openTermsPrompt}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#0D5CAB] text-sm font-semibold text-white"
            >
              Proceed Payment
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCalculate}
              disabled={isRecalculating}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#0D5CAB] text-sm font-semibold text-white disabled:opacity-80"
            >
              {isRecalculating ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" /> Recalculating...
                </>
              ) : (
                'Calculate'
              )}
            </button>
          )}
        </div>

        <AnimatePresence>
          {isTermsPromptOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[65] flex items-end bg-slate-900/45 p-4"
              onClick={() => setIsTermsPromptOpen(false)}
            >
              <motion.div
                initial={{ y: 32, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 24, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="w-full rounded-3xl bg-white p-5"
                onClick={(event) => event.stopPropagation()}
              >
                <h3 className="text-base font-semibold text-slate-900">Terms and Conditions</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Please review and confirm that you understand the booking and payment terms before paying.
                </p>
                <ul className="mt-3 space-y-2 text-xs text-slate-500">
                  <li>Booking is only confirmed after successful payment.</li>
                  <li>Cancellation and refund are subject to vendor policy.</li>
                  <li>Your payment account will be debited immediately.</li>
                </ul>
                <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(event) => setAcceptedTerms(event.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0D5CAB] focus:ring-[#0D5CAB]"
                  />
                  <span>I understand and agree to the Terms and Conditions.</span>
                </label>
                <button
                  type="button"
                  onClick={agreeTermsAndContinue}
                  disabled={!acceptedTerms}
                  className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#0D5CAB] text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  I Agree
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {paymentStep === 'method' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[66] flex items-center justify-center bg-slate-900/40 p-4"
              onClick={closePaymentFlow}
            >
              <motion.div
                initial={{ y: 22, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 22, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="w-full max-w-[420px] rounded-2xl bg-[#F4F4F7] p-4"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="mb-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={closePaymentFlow}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500"
                    aria-label="Close payment"
                  >
                    <X size={18} />
                  </button>
                  <button type="button" className="text-sm font-semibold text-[#0D5CAB]">
                    Use Face ID
                  </button>
                </div>

                <p className="text-center text-[15px] text-slate-700">Pay for Hotel Yangon</p>
                <p className="mt-1 text-center text-[42px] font-semibold leading-none text-slate-900">
                  {moneyMMKDecimal.format(grandTotal)} <span className="ml-1 text-base font-medium text-slate-500">Ks</span>
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between rounded-lg bg-white px-3 py-3 text-sm text-slate-600">
                    <span className="text-slate-500">Discount Type</span>
                    <span className="flex items-center gap-1 font-medium text-amber-600">
                      200 Ks Gift Card... <ChevronRight size={14} />
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white px-3 py-3 text-sm text-slate-600">
                    <span className="text-slate-500">Payment Method</span>
                    <span className="flex items-center gap-1 font-medium text-slate-900">
                      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#0D5CAB]" />
                      Balance <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={proceedToPin}
                  className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-md bg-[#0D5CAB] text-sm font-semibold text-white"
                >
                  Pay Now
                </button>
                {paymentPreviewItem && (
                  <p className="mt-3 text-center text-xs text-slate-500">
                    {paymentPreviewItem.title} by {paymentPreviewItem.vendorName}
                  </p>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {paymentStep === 'pin' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[67] bg-slate-900/45"
            >
              <motion.div
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 16, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="mx-auto mt-[18vh] w-[92%] max-w-[440px] rounded-2xl bg-white p-4"
              >
                <div className="mb-1 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={closePaymentFlow}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500"
                    aria-label="Close PIN modal"
                  >
                    <X size={18} />
                  </button>
                  <p className="pr-2 text-sm text-slate-700">Enter PIN</p>
                  <span className="h-8 w-8" />
                </div>
                <p className="mt-3 text-center text-sm text-slate-700">Pay for Hotel Yangon</p>
                <p className="mt-1 text-center text-[42px] font-semibold leading-none text-slate-900">
                  {moneyMMKDecimal.format(grandTotal)} <span className="ml-1 text-base font-medium text-slate-500">Ks</span>
                </p>
                <div className="mt-6 flex items-center justify-center gap-2">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <span
                      key={index}
                      className={`h-6 w-7 rounded-sm ${index < pinCode.length ? 'bg-[#0D5CAB]' : 'bg-slate-200'}`}
                    />
                  ))}
                </div>
              </motion.div>

              <div className="fixed bottom-0 left-1/2 grid w-full max-w-[480px] -translate-x-1/2 grid-cols-3 bg-white text-4xl font-normal text-slate-800">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => onPinKeyPress(String(digit))}
                    className="h-[54px] border border-slate-100"
                  >
                    {digit}
                  </button>
                ))}
                <div className="h-[54px] border border-slate-100 bg-slate-50" />
                <button type="button" onClick={() => onPinKeyPress('0')} className="h-[54px] border border-slate-100">
                  0
                </button>
                <button
                  type="button"
                  onClick={() => onPinKeyPress('backspace')}
                  className="h-[54px] border border-slate-100 text-sm font-medium text-slate-500"
                >
                  Del
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    )
  })()

  const aiChatPage = (() => {
    const aiSuggestions = weddingPackages.slice(0, 4)
    const budgetPresets = [
      { label: 'Under 5,000,000 MMK', min: 0, max: 5_000_000 },
      { label: '5–10 Million MMK', min: 5_000_000, max: 10_000_000 },
      { label: '10 Million+ MMK', min: 10_000_000, max: MMK_MAX },
    ]

    return (
      <main className="mx-auto max-w-[480px] pb-24 font-poppins">
        <header className="rounded-b-[32px] bg-white px-4 pb-4 pt-5 shadow-[0_12px_26px_rgba(13,92,171,0.12)]">
          <div className="relative flex items-center justify-center">
            <button
              type="button"
              onClick={goBack}
              className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0D5CAB] shadow-sm"
              aria-label="Back"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-semibold text-slate-900">AI Planner</h1>
          </div>
        </header>

        <section className="space-y-6 px-4 pt-6">
          <div className="rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.12)]">
            <div className="flex items-start gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F1FB] text-[#0D5CAB]">
                <Bot size={22} />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900">Your wedding assistant</h2>
                <p className="mt-1 text-sm text-[#6B7A90]">
                  I can suggest curated packages, help balance your budget, and take you straight to booking details.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Plan a 10M wedding', 'Show romantic photo packages', 'Find premium venues'].map((prompt) => (
                <span
                  key={prompt}
                  className="rounded-full bg-[#F5F7FA] px-3 py-1 text-xs font-medium text-[#6B7A90]"
                >
                  {prompt}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Suggested Packages</h2>
              <button type="button" onClick={openPackages} className="text-xs font-semibold text-[#0D5CAB]">
                View all
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {aiSuggestions.map((pack) => (
                <article
                  key={pack.id}
                  onClick={() => openPackageDetail(pack)}
                  className="cursor-pointer overflow-hidden rounded-3xl border border-[#E8F1FB] bg-white shadow-[0_16px_32px_rgba(13,92,171,0.12)] transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <img src={getPackageImage(pack)} alt={pack.title} className="h-24 w-full object-cover" />
                  <div className="p-3">
                    <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">{pack.title}</h3>
                    <p className="mt-1 text-[11px] text-[#6B7A90]">{pack.vendorName}</p>
                    <p className="mt-3 text-base font-bold text-[#0D5CAB]">
                      {moneyMMK.format(pack.priceMMK)}
                      <span className="text-[10px] font-semibold text-[#0D5CAB]/60"> MMK</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.12)]">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Budget Helper</h2>
            <p className="mt-2 text-sm text-[#6B7A90]">
              Pick a range and I will filter packages that fit your budget.
            </p>
            <div className="mt-4 grid gap-3">
              {budgetPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyBudgetPreset(preset.min, preset.max)}
                  className="flex items-center justify-between rounded-2xl border border-[#E8F1FB] bg-[#F8FAFF] px-4 py-3 text-left text-sm font-medium text-slate-700 shadow-[0_8px_18px_rgba(13,92,171,0.1)] transition hover:-translate-y-0.5"
                >
                  {preset.label}
                  <ArrowRight size={16} className="text-[#0D5CAB]" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow-[0_14px_30px_rgba(13,92,171,0.12)]">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#0D5CAB]">Quick Actions</h2>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={openSelectionPage}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-[#0D5CAB] to-[#1A73D9] py-3 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(13,92,171,0.28)]"
              >
                Open Budget Builder
              </button>
              <button
                type="button"
                onClick={openPackages}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-[#E8F1FB] bg-white py-3 text-sm font-semibold text-[#0D5CAB]"
              >
                Browse Packages
              </button>
            </div>
          </div>
        </section>
      </main>
    )
  })()

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {view === 'home' && homePage}
      {view === 'packages' && packagePage}
      {view === 'vendors' && vendorsPage}
      {view === 'vendorDetail' && vendorDetailPage}
      {view === 'selection' && selectionPage}
      {view === 'profile' && profilePage}
      {view === 'orderHistory' && orderHistoryPage}
      {view === 'orderDetail' && orderDetailPage}
      {view === 'saved' && savedPage}
      {view === 'ai' && aiChatPage}
      {view === 'packageDetail' && packageDetailPage}

      <AnimatePresence>
        {activeProfileModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 p-4"
            onClick={() => setActiveProfileModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="w-full max-w-[448px] rounded-2xl bg-white p-4 shadow-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">{profileModalContent[activeProfileModal].title}</h2>
                <button
                  type="button"
                  onClick={() => setActiveProfileModal(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600"
                  aria-label="Close popup"
                >
                  <X size={16} />
                </button>
              </div>
              {profileModalContent[activeProfileModal].content}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {(view === 'vendorDetail' || view === 'packages') && (
        <>
          <nav className="fixed bottom-4 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 px-4 font-poppins">
            <div className="rounded-3xl border border-white/70 bg-white/85 px-5 pb-4 pt-7 shadow-[0_18px_40px_rgba(13,92,171,0.12)] backdrop-blur-lg">
              <div className="grid grid-cols-5 items-end gap-2">
                {bottomNavItems.slice(0, 2).map((item) => {
                  const Icon = item.icon
                  const isActive = activeNav === item.key

                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={item.onClick}
                      className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-3 py-2.5 text-[11px] font-medium leading-tight transition-all duration-150 active:scale-[0.96] ${
                        isActive
                          ? 'bg-[#E8F1FB] text-[#0D5CAB] font-semibold shadow-[inset_0_0_0_1px_rgba(13,92,171,0.08)]'
                          : 'text-[#7A93B8]'
                      }`}
                    >
                      <Icon size={18} className={isActive ? 'text-[#0D5CAB]' : 'text-[#7A93B8]'} />
                      {item.label}
                    </button>
                  )
                })}

              <div className="flex justify-center">
                <motion.button
                  type="button"
                  onClick={openSelectionPage}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex h-16 w-16 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#0D5CAB] to-[#1A73D9] text-white shadow-[0_18px_36px_rgba(13,92,171,0.4)] ring-4 ring-white/80 transition-transform active:scale-[0.96]"
                  aria-label="Open budget calculator"
                >
                  <Calculator size={26} />
                  <AnimatePresence>
                    {ripples.map((rippleId) => (
                      <motion.span
                        key={rippleId}
                        initial={{ scale: 0.2, opacity: 0.45 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="pointer-events-none absolute inset-0 rounded-full border border-white/70"
                      />
                    ))}
                  </AnimatePresence>
                </motion.button>
              </div>

                {bottomNavItems.slice(2).map((item) => {
                  const Icon = item.icon
                  const isActive = activeNav === item.key

                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={item.onClick}
                      className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-3 py-2.5 text-[11px] font-medium leading-tight transition-all duration-150 active:scale-[0.96] ${
                        isActive
                          ? 'bg-[#E8F1FB] text-[#0D5CAB] font-semibold shadow-[inset_0_0_0_1px_rgba(13,92,171,0.08)]'
                          : 'text-[#7A93B8]'
                      }`}
                    >
                      <Icon size={18} className={isActive ? 'text-[#0D5CAB]' : 'text-[#7A93B8]'} />
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </nav>
        </>
      )}

      {(view === 'home' || view === 'vendors') && (
        <motion.button
          type="button"
          onClick={openSelectionPage}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="fixed bottom-5 left-4 z-50 inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#0D5CAB] text-white shadow-[0_12px_28px_rgba(13,92,171,0.45)]"
          aria-label="Open budget calculator"
        >
          <Calculator size={24} />
          <AnimatePresence>
            {ripples.map((rippleId) => (
              <motion.span
                key={rippleId}
                initial={{ scale: 0.2, opacity: 0.45 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 rounded-full border border-white/70"
              />
            ))}
          </AnimatePresence>
        </motion.button>
      )}
    </div>
  )
}

export default App
