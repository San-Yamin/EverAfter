export const memoryVaultApi = {
  vaults: '/api/memory-vaults',
  vaultById: (vaultId: string) => `/api/memory-vaults/${vaultId}`,
  vaultByOwner: (ownerUserId: string) => `/api/memory-vaults/by-owner/${ownerUserId}`,
  generateQr: (vaultId: string) => `/api/memory-vaults/${vaultId}/generate-qr`,
  photos: (vaultId: string) => `/api/memory-vaults/${vaultId}/photos`,
  photoModeration: (vaultId: string, photoId: string) => `/api/memory-vaults/${vaultId}/photos/${photoId}/moderation`,
  photoFavorite: (vaultId: string, photoId: string) => `/api/memory-vaults/${vaultId}/photos/${photoId}/favorite`,
  photoDelete: (vaultId: string, photoId: string) => `/api/memory-vaults/${vaultId}/photos/${photoId}`,
  wishes: (vaultId: string) => `/api/memory-vaults/${vaultId}/wishes`,
  wishModeration: (vaultId: string, wishId: string) => `/api/memory-vaults/${vaultId}/wishes/${wishId}/moderation`,
  wishHighlight: (vaultId: string, wishId: string) => `/api/memory-vaults/${vaultId}/wishes/${wishId}/highlight`,
  wishDelete: (vaultId: string, wishId: string) => `/api/memory-vaults/${vaultId}/wishes/${wishId}`,
  publicVault: (publicSlug: string, token: string) => `/api/public/vault/${publicSlug}?token=${encodeURIComponent(token)}`,
  requestUploadUrl: (publicSlug: string) => `/api/public/vault/${publicSlug}/request-upload-url`,
  finalizePhotoUpload: (publicSlug: string) => `/api/public/vault/${publicSlug}/finalize-photo-upload`,
  publicWishes: (publicSlug: string) => `/api/public/vault/${publicSlug}/wishes`,
} as const

export const appCubeObjects = {
  memoryVault: 'MemoryVault',
  memoryPhoto: 'MemoryPhoto',
  guestWish: 'GuestWish',
  vaultAccessLog: 'VaultAccessLog',
} as const
