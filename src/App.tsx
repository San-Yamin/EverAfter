import { useMemo, useState, type ComponentType, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  Calculator,
  Camera,
  Car,
  Check,
  CheckCircle2,
  FileText,
  Gift,
  Heart,
  HelpCircle,
  History,
  Hotel,
  Info,
  Laugh,
  LoaderCircle,
  Paintbrush,
  PartyPopper,
  Search,
  Settings2,
  Shirt,
  Sparkles,
  Star,
  Store,
  Utensils,
  User,
  WandSparkles,
  X,
} from 'lucide-react'
import HomeHeader from './components/HomeHeader'
import DynamicSearch from './components/DynamicSearch'
import { vendors, weddingPackages, type Vendor } from './data/mock'

type View = 'home' | 'packages' | 'vendors' | 'vendorDetail' | 'selection' | 'profile'

type CategoryItem = {
  name: string
  icon: ComponentType<{ size?: number; className?: string }>
}

type FilterState = {
  priceRange: [number, number]
  categories: string[]
}

type SelectedPackage = (typeof weddingPackages)[number] & { selected: boolean }
type ProfileModalKey = 'account' | 'orders' | 'about' | 'partner' | 'terms' | 'faq'

const MMK_MAX = 50_000_000
const PRICE_STEP = 500_000

const moneyMMK = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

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
  'Transport',
  'Invitations',
  'Bridal Beauty',
]

