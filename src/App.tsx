import type { ComponentType } from 'react'
import { motion } from 'framer-motion'
import {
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
  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <main className="mx-auto max-w-[480px]">
        <HomeHeader />
        <DynamicSearch />

        <section className="mt-7 grid grid-cols-2 gap-6 px-7">
          <button
            type="button"
            className="group relative flex flex-col items-center text-center"
          >
            <motion.span
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E53935] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white"
            >
              Hot Offer
            </motion.span>
            <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_rgba(2,32,71,0.1)] transition group-hover:shadow-[0_14px_30px_rgba(2,32,71,0.13)]">
              <WandSparkles size={28} className="text-[#0D5CAB]" />
            </span>
            <span className="mt-3 text-base font-semibold text-slate-800">Packages</span>
          </button>

          <button
            type="button"
            className="group flex flex-col items-center text-center"
          >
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
                <button
                  type="button"
                  key={category.name}
                  className="group flex min-h-[96px] flex-col items-center justify-center rounded-2xl bg-white px-3 py-4 text-center shadow-sm transition hover:shadow-md"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F7FA]">
                    <Icon size={19} className="text-[#0D5CAB]" />
                  </span>
                  <span className="mt-2 text-sm font-medium leading-tight text-slate-700">{category.name}</span>
                </button>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
