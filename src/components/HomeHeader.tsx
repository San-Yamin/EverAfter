import { CalendarDays, Heart } from 'lucide-react'

function HomeHeader() {
  return (
    <header className="relative h-[20vh] min-h-[150px] max-h-[210px] overflow-hidden rounded-b-[32px] bg-gradient-to-br from-[#E9A9B9] via-[#E8A1AF] to-[#d98595] px-5 text-white shadow-[0_16px_40px_rgba(217,133,149,0.35)]">
      <h1 className="font-title absolute inset-0 flex items-center justify-center text-[2rem] font-bold tracking-[0.02em]">
        EverAfter
      </h1>

      <button
        type="button"
        aria-label="My bookings"
        className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/25 backdrop-blur-sm"
      >
        <CalendarDays size={20} className="text-white" />
        <Heart size={12} className="absolute -right-1 -top-1 fill-[#0D5CAB] text-[#0D5CAB]" />
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#0D5CAB] ring-2 ring-white/80" />
      </button>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 left-0 h-24 w-full bg-gradient-to-b from-transparent via-[#f5f7fa80] to-[#F5F7FA]"
      />
    </header>
  )
}

export default HomeHeader
