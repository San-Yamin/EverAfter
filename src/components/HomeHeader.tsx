import { CalendarDays, Heart } from 'lucide-react'

function HomeHeader() {
  return (
    <header className="relative h-[20vh] min-h-[150px] max-h-[210px] overflow-hidden rounded-b-[32px] bg-gradient-to-b from-[#D72638] via-[#B21F44] to-[#0D5CAB] px-5 text-white shadow-[0_18px_42px_rgba(67,24,53,0.35)]">
      <h1
        className="font-title absolute inset-0 flex items-center justify-center text-[2rem] font-bold tracking-[0.02em]"
        style={{ textShadow: '0 0 10px rgba(212, 175, 55, 0.35)' }}
      >
        EverAfter
      </h1>

      <button
        type="button"
        aria-label="My bookings"
        className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
      >
        <CalendarDays size={20} className="text-white" />
        <Heart size={20} className="absolute -right-1 -top-1 fill-white text-white" />
        
      </button>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 left-0 h-24 w-full bg-gradient-to-b from-transparent via-[#f5f7fa80] to-[#F5F7FA]"
      />
    </header>
  )
}

export default HomeHeader
