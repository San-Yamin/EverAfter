import { Trash2 } from 'lucide-react'
import type { GuestWish } from '../types/memoryVaultTypes'

type WishListProps = {
  wishes: GuestWish[]
  onDelete: (wishId: string) => void
}

export function WishList({ wishes, onDelete }: WishListProps) {
  if (wishes.length === 0) {
    return <div className="rounded-3xl border border-dashed border-[#E7D7E0] bg-white px-5 py-10 text-center text-sm text-[#8F7A88]">No guest wishes yet.</div>
  }

  return (
    <div className="space-y-4">
      {wishes.map((wish) => (
        <article key={wish.wishId} className="rounded-[28px] border border-[#F0E4EA] bg-white p-5 shadow-[0_14px_28px_rgba(174,92,124,0.08)]">
          <div>
            <div>
              <p className="text-base font-semibold text-[#44333F]">{wish.guestName}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-[#6D6270]">{wish.message}</p>
          <div className="mt-5 grid gap-2">
            <button
              type="button"
              onClick={() => onDelete(wish.wishId)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F7F0F4] px-3 py-2 text-sm font-semibold text-[#7A5C6B]"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
