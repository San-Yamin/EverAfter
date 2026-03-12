import { useEffect, useRef, useState } from 'react'
import type { MemoryPhoto } from '../../memory-vault/types/memoryVaultTypes'

type PublicPhotoCardProps = {
  photo: MemoryPhoto
  isNew?: boolean
}

export function PublicPhotoCard({ photo, isNew = false }: PublicPhotoCardProps) {
  const [liked, setLiked] = useState(false)
  const lastTapRef = useRef(0)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const showHeart = () => {
    setLiked(true)
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
    }
    timeoutRef.current = window.setTimeout(() => {
      setLiked(false)
    }, 800)
  }

  const handleTouchEnd = () => {
    const now = Date.now()
    if (now - lastTapRef.current < 280) {
      showHeart()
    }
    lastTapRef.current = now
  }

  return (
    <figure
      onDoubleClick={showHeart}
      onTouchEnd={handleTouchEnd}
      className={`relative overflow-hidden rounded-xl border border-white/70 bg-white shadow-sm transition hover:shadow-md ${isNew ? 'animate-fadeIn' : ''}`}
    >
      <img src={photo.thumbnailUrl ?? photo.mediumUrl ?? photo.originalUrl} alt={photo.caption ?? 'Event photo'} className="h-40 w-full object-cover" />
      {liked && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10">
          <span className="animate-heartPop text-5xl">❤️</span>
        </div>
      )}
      <figcaption className="p-3 text-xs text-[#6D6270]">{photo.caption ?? photo.guestName ?? 'Shared photo'}</figcaption>
    </figure>
  )
}
