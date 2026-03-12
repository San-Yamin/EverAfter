import { PhotoGrid } from '../components/PhotoGrid'
import type { MemoryPhoto } from '../types/memoryVaultTypes'

type MemoryVaultPhotosPageProps = {
  photos: MemoryPhoto[]
  onDelete: (photoId: string) => void
}

export function MemoryVaultPhotosPage({ photos, onDelete }: MemoryVaultPhotosPageProps) {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B08C9D]">Admin Module</p>
        <h1 className="mt-1 text-[1.75rem] font-semibold tracking-[-0.02em] text-[#44333F]">Photo Gallery</h1>
        <p className="mt-2 text-sm text-[#756775]">Browse all uploaded event photos in one simple gallery.</p>
      </div>
      <PhotoGrid photos={photos} onDelete={onDelete} />
    </div>
  )
}
