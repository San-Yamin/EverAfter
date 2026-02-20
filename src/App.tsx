import { useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Calculator,
  Camera,
  Car,
  Gift,
  Hotel,
  Laugh,
  Paintbrush,
  PartyPopper,
  Shirt,
  Sparkles,
  Store,
  Utensils,
  WandSparkles,
} from 'lucide-react'
import HomeHeader from './components/HomeHeader'
import DynamicSearch from './components/DynamicSearch'

type CategoryItem = {
  name: string
  icon: ComponentType<{ size?: number; className?: string }>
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

function App() {
  const [ripples, setRipples] = useState<number[]>([])

  const triggerCalculatorRipple = () => {
    const id = Date.now()
    setRipples((current) => [...current, id])

    window.setTimeout(() => {
      setRipples((current) => current.filter((item) => item !== id))
    }, 520)
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <main className="mx-auto max-w-[480px]">
        <HomeHeader />
        <DynamicSearch />

        <section className="mt-7 grid grid-cols-2 gap-6 px-7">
          <button type="button" className="group relative flex flex-col items-center text-center">
            <motion.span
              animate={{ scale: [1, 1.12, 1, 1.08, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF0000] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white"
            >
              Hot Offer
            </motion.span>
            <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_rgba(2,32,71,0.1)] transition group-hover:shadow-[0_14px_30px_rgba(2,32,71,0.13)]">
              <WandSparkles size={28} className="text-[#0D5CAB]" />
            </span>
            <span className="mt-3 text-base font-semibold text-slate-800">Packages</span>
          </button>

          <button type="button" className="group flex flex-col items-center text-center">
            <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_rgba(2,32,71,0.1)] transition group-hover:shadow-[0_14px_30px_rgba(2,32,71,0.13)]">
              <Store size={28} className="text-[#0D5CAB]" />
            </span>
            <span className="mt-3 text-base font-semibold text-slate-800">Shops / Vendors</span>
          </button>
        </section>

        <section className="mt-6 px-5">
          <h2 className="mb-3 text-base font-semibold text-slate-800">Category Explorer</h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <div
                  key={category.name}
                  className="rounded-2xl bg-gradient-to-br from-[#D72638]/55 to-[#0D5CAB]/55 p-[0.5px]"
                >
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

      <motion.button
        type="button"
        onClick={triggerCalculatorRipple}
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
    </div>
  )
}

export default App