const vendorTabs = ['All', 'Bridal Beauty', 'Clothing', 'Photography', 'Venues', 'Catering', 'Decor']
const profileMenuItems = [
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

const categories: CategoryItem[] = [
  { name: 'Bridal Beauty', icon: Sparkles },
  { name: 'Clothing', icon: Shirt },
  { name: 'Photography', icon: Camera },
  { name: 'Decoration', icon: Paintbrush },
  { name: 'Venue', icon: Hotel },
  { name: 'Catering', icon: Utensils },
  { name: 'Entertainment', icon: Laugh },
  { name: 'Invitations', icon: Gift },
  { name: 'Transport', icon: Car },
  { name: 'Honeymoon', icon: PartyPopper },
]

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

const matchesVendorCategory = (vendor: Vendor, activeCategory: string) => {
  if (activeCategory === 'All') return true

  if (activeCategory === 'Bridal Beauty') {
    return ['Makeup', 'Groom Styling'].includes(vendor.category)
  }

  if (activeCategory === 'Clothing') {
    return ['Bridal Wear', 'Groom Styling'].includes(vendor.category)
  }

  if (activeCategory === 'Photography') {
    return ['Photography', 'Videography'].includes(vendor.category)
  }

  if (activeCategory === 'Venues') {
    return vendor.category === 'Venue'
  }

  if (activeCategory === 'Catering') {
    return vendor.category === 'Catering'
  }

  if (activeCategory === 'Decor') {
    return ['Decor', 'Florist'].includes(vendor.category)
  }

  return false
}

function App() {
  const [view, setView] = useState<View>('home')
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [ripples, setRipples] = useState<number[]>([])

  const [packageSearch, setPackageSearch] = useState('')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(initialFilters)
  const [draftFilters, setDraftFilters] = useState<FilterState>(initialFilters)

  const [vendorSearch, setVendorSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeProfileModal, setActiveProfileModal] = useState<ProfileModalKey | null>(null)

  const [selectedPackages, setSelectedPackages] = useState<SelectedPackage[]>(
    weddingPackages.slice(0, 5).map((item) => ({ ...item, selected: true })),
  )
  const [isRecalculating, setIsRecalculating] = useState(false)
  const [hasCalculated, setHasCalculated] = useState(false)

  const triggerCalculatorRipple = () => {
    const id = Date.now()
    setRipples((current) => [...current, id])

    window.setTimeout(() => {
      setRipples((current) => current.filter((item) => item !== id))
    }, 520)
  }

  const openSelectionPage = () => {
    triggerCalculatorRipple()
    setView('selection')
  }

  const openFilterDrawer = () => {
    setDraftFilters(appliedFilters)
    setIsFilterOpen(true)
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
    }, 700)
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
    setView('vendorDetail')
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
    orders: {
      title: 'Order History',
      content: (
        <div className="rounded-xl border border-[#CFE3FA] bg-[#F8FBFF] p-3 text-sm text-slate-700">
          <p className="text-xs uppercase tracking-wide text-[#0D5CAB]">Completed Receipt</p>
          <p className="mt-2 font-semibold text-slate-900">Royal Gold Combo Package</p>
          <p>Vendor: EverAfter Premium Studio</p>
          <p>Receipt ID: EVR-2026-00091</p>
          <p>Status: Paid</p>
          <p className="mt-2 font-semibold text-[#0D5CAB]">Total: 12,800,000 MMK</p>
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

  const homePage = (
    <main className="mx-auto max-w-[480px] pb-24">
      <HomeHeader onProfileClick={() => setView('profile')} />
      <DynamicSearch />

      <section className="mt-7 grid grid-cols-2 gap-6 px-7">
        <button type="button" onClick={() => setView('packages')} className="group relative flex flex-col items-center text-center">
          <motion.span
            animate={{ scale: [1, 1.12, 1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0D5CAB] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white"
          >
            Hot Offer
          </motion.span>
          <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_rgba(2,32,71,0.1)] transition group-hover:shadow-[0_14px_30px_rgba(2,32,71,0.13)]">
            <WandSparkles size={28} className="text-[#0D5CAB]" />
          </span>
          <span className="mt-3 text-base font-semibold text-slate-800">Packages</span>
        </button>

        <button type="button" onClick={() => setView('vendors')} className="group flex flex-col items-center text-center">
          <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_rgba(2,32,71,0.1)] transition group-hover:shadow-[0_14px_30px_rgba(2,32,71,0.13)]">
            <Store size={28} className="text-[#0D5CAB]" />
          </span>
          <span className="mt-3 text-base font-semibold text-slate-800">Shops / Vendors</span>
        </button>
      </section>

      <section className="mt-6 rounded-2xl bg-[#E8F1FB] px-5 py-4">
        <h2 className="mb-3 text-base font-semibold text-slate-800">Category Explorer</h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <div key={category.name} className="rounded-2xl bg-[#CFE3FA] p-[0.5px]">
                <button
                  type="button"
                  className="group flex min-h-[96px] w-full flex-col items-center justify-center rounded-2xl bg-white px-3 py-4 text-center shadow-sm transition hover:shadow-md"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F7FA]">
                    <Icon size={19} className="text-[#0D5CAB]" />
                  </span>
                  <span className="mt-2 text-sm font-medium leading-tight text-slate-700">{category.name}</span>
                </button>
              </div>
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
          onClick={() => setView('home')}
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
                onClick={() => setActiveProfileModal(item.key)}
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

  const packagePage = (
    <>
      <main className="mx-auto max-w-[480px] pb-24">
        <header className="rounded-b-[28px] bg-gradient-to-b from-[#D72638] via-[#B21F44] to-[#0D5CAB] px-5 pb-5 pt-4 text-white shadow-[0_14px_34px_rgba(42,30,66,0.35)]">
          <div className="relative flex items-center justify-center">
            <button
              type="button"
              onClick={() => setView('home')}
              className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15"
              aria-label="Back"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-lg font-semibold">Full Packages</h1>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <label className="flex h-12 flex-1 items-center gap-3 rounded-full bg-white px-4 text-slate-600 shadow-sm">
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
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0D5CAB] shadow-sm"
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

        <section className="space-y-4 px-5 pt-4">
          {filteredPackages.length === 0 && (
            <article className="rounded-2xl bg-white p-5 text-center text-sm text-slate-600 shadow-sm">
              No packages found for your current search and filters.
            </article>
          )}

          {filteredPackages.map((pack) => (
            <article key={pack.id} className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_24px_rgba(2,32,71,0.08)]">
              <img src={pack.image} alt={pack.title} className="h-52 w-full object-cover" loading="lazy" />

              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-slate-900">{pack.title}</h3>
                  {pack.limitedTime && (
                    <span className="rounded-full bg-[#FF0000] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                      Limited Time
                    </span>
                  )}
                </div>

                <div className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                  <span>{pack.vendorName}</span>
                  {pack.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F1FB] px-2 py-0.5 text-xs font-semibold text-[#0D5CAB]">
                      <CheckCircle2 size={12} /> Verified
                    </span>
                  )}
                </div>

                <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                  {pack.includes.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>

                <div className="mt-4 flex justify-end">
                  <p className="text-xl font-bold text-[#0D5CAB]">{formatMMK(pack.priceMMK)}</p>
                </div>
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
    <main className="mx-auto max-w-[480px] pb-24">
      <header className="rounded-b-[28px] bg-gradient-to-b from-[#D72638] via-[#B21F44] to-[#0D5CAB] px-4 pb-4 pt-4 text-white shadow-[0_14px_34px_rgba(42,30,66,0.35)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={() => setView('home')}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0D5CAB]"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-semibold">Shops & Vendors</h1>
        </div>

        <div className="mt-4">
          <label className="flex h-12 items-center gap-3 rounded-full bg-white px-4 shadow-sm">
            <Search size={18} className="text-[#0D5CAB]" />
            <input
              value={vendorSearch}
              onChange={(event) => setVendorSearch(event.target.value)}
              placeholder="Search by vendor name..."
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        </div>

        <div className="scrollbar-hide mt-4 overflow-x-auto">
          <div className="inline-flex min-w-max rounded-full bg-[#0a3c72] p-1.5">
            {vendorTabs.map((tab) => {
              const active = tab === activeCategory

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`relative whitespace-nowrap px-3 py-2 text-sm font-medium transition ${
                    active ? 'text-white' : 'text-white/60'
                  }`}
                >
                  {tab}
                  {active && <span className="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-white" />}
                </button>
              )}
            )}
          </div>
        </div>
      </header>

      <section className="px-4 pt-4">
        {filteredVendors.length === 0 ? (
          <article className="rounded-2xl bg-white p-5 text-center text-sm text-slate-600 shadow-sm">
            No vendors match this category or search.
          </article>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${vendorSearch}`}
              variants={listVariants}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="space-y-3"
            >
              {filteredVendors.map((vendor) => (
                <motion.article
                  key={vendor.id}
                  variants={itemVariants}
                  className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_10px_20px_rgba(2,32,71,0.08)]"
                >
                  <img src={vendor.image} alt={vendor.name} className="h-16 w-16 rounded-2xl object-cover" loading="lazy" />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-semibold text-slate-900">{vendor.name}</h3>
                    <p className="text-sm text-slate-600">{vendor.category}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F1FB] px-2 py-0.5 text-[11px] font-semibold text-[#0D5CAB]">
                        KBZPay Verified
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                        <Star size={12} className="fill-[#F4C430] text-[#F4C430]" /> {vendor.rating}/5
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-600">Starting From {moneyMMK.format(vendor.startingPrice)}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openVendorDetail(vendor)}
                    className="shrink-0 rounded-full bg-[#0D5CAB] px-3 py-2 text-xs font-semibold text-white"
                  >
                    Visit Shop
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
    <main className="mx-auto max-w-[480px] pb-24">
      <header className="rounded-b-[28px] bg-gradient-to-b from-[#D72638] via-[#B21F44] to-[#0D5CAB] px-4 pb-4 pt-4 text-white shadow-[0_14px_34px_rgba(42,30,66,0.35)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={() => setView('vendors')}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0D5CAB]"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-semibold">Vendor Detail</h1>
        </div>
      </header>

      {selectedVendor && (
        <section className="space-y-4 px-4 pt-4">
          <article className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_24px_rgba(2,32,71,0.08)]">
            <img src={selectedVendor.image} alt={selectedVendor.name} className="h-60 w-full object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-slate-900">{selectedVendor.name}</h2>
              <p className="text-sm text-slate-600">{selectedVendor.category}</p>
              <p className="mt-3 text-sm text-slate-700">{selectedVendor.description}</p>
              <p className="mt-4 text-sm font-medium text-slate-700">
                Starting From <span className="font-semibold text-[#0D5CAB]">{moneyMMK.format(selectedVendor.startingPrice)}</span>
              </p>
            </div>
          </article>
        </section>
      )}
    </main>
  )

  const selectionPage = (
    <main className="mx-auto max-w-[480px] pb-40">
      <header className="bg-[#0D5CAB] px-4 pb-4 pt-4 text-white shadow-[0_10px_26px_rgba(13,92,171,0.35)]">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={() => setView('home')}
            className="absolute left-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/20"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-semibold">My Selection</h1>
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
      </section>

      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-slate-100 bg-white/95 p-4 backdrop-blur-sm">
        {hasCalculated && selectedPackages.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-2xl bg-[#E8F1FB] px-4 py-3">
            <p className="text-sm font-medium text-slate-700">Grand Total</p>
            <p className="text-lg font-bold text-[#0D5CAB]">{formatMMK(grandTotal)}</p>
          </div>
        )}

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
      </div>
    </main>
  )

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {view === 'home' && homePage}
      {view === 'packages' && packagePage}
      {view === 'vendors' && vendorsPage}
      {view === 'vendorDetail' && vendorDetailPage}
      {view === 'selection' && selectionPage}
      {view === 'profile' && profilePage}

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

      {view !== 'selection' && (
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
