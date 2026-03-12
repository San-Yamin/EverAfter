import { CalendarDays, MapPin } from 'lucide-react'
import type { PublicVaultResponse } from '../../../services/memoryVault/types'
import { formatVaultDate } from '../../memory-vault/utils/memoryVaultHelpers'

type MemoryVaultHeroProps = {
  event?: PublicVaultResponse['event']
  onUploadClick: () => void
  onGalleryClick: () => void
}

const fallbackHeroImage = '/images/ads/home-hero-04.jpg'

export function MemoryVaultHero({ event, onUploadClick, onGalleryClick }: MemoryVaultHeroProps) {
  const title = event?.title?.trim() || 'Wedding Memory Vault'
  const formattedDate = event?.eventDate ? formatVaultDate(event.eventDate) : null
  const locationName = event?.locationName?.trim() || null
  const hasEventDetails = Boolean(formattedDate || locationName)

  return (
    <section className="relative left-1/2 right-1/2 -mx-[50vw] h-[320px] w-screen overflow-hidden text-white sm:h-[360px]">
      <img
        src={event?.coverPhotoUrl || fallbackHeroImage}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/45 to-black/65" />

      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
        <div className="max-w-xl">
          <h1 className="font-['Playfair_Display'] text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-base text-white/90 sm:text-lg">
            Share photos and wishes from this celebration
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <button
              type="button"
              onClick={onUploadClick}
              className="inline-flex min-w-[168px] items-center justify-center rounded-full bg-[#D66A8A] px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:scale-105 hover:bg-[#C95879]"
            >
              Upload Photo
            </button>
            <button
              type="button"
              onClick={onGalleryClick}
              className="inline-flex min-w-[168px] items-center justify-center rounded-full border border-white/80 px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:scale-105 hover:bg-white hover:text-[#2F2330]"
            >
              View Gallery
            </button>
          </div>

          {hasEventDetails && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-white/80">
              {formattedDate && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={16} />
                  {formattedDate}
                </span>
              )}
              {locationName && (
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} />
                  {locationName}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
