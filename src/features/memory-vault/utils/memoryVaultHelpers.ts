import type { GuestWish, MemoryPhoto, MemoryVault, ModerationStatus } from '../types/memoryVaultTypes'

export function buildPublicVaultUrl(vault: Pick<MemoryVault, 'publicSlug' | 'publicToken'>) {
  return `https://memories.everafter.app/v/${vault.publicSlug}?token=${vault.publicToken}`
}

export function formatVaultDate(value?: string) {
  if (!value) return 'Date to be announced'
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function getModerationTone(status: ModerationStatus) {
  if (status === 'approved') return 'border-emerald-200 bg-emerald-50 text-emerald-700'
  if (status === 'rejected') return 'border-rose-200 bg-rose-50 text-rose-700'
  return 'border-amber-200 bg-amber-50 text-amber-700'
}

export function countApprovedPhotos(photos: MemoryPhoto[]) {
  return photos.filter((photo) => photo.moderationStatus === 'approved' && photo.visibleInGallery).length
}

export function countApprovedWishes(wishes: GuestWish[]) {
  return wishes.filter((wish) => wish.moderationStatus === 'approved' && wish.visibleToGuests).length
}

export function summarizePending(photos: MemoryPhoto[], wishes: GuestWish[]) {
  return photos.filter((photo) => photo.moderationStatus === 'pending').length + wishes.filter((wish) => wish.moderationStatus === 'pending').length
}
