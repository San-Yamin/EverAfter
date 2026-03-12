import { WishList } from '../components/WishList'
import type { GuestWish } from '../types/memoryVaultTypes'

type MemoryVaultWishesPageProps = {
  wishes: GuestWish[]
  onDelete: (wishId: string) => void
}

export function MemoryVaultWishesPage({ wishes, onDelete }: MemoryVaultWishesPageProps) {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B08C9D]">Admin Module</p>
        <h1 className="mt-1 text-[1.75rem] font-semibold tracking-[-0.02em] text-[#44333F]">Guest Wishes</h1>
        <p className="mt-2 text-sm text-[#756775]">Read every message guests have shared for this event.</p>
      </div>
      <WishList wishes={wishes} onDelete={onDelete} />
    </div>
  )
}
