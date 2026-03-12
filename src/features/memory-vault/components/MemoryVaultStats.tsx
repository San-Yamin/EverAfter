type MemoryVaultStatsProps = {
  photosCount: number
  wishesCount: number
}

const stats = [
  { key: 'photos', label: 'Total Photos' },
  { key: 'wishes', label: 'Total Guest Wishes' },
] as const

export function MemoryVaultStats({ photosCount, wishesCount }: MemoryVaultStatsProps) {
  const values = {
    photos: photosCount,
    wishes: wishesCount,
  }

  return (
    <section className="grid grid-cols-2 gap-3">
      {stats.map((stat) => (
        <div key={stat.key} className="rounded-3xl border border-[#F1E5EC] bg-white px-4 py-5 shadow-[0_12px_28px_rgba(174,92,124,0.08)]">
          <div className="text-2xl font-semibold tracking-[-0.02em] text-[#44333F]">{values[stat.key]}</div>
          <div className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-[#A07F90]">{stat.label}</div>
        </div>
      ))}
    </section>
  )
}
