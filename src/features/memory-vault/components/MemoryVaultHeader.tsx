import { CalendarDays, MapPin, Vault } from 'lucide-react'
import type { MemoryVault } from '../types/memoryVaultTypes'
import { formatVaultDate } from '../utils/memoryVaultHelpers'

type MemoryVaultHeaderProps = {
  vault: MemoryVault
}

export function MemoryVaultHeader({ vault }: MemoryVaultHeaderProps) {
  return (
    <section className="overflow-hidden rounded-[28px] border border-[#E9D7E7] bg-white shadow-[0_20px_40px_rgba(174,92,124,0.12)]">
      <div className="relative h-48 bg-gradient-to-br from-[#F8E8EE] via-[#FFF6F9] to-[#F2F7FF]">
        {vault.coverPhotoUrl && <img src={vault.coverPhotoUrl} alt={vault.title} className="h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-[#51344D]/60 via-[#51344D]/10 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#8A4963] shadow-sm backdrop-blur">
          <Vault size={14} />
          Wedding Memory Vault
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <p className="font-['Playfair_Display'] text-[1.75rem] leading-tight">{vault.coupleName}</p>
          <h1 className="mt-1 text-sm font-medium text-white/90">{vault.title}</h1>
        </div>
      </div>

      <div className="grid gap-3 p-5 text-sm text-[#5C5160]">
        <p className="text-sm leading-6 text-[#6D6270]">{vault.description ?? 'A shared digital vault for the couple and every guest at the wedding.'}</p>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F9F1F5] px-3 py-1.5 text-xs font-medium text-[#8A4963]">
            <CalendarDays size={14} />
            {formatVaultDate(vault.weddingDate)}
          </span>
          {(vault.venueName || vault.location) && (
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FB] px-3 py-1.5 text-xs font-medium text-[#486A90]">
              <MapPin size={14} />
              {[vault.venueName, vault.location].filter(Boolean).join(', ')}
            </span>
          )}
        </div>
      </div>
    </section>
  )
}
