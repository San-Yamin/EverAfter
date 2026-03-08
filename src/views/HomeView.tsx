import { AnimatePresence, motion } from 'framer-motion'
import { Archive, BookOpen, ChevronLeft, ChevronRight, HeartHandshake, Leaf, Plane, Search, Sparkles, type LucideIcon } from 'lucide-react'

type HeroSlide = {
  title: string
  image: string
}

type HomeActionItem = {
  name: string
  icon: LucideIcon
  onClick: () => void
}

type HomeCategoryItem = {
  name: string
  icon: LucideIcon
}

type HomeViewProps = {
  heroSlides: HeroSlide[]
  activeSlide: number
  fallbackHeroImage: string
  goPrevSlide: () => void
  goNextSlide: () => void
  handleHomeSearchSubmit: (event: React.FormEvent) => void
  homeSearch: string
  onHomeSearchChange: (value: string) => void
  shopNameHints: string[]
  searchHintIndex: number
  homeSearchError: string
  homeActions: HomeActionItem[]
  homeCategories: HomeCategoryItem[]
  openVendors: (category?: string) => void
  openWeddingCompatibilityAI: () => void
  openLoveStoryGenerator: () => void
  openHoneymoonMatcher: () => void
  openWeddingBlog: () => void
}

export function HomeView({
  heroSlides,
  activeSlide,
  fallbackHeroImage,
  goPrevSlide,
  goNextSlide,
  handleHomeSearchSubmit,
  homeSearch,
  onHomeSearchChange,
  shopNameHints,
  searchHintIndex,
  homeSearchError,
  homeActions,
  homeCategories: _homeCategories,
  openVendors,
  openWeddingCompatibilityAI,
  openLoveStoryGenerator,
  openHoneymoonMatcher,
  openWeddingBlog,
}: HomeViewProps) {
  const addOnMiniProjects = [
    {
      icon: Sparkles,
      title: 'Couple Compatibility',
      description: 'Check how well you match.',
      cta: 'Start',
      iconBg: 'bg-[#DDEEFF]',
      iconColor: 'text-[#0D5CAB]',
      onClick: openWeddingCompatibilityAI,
    },
    {
      icon: HeartHandshake,
      title: 'Love Story Generator',
      description: 'Turn your journey into a story.',
      cta: 'Create',
      iconBg: 'bg-[#FFE5F2]',
      iconColor: 'text-[#D9468B]',
      onClick: openLoveStoryGenerator,
    },
    {
      icon: Archive,
      title: 'Wedding Memories',
      description: 'Save your special moments.',
      cta: 'Open',
      iconBg: 'bg-[#EEE5FF]',
      iconColor: 'text-[#7C3AED]',
      onClick: () => openVendors(),
    },
    {
      icon: Leaf,
      title: 'Eco Wedding Score',
      description: 'See your eco-friendly score.',
      cta: 'Check',
      iconBg: 'bg-[#E4F7EB]',
      iconColor: 'text-[#15803D]',
      onClick: () => openVendors(),
    },
    {
      icon: Plane,
      title: 'Honeymoon Finder',
      description: 'Find your perfect destination.',
      cta: 'Find',
      iconBg: 'bg-[#FFEAD5]',
      iconColor: 'text-[#EA580C]',
      onClick: openHoneymoonMatcher,
    },
    {
      icon: BookOpen,
      title: 'Wedding Blog',
      description: 'Read trends, tips, and ideas.',
      cta: 'Explore',
      iconBg: 'bg-[#FFF8CC]',
      iconColor: 'text-[#CA8A04]',
      onClick: openWeddingBlog,
    },
  ]

  return (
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
            onChange={(event) => onHomeSearchChange(event.target.value)}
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
        {homeSearchError && <p className="mt-2 text-xs font-medium text-[#B91C1C]">{homeSearchError}</p>}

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

      <section className="mt-6 rounded-[24px] border border-[#E3EDF8] bg-[#F8FBFF] p-4">
        <h2 className="text-[1.35rem] font-semibold tracking-[-0.01em] text-[#0D5CAB]">Smart Wedding Tools</h2>
        <p className="mt-1 text-xs text-[#5B6B81]">Helpful tools for your wedding journey.</p>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          {addOnMiniProjects.map((project) => (
            <motion.button
              key={project.title}
              type="button"
              onClick={project.onClick}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98, y: -2 }}
              className="flex min-h-[118px] flex-col rounded-[18px] bg-white p-3 text-left shadow-[0_4px_12px_rgba(13,92,171,0.08)] transition duration-200 hover:-translate-y-1 hover:bg-[#FCFEFF] hover:shadow-[0_14px_26px_rgba(13,92,171,0.16)] active:-translate-y-0.5"
            >
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${project.iconBg}`}>
                <project.icon className={`h-[18px] w-[18px] stroke-[2.2] ${project.iconColor}`} />
              </span>
              <h3 className="mt-2 text-[13.5px] font-semibold leading-snug text-[#0D5CAB]">{project.title}</h3>
              <p className="mt-0.5 text-[11px] leading-4 text-[#5B6B81]">{project.description}</p>
              <span className="mt-auto pt-1.5 text-[11px] font-semibold text-[#0D5CAB]">{project.cta} →</span>
            </motion.button>
          ))}
        </div>
      </section>
    </main>
  )
}
