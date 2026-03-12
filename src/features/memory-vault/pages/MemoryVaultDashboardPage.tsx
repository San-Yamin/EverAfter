import { Camera, MessageSquareHeart } from 'lucide-react'
import { MemoryVaultHeader } from '../components/MemoryVaultHeader'
import { MemoryVaultStats } from '../components/MemoryVaultStats'
import { QrShareCard } from '../components/QrShareCard'
import type { GuestWish, MemoryPhoto, MemoryVault } from '../types/memoryVaultTypes'

type MemoryVaultDashboardPageProps = {
  vault: MemoryVault
  photos: MemoryPhoto[]
  wishes: GuestWish[]
  onOpenPhotos: () => void
  onOpenWishes: () => void
  onGenerateQr: () => void
  onCopyLink: () => void
}

export function MemoryVaultDashboardPage({
  vault,
  photos,
  wishes,
  onOpenPhotos,
  onOpenWishes,
  onGenerateQr,
  onCopyLink,
}: MemoryVaultDashboardPageProps) {
  return (
    <div className="space-y-5">
      <MemoryVaultHeader vault={vault} />
      <MemoryVaultStats photosCount={photos.length} wishesCount={wishes.length} />

      <section className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={onOpenPhotos} className="rounded-[28px] bg-white p-5 text-left shadow-[0_14px_28px_rgba(174,92,124,0.08)]">
          <Camera size={22} className="text-[#8A4963]" />
          <h2 className="mt-4 text-lg font-semibold text-[#44333F]">Photo Gallery</h2>
          <p className="mt-1 text-sm text-[#756775]">View all shared event photos in one place.</p>
          <span className="mt-4 inline-flex rounded-full bg-[#F7EFF3] px-4 py-2 text-sm font-semibold text-[#8A4963]">View Photos</span>
        </button>
        <button type="button" onClick={onOpenWishes} className="rounded-[28px] bg-white p-5 text-left shadow-[0_14px_28px_rgba(174,92,124,0.08)]">
          <MessageSquareHeart size={22} className="text-[#8A4963]" />
          <h2 className="mt-4 text-lg font-semibold text-[#44333F]">Guest Wishes</h2>
          <p className="mt-1 text-sm text-[#756775]">Read messages shared by guests.</p>
          <span className="mt-4 inline-flex rounded-full bg-[#F7EFF3] px-4 py-2 text-sm font-semibold text-[#8A4963]">View Wishes</span>
        </button>
      </section>

      <QrShareCard vault={vault} onGenerateQr={onGenerateQr} onCopyLink={onCopyLink} />
    </div>
  )
}
