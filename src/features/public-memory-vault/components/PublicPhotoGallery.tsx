import type { GuestWish, MemoryPhoto } from '../../memory-vault/types/memoryVaultTypes'
import { PublicPhotoCard } from './PublicPhotoCard'

type PublicPhotoGalleryProps = {
  photos: MemoryPhoto[]
  wishes: GuestWish[]
  newPhotoIds?: string[]
}

export function PublicPhotoGallery({ photos, wishes, newPhotoIds = [] }: PublicPhotoGalleryProps) {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-lg font-semibold text-[#44333F]">Approved Gallery</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo) => (
            <PublicPhotoCard key={photo.photoId} photo={photo} isNew={newPhotoIds.includes(photo.photoId)} />
          ))}
          {photos.length === 0 && <div className="col-span-2 rounded-[24px] border border-dashed border-[#E7D7E0] bg-white px-5 py-10 text-center text-sm text-[#8F7A88]">No shared photos yet. Be the first to upload one.</div>}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[#44333F]">Guest Wishes</h2>
        <div className="mt-4 space-y-3">
          {wishes.map((wish) => (
            <article key={wish.wishId} className="rounded-[24px] border border-white/70 bg-white p-4 shadow-[0_16px_28px_rgba(174,92,124,0.1)]">
              <p className="text-sm leading-7 text-[#6D6270]">“{wish.message}”</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#B08C9D]">{wish.guestName}</p>
            </article>
          ))}
          {wishes.length === 0 && <div className="rounded-[24px] border border-dashed border-[#E7D7E0] bg-white px-5 py-10 text-center text-sm text-[#8F7A88]">No messages yet. Be the first to leave a wish.</div>}
        </div>
      </section>
    </div>
  )
}
