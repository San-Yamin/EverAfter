import { Trash2 } from 'lucide-react'
import type { MemoryPhoto } from '../types/memoryVaultTypes'

type PhotoGridProps = {
  photos: MemoryPhoto[]
  onDelete: (photoId: string) => void
}

export function PhotoGrid({ photos, onDelete }: PhotoGridProps) {
  if (photos.length === 0) {
    return <div className="rounded-3xl border border-dashed border-[#E7D7E0] bg-white px-5 py-10 text-center text-sm text-[#8F7A88]">No photos shared yet.</div>
  }

  return (
    <div className="grid gap-4">
      {photos.map((photo) => (
        <article key={photo.photoId} className="overflow-hidden rounded-[28px] border border-[#F0E4EA] bg-white shadow-[0_14px_28px_rgba(174,92,124,0.08)]">
          <div className="relative h-56 bg-[#F8F0F4]">
            <img src={photo.thumbnailUrl ?? photo.mediumUrl ?? photo.originalUrl} alt={photo.caption ?? 'Guest photo'} className="h-full w-full object-cover" />
          </div>
          <div className="space-y-4 p-4">
            <div>
              <p className="text-sm font-semibold text-[#44333F]">{photo.guestName ?? 'Guest'}</p>
              <p className="mt-1 text-sm leading-6 text-[#756775]">{photo.caption ?? 'No caption provided.'}</p>
              {photo.duplicateStatus !== 'unique' && (
                <p className="mt-2 text-xs font-medium text-[#9A5B15]">Duplicate review: {photo.duplicateStatus.replace('_', ' ')}</p>
              )}
            </div>
            <div className="grid gap-2">
              <button
                type="button"
                onClick={() => onDelete(photo.photoId)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F7F0F4] px-3 py-2 text-sm font-semibold text-[#7A5C6B]"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
