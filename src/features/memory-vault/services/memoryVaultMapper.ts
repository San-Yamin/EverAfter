import type {
  GuestWish,
  MemoryPhoto,
  MemoryVault,
  PublicVaultResponse,
  UploadSessionLog,
} from '../types/memoryVaultTypes'

type RawRecord = Record<string, unknown>

function toText(value: unknown) {
  return typeof value === 'string' ? value : ''
}

function toBool(value: unknown) {
  return value === true
}

export function mapMemoryVaultRecord(record: RawRecord): MemoryVault {
  return {
    vaultId: toText(record.vaultId),
    ownerUserId: toText(record.ownerUserId),
    weddingId: toText(record.weddingId) || undefined,
    coupleName: toText(record.coupleName),
    title: toText(record.title),
    description: toText(record.description) || undefined,
    coverPhotoUrl: toText(record.coverPhotoUrl) || undefined,
    weddingDate: toText(record.weddingDate) || undefined,
    venueName: toText(record.venueName) || undefined,
    location: toText(record.location) || undefined,
    publicSlug: toText(record.publicSlug),
    publicToken: toText(record.publicToken),
    qrCodeUrl: toText(record.qrCodeUrl) || undefined,
    allowGuestUploads: toBool(record.allowGuestUploads),
    allowGuestWishes: toBool(record.allowGuestWishes),
    moderationEnabled: toBool(record.moderationEnabled),
    status: (toText(record.status) || 'draft') as MemoryVault['status'],
    createdAt: toText(record.createdAt),
    updatedAt: toText(record.updatedAt),
  }
}

export function mapMemoryPhotoRecord(record: RawRecord): MemoryPhoto {
  return {
    photoId: toText(record.photoId),
    vaultId: toText(record.vaultId),
    guestName: toText(record.guestName) || undefined,
    uploadSource: (toText(record.uploadSource) || 'guest_web') as MemoryPhoto['uploadSource'],
    caption: toText(record.caption) || undefined,
    storageKey: toText(record.storageKey),
    originalUrl: toText(record.originalUrl),
    mediumUrl: toText(record.mediumUrl) || undefined,
    thumbnailUrl: toText(record.thumbnailUrl) || undefined,
    mimeType: toText(record.mimeType) || undefined,
    fileSizeBytes: typeof record.fileSizeBytes === 'number' ? record.fileSizeBytes : undefined,
    imageWidth: typeof record.imageWidth === 'number' ? record.imageWidth : undefined,
    imageHeight: typeof record.imageHeight === 'number' ? record.imageHeight : undefined,
    imageHash: toText(record.imageHash) || undefined,
    duplicateStatus: (toText(record.duplicateStatus) || 'unique') as MemoryPhoto['duplicateStatus'],
    duplicateOfPhotoId: toText(record.duplicateOfPhotoId) || undefined,
    moderationStatus: (toText(record.moderationStatus) || 'pending') as MemoryPhoto['moderationStatus'],
    isFavorite: toBool(record.isFavorite),
    visibleInGallery: toBool(record.visibleInGallery),
    createdAt: toText(record.createdAt),
  }
}

export function mapGuestWishRecord(record: RawRecord): GuestWish {
  return {
    wishId: toText(record.wishId),
    vaultId: toText(record.vaultId),
    guestName: toText(record.guestName),
    message: toText(record.message),
    uploadSource: (toText(record.uploadSource) || 'guest_web') as GuestWish['uploadSource'],
    moderationStatus: (toText(record.moderationStatus) || 'pending') as GuestWish['moderationStatus'],
    isHighlighted: toBool(record.isHighlighted),
    visibleToGuests: toBool(record.visibleToGuests),
    createdAt: toText(record.createdAt),
  }
}

export function mapAccessLogRecord(record: RawRecord): UploadSessionLog {
  return {
    accessLogId: toText(record.accessLogId),
    vaultId: toText(record.vaultId),
    actionType: (toText(record.actionType) || 'open_page') as UploadSessionLog['actionType'],
    deviceFingerprint: toText(record.deviceFingerprint) || undefined,
    guestName: toText(record.guestName) || undefined,
    ipHash: toText(record.ipHash) || undefined,
    success: toBool(record.success),
    failureReason: toText(record.failureReason) || undefined,
    createdAt: toText(record.createdAt),
  }
}

export function buildPublicVaultResponse(vault: MemoryVault, photos: MemoryPhoto[], wishes: GuestWish[]): PublicVaultResponse {
  return {
    vault: {
      vaultId: vault.vaultId,
      weddingId: vault.weddingId,
      allowGuestUploads: vault.allowGuestUploads,
      allowGuestWishes: vault.allowGuestWishes,
      moderationEnabled: vault.moderationEnabled,
      status: vault.status,
      publicSlug: vault.publicSlug,
    },
    event: {
      title: vault.title,
      eventDate: vault.weddingDate,
      locationName: vault.venueName ?? vault.location,
      coverPhotoUrl: vault.coverPhotoUrl,
    },
    eventPeople: [],
    galleryPhotos: photos.filter((photo) => photo.moderationStatus === 'approved' && photo.visibleInGallery),
    highlightedWishes: wishes.filter((wish) => wish.moderationStatus === 'approved' && wish.visibleToGuests),
    uploadRules: {
      maxImageWidth: 1600,
      targetMaxFileSizeBytes: 1_500_000,
      allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
      maxUploadsPer10Minutes: 10,
      maxWishesPer5Minutes: 3,
    },
  }
}
