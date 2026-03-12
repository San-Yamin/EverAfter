export type VaultStatus = 'draft' | 'active' | 'archived'
export type UploadSource = 'guest_web' | 'miniapp_admin' | 'miniapp_user'
export type ModerationStatus = 'pending' | 'approved' | 'rejected'
export type DuplicateStatus = 'unique' | 'suspected_duplicate' | 'confirmed_duplicate'
export type UploadActionType = 'open_page' | 'request_upload_url' | 'finalize_upload' | 'submit_wish'

export interface Wedding {
  weddingId: string
  ownerUserId: string
  coupleName?: string
  brideName?: string
  groomName?: string
  weddingDate?: string
  venueName?: string
  location?: string
  coverPhotoUrl?: string
  createdAt: string
  updatedAt: string
}

export interface MemoryVault {
  vaultId: string
  ownerUserId: string
  weddingId?: string
  publicSlug: string
  publicToken: string
  coupleName: string
  title: string
  description?: string
  coverPhotoUrl?: string
  weddingDate?: string
  venueName?: string
  location?: string
  qrCodeUrl?: string
  allowGuestUploads: boolean
  allowGuestWishes: boolean
  moderationEnabled: boolean
  status: VaultStatus
  createdAt: string
  updatedAt: string
}

export interface MemoryPhoto {
  photoId: string
  vaultId: string
  weddingId?: string
  guestName?: string
  uploadSource: UploadSource
  caption?: string
  storageKey: string
  originalUrl: string
  mediumUrl?: string
  thumbnailUrl?: string
  mimeType?: string
  fileSizeBytes?: number
  imageWidth?: number
  imageHeight?: number
  imageHash?: string
  duplicateStatus: DuplicateStatus
  duplicateOfPhotoId?: string
  moderationStatus: ModerationStatus
  isFavorite: boolean
  visibleInGallery: boolean
  createdAt: string
}

export interface GuestWish {
  wishId: string
  vaultId: string
  weddingId?: string
  guestName: string
  message: string
  uploadSource: UploadSource
  moderationStatus: ModerationStatus
  isHighlighted?: boolean
  visibleToGuests?: boolean
  createdAt: string
}

export interface UploadSessionLog {
  accessLogId: string
  vaultId: string
  actionType: UploadActionType
  deviceFingerprint?: string
  ipHash?: string
  guestName?: string
  success: boolean
  failureReason?: string
  createdAt: string
}

export interface EventSummary {
  title?: string
  eventDate?: string
  locationName?: string
  coverPhotoUrl?: string
}

export interface EventPerson {
  personId: string
  displayName: string
  role?: string
}

export interface CreateMemoryVaultPayload {
  ownerUserId: string
  weddingId?: string
  ownerDisplayName?: string
  description?: string
  coverPhotoUrl?: string
  weddingDate?: string
  venueName?: string
  location?: string
  allowGuestUploads: boolean
  allowGuestWishes: boolean
  moderationEnabled: boolean
}

export interface UpdateMemoryVaultPayload extends Partial<CreateMemoryVaultPayload> {
  status?: VaultStatus
}

export interface RequestUploadUrlPayload {
  token: string
  guestName?: string
  fileName: string
  mimeType: string
  fileSizeBytes: number
  honeypot: string
  deviceFingerprint?: string
}

export interface RequestUploadUrlResponse {
  photoId: string
  uploadUrl: string
  storageKey: string
  publicFileUrl: string
  expiresInSeconds: number
  requiredHeaders?: Record<string, string>
}

export interface FinalizePhotoUploadPayload {
  token: string
  photoId: string
  guestName?: string
  caption?: string
  storageKey: string
  originalUrl: string
  mediumUrl?: string
  thumbnailUrl?: string
  mimeType?: string
  fileSizeBytes?: number
  imageWidth?: number
  imageHeight?: number
  imageHash?: string
  honeypot?: string
  deviceFingerprint?: string
}

export interface FinalizePhotoUploadResponse {
  photoId: string
  moderationStatus: ModerationStatus
  duplicateStatus: DuplicateStatus
  duplicateOfPhotoId?: string
  message: string
}

export interface SubmitGuestWishPayload {
  token: string
  guestName: string
  message: string
  honeypot: string
  deviceFingerprint?: string
}

export interface ModeratePhotoPayload {
  moderationStatus: ModerationStatus
}

export interface ModerateWishPayload {
  moderationStatus: ModerationStatus
}

export interface PublicVaultResponse {
  vault: Pick<MemoryVault, 'vaultId' | 'allowGuestUploads' | 'allowGuestWishes' | 'moderationEnabled' | 'status' | 'publicSlug'> & {
    weddingId?: string
  }
  event?: EventSummary
  eventPeople: EventPerson[]
  galleryPhotos: MemoryPhoto[]
  highlightedWishes: GuestWish[]
  uploadRules: {
    maxImageWidth: number
    targetMaxFileSizeBytes: number
    allowedMimeTypes: string[]
    maxUploadsPer10Minutes: number
    maxWishesPer5Minutes: number
  }
}

export interface GenerateQrResponse {
  vaultId: string
  weddingId?: string
  publicSlug: string
  publicToken: string
  publicUrl: string
  qrCodeUrl: string
  status: VaultStatus
}

export interface OptimizedImageResult {
  file: File
  width: number
  height: number
  previewUrl: string
}

export interface PreparedGuestUpload {
  file: File
  previewUrl: string
  width: number
  height: number
  mimeType: string
  fileSizeBytes: number
  imageHash: string
}
