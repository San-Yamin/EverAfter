import { buildPublicVaultUrl } from '../utils/memoryVaultHelpers'
import { buildQrPreviewUrl } from '../utils/qrHelpers'
import { buildPublicSlug, resolveCoupleName, resolveMemoryVaultTitle } from '../../../services/memoryVault/dynamicWeddingHelpers'
import type {
  CreateMemoryVaultPayload,
  FinalizePhotoUploadPayload,
  FinalizePhotoUploadResponse,
  GenerateQrResponse,
  GuestWish,
  MemoryPhoto,
  MemoryVault,
  RequestUploadUrlPayload,
  RequestUploadUrlResponse,
  SubmitGuestWishPayload,
  UpdateMemoryVaultPayload,
  UploadSessionLog,
  Wedding,
} from '../types/memoryVaultTypes'

type PendingUpload = {
  photoId: string
  vaultId: string
  storageKey: string
  originalUrl: string
  expiresAt: number
  deviceFingerprint?: string
  guestName?: string
}

type MockStore = {
  weddings: Wedding[]
  vaults: MemoryVault[]
  photos: MemoryPhoto[]
  wishes: GuestWish[]
  logs: UploadSessionLog[]
  pendingUploads: PendingUpload[]
}

const now = () => new Date().toISOString()
const id = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 10)}`

const seedVault: MemoryVault = {
  vaultId: 'vault-001',
  ownerUserId: 'user-001',
  weddingId: 'wedding-2026-001',
  coupleName: 'Han & Aye',
  title: 'Han & Aye Wedding Memories',
  description: 'A shared wedding memory vault for our special day.',
  coverPhotoUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
  weddingDate: '2026-12-10',
  venueName: 'Sedona Hotel',
  location: 'Yangon',
  publicSlug: 'han-aye-2026',
  publicToken: 'abc123xyz',
  qrCodeUrl: '',
  allowGuestUploads: true,
  allowGuestWishes: true,
  moderationEnabled: true,
  status: 'active',
  createdAt: now(),
  updatedAt: now(),
}

const seedWedding: Wedding = {
  weddingId: 'wedding-2026-001',
  ownerUserId: 'user-001',
  coupleName: 'Han & Aye',
  brideName: 'Aye',
  groomName: 'Han',
  weddingDate: '2026-12-10',
  venueName: 'Sedona Hotel',
  location: 'Yangon',
  coverPhotoUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
  createdAt: now(),
  updatedAt: now(),
}

const seedPhotos: MemoryPhoto[] = [
  {
    photoId: 'photo-001',
    vaultId: 'vault-001',
    guestName: 'Su Su',
    uploadSource: 'guest_web',
    caption: 'Beautiful wedding!',
    storageKey: 'memory-vault/vault-001/photos/photo-001/original.jpg',
    originalUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80',
    mediumUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=500&q=80',
    mimeType: 'image/jpeg',
    fileSizeBytes: 824221,
    imageWidth: 1200,
    imageHeight: 1600,
    imageHash: 'sha256-seed-photo-001',
    duplicateStatus: 'unique',
    moderationStatus: 'pending',
    isFavorite: false,
    visibleInGallery: false,
    createdAt: now(),
  },
  {
    photoId: 'photo-002',
    vaultId: 'vault-001',
    guestName: 'Ko Min',
    uploadSource: 'guest_web',
    caption: 'The ceremony looked magical.',
    storageKey: 'memory-vault/vault-001/photos/photo-002/original.jpg',
    originalUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    mediumUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=500&q=80',
    mimeType: 'image/jpeg',
    fileSizeBytes: 712000,
    imageWidth: 1200,
    imageHeight: 1600,
    imageHash: 'sha256-seed-photo-002',
    duplicateStatus: 'unique',
    moderationStatus: 'approved',
    isFavorite: true,
    visibleInGallery: true,
    createdAt: now(),
  },
]

const seedWishes: GuestWish[] = [
  {
    wishId: 'wish-001',
    vaultId: 'vault-001',
    guestName: 'Moe Sandar',
    message: 'Wishing you both a lifetime of laughter, peace, and warm evenings together.',
    uploadSource: 'guest_web',
    moderationStatus: 'approved',
    isHighlighted: true,
    visibleToGuests: true,
    createdAt: now(),
  },
  {
    wishId: 'wish-002',
    vaultId: 'vault-001',
    guestName: 'Nyein Chan',
    message: 'Congratulations and best wishes on this beautiful new chapter.',
    uploadSource: 'guest_web',
    moderationStatus: 'pending',
    isHighlighted: false,
    visibleToGuests: false,
    createdAt: now(),
  },
]

const store: MockStore = {
  weddings: [seedWedding],
  vaults: [seedVault],
  photos: seedPhotos,
  wishes: seedWishes,
  logs: [],
  pendingUploads: [],
}

function generateQr(vault: MemoryVault): GenerateQrResponse {
  const publicUrl = buildPublicVaultUrl(vault)
  const qrCodeUrl = buildQrPreviewUrl(publicUrl)
  vault.qrCodeUrl = qrCodeUrl
  vault.updatedAt = now()
  return {
    vaultId: vault.vaultId,
    publicSlug: vault.publicSlug,
    publicToken: vault.publicToken,
    publicUrl,
    qrCodeUrl,
    status: vault.status,
  }
}

function findVaultBySlug(publicSlug: string) {
  return store.vaults.find((vault) => vault.publicSlug === publicSlug)
}

function findVaultById(vaultId: string) {
  return store.vaults.find((vault) => vault.vaultId === vaultId)
}

function findWeddingById(weddingId?: string) {
  return store.weddings.find((wedding) => wedding.weddingId === weddingId)
}

function findWeddingByOwner(ownerUserId: string) {
  return store.weddings.find((wedding) => wedding.ownerUserId === ownerUserId)
}

function logAction(entry: Omit<UploadSessionLog, 'accessLogId' | 'createdAt'>) {
  store.logs.unshift({
    accessLogId: id('access'),
    createdAt: now(),
    ...entry,
  })
}

function requireActiveUploadVault(publicSlug: string, token: string) {
  const vault = findVaultBySlug(publicSlug)
  if (!vault || vault.publicToken !== token || vault.status !== 'active' || !vault.allowGuestUploads) {
    throw new Error('Uploads are unavailable for this wedding vault.')
  }
  return vault
}

function enforceRateLimit(vaultId: string, actionType: UploadSessionLog['actionType'], deviceFingerprint?: string) {
  if (!deviceFingerprint) return

  const windowMs = actionType === 'submit_wish' ? 5 * 60_000 : 10 * 60_000
  const limit = actionType === 'submit_wish' ? 3 : 10
  const cutoff = Date.now() - windowMs

  const recentCount = store.logs.filter((log) => {
    return log.vaultId === vaultId && log.actionType === actionType && log.deviceFingerprint === deviceFingerprint && log.success && new Date(log.createdAt).getTime() >= cutoff
  }).length

  if (recentCount >= limit) {
    throw new Error(actionType === 'submit_wish' ? 'Too many wishes in a short time. Please wait a few minutes.' : 'Too many uploads in a short time. Please wait a few minutes.')
  }
}

export const mockMemoryVaultStore = {
  getWeddingById(weddingId: string) {
    return Promise.resolve(findWeddingById(weddingId) ?? null)
  },
  getWeddingsByOwner(ownerUserId: string) {
    return Promise.resolve(store.weddings.filter((wedding) => wedding.ownerUserId === ownerUserId))
  },
  listVaultsByOwner(ownerUserId: string) {
    return Promise.resolve(store.vaults.filter((vault) => vault.ownerUserId === ownerUserId))
  },
  getVaultById(vaultId: string) {
    return Promise.resolve(findVaultById(vaultId) ?? null)
  },
  getVaultBySlug(publicSlug: string, token: string) {
    const vault = findVaultBySlug(publicSlug)
    if (!vault || vault.publicToken !== token || vault.status !== 'active') {
      return Promise.resolve(null)
    }
    logAction({ vaultId: vault.vaultId, actionType: 'open_page', success: true })
    return Promise.resolve(vault)
  },
  async createVault(payload: CreateMemoryVaultPayload) {
    const wedding = payload.weddingId ? findWeddingById(payload.weddingId) : findWeddingByOwner(payload.ownerUserId)
    const vault: MemoryVault = {
      vaultId: id('vault'),
      ownerUserId: payload.ownerUserId,
      weddingId: wedding?.weddingId,
      coupleName: resolveCoupleName(wedding, payload.ownerDisplayName),
      title: resolveMemoryVaultTitle(wedding, payload.ownerDisplayName),
      description: payload.description,
      coverPhotoUrl: wedding?.coverPhotoUrl ?? payload.coverPhotoUrl,
      weddingDate: wedding?.weddingDate ?? payload.weddingDate,
      venueName: wedding?.venueName ?? payload.venueName,
      location: wedding?.location ?? payload.location,
      publicSlug: buildPublicSlug(wedding, payload.ownerDisplayName),
      publicToken: Math.random().toString(36).slice(2, 11),
      qrCodeUrl: '',
      allowGuestUploads: payload.allowGuestUploads,
      allowGuestWishes: payload.allowGuestWishes,
      moderationEnabled: payload.moderationEnabled,
      status: 'active',
      createdAt: now(),
      updatedAt: now(),
    }
    store.vaults.unshift(vault)
    return {
      vaultId: vault.vaultId,
      publicSlug: vault.publicSlug,
      publicToken: vault.publicToken,
      publicUrl: buildPublicVaultUrl(vault),
      qrCodeUrl: vault.qrCodeUrl ?? '',
      status: vault.status,
    }
  },
  async updateVault(vaultId: string, payload: UpdateMemoryVaultPayload) {
    const vault = findVaultById(vaultId)
    if (!vault) throw new Error('Vault not found')
    Object.assign(vault, payload, { updatedAt: now() })
    return vault
  },
  async generateQr(vaultId: string) {
    const vault = findVaultById(vaultId)
    if (!vault) throw new Error('Vault not found')
    vault.publicToken = Math.random().toString(36).slice(2, 11)
    return generateQr(vault)
  },
  async getPhotos(vaultId: string) {
    return store.photos.filter((photo) => photo.vaultId === vaultId).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },
  async moderatePhoto(vaultId: string, photoId: string, moderationStatus: MemoryPhoto['moderationStatus']) {
    const photo = store.photos.find((entry) => entry.vaultId === vaultId && entry.photoId === photoId)
    if (!photo) throw new Error('Photo not found')
    photo.moderationStatus = moderationStatus
    photo.visibleInGallery = moderationStatus === 'approved'
    return photo
  },
  async favoritePhoto(vaultId: string, photoId: string) {
    const photo = store.photos.find((entry) => entry.vaultId === vaultId && entry.photoId === photoId)
    if (!photo) throw new Error('Photo not found')
    photo.isFavorite = !photo.isFavorite
    return photo
  },
  async deletePhoto(vaultId: string, photoId: string) {
    store.photos = store.photos.filter((photo) => !(photo.vaultId === vaultId && photo.photoId === photoId))
  },
  async getWishes(vaultId: string) {
    return store.wishes.filter((wish) => wish.vaultId === vaultId).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },
  async moderateWish(vaultId: string, wishId: string, moderationStatus: GuestWish['moderationStatus']) {
    const wish = store.wishes.find((entry) => entry.vaultId === vaultId && entry.wishId === wishId)
    if (!wish) throw new Error('Wish not found')
    wish.moderationStatus = moderationStatus
    wish.visibleToGuests = moderationStatus === 'approved'
    return wish
  },
  async highlightWish(vaultId: string, wishId: string) {
    const wish = store.wishes.find((entry) => entry.vaultId === vaultId && entry.wishId === wishId)
    if (!wish) throw new Error('Wish not found')
    wish.isHighlighted = !wish.isHighlighted
    return wish
  },
  async deleteWish(vaultId: string, wishId: string) {
    store.wishes = store.wishes.filter((wish) => !(wish.vaultId === vaultId && wish.wishId === wishId))
  },
  async requestUploadUrl(publicSlug: string, payload: RequestUploadUrlPayload): Promise<RequestUploadUrlResponse> {
    if (payload.honeypot) throw new Error('Suspicious upload request blocked.')
    const vault = requireActiveUploadVault(publicSlug, payload.token)
    enforceRateLimit(vault.vaultId, 'request_upload_url', payload.deviceFingerprint)

    const photoId = id('photo')
    const extension = payload.mimeType === 'image/png' ? 'png' : payload.mimeType === 'image/webp' ? 'webp' : 'jpg'
    const storageKey = `memory-vault/${vault.vaultId}/photos/${photoId}/original.${extension}`
    const originalUrl = `https://cdn.example.com/${storageKey}`

    store.pendingUploads.unshift({
      photoId,
      vaultId: vault.vaultId,
      storageKey,
      originalUrl,
      expiresAt: Date.now() + 300_000,
      deviceFingerprint: payload.deviceFingerprint,
      guestName: payload.guestName,
    })

    logAction({
      vaultId: vault.vaultId,
      actionType: 'request_upload_url',
      deviceFingerprint: payload.deviceFingerprint,
      guestName: payload.guestName,
      success: true,
    })

    return {
      photoId,
      uploadUrl: `mock://${storageKey}`,
      storageKey,
      publicFileUrl: originalUrl,
      expiresInSeconds: 300,
      requiredHeaders: {
        'Content-Type': payload.mimeType,
      },
    }
  },
  async finalizePhotoUpload(publicSlug: string, payload: FinalizePhotoUploadPayload): Promise<FinalizePhotoUploadResponse> {
    if (payload.honeypot) throw new Error('Suspicious upload blocked.')
    const vault = requireActiveUploadVault(publicSlug, payload.token)
    const pending = store.pendingUploads.find((entry) => entry.photoId === payload.photoId && entry.vaultId === vault.vaultId && entry.storageKey === payload.storageKey)

    if (!pending || pending.expiresAt < Date.now()) {
      logAction({
        vaultId: vault.vaultId,
        actionType: 'finalize_upload',
        deviceFingerprint: payload.deviceFingerprint,
        guestName: payload.guestName,
        success: false,
        failureReason: 'expired_upload_session',
      })
      throw new Error('The upload session expired. Please choose the photo again.')
    }

    const duplicateOf = payload.imageHash ? store.photos.find((photo) => photo.vaultId === vault.vaultId && photo.imageHash === payload.imageHash) : undefined
    const duplicateStatus = duplicateOf ? 'suspected_duplicate' : 'unique'

    const photo: MemoryPhoto = {
      photoId: payload.photoId,
      vaultId: vault.vaultId,
      weddingId: vault.weddingId,
      guestName: payload.guestName,
      uploadSource: 'guest_web',
      caption: payload.caption,
      storageKey: payload.storageKey,
      originalUrl: payload.originalUrl,
      mediumUrl: payload.mediumUrl ?? payload.originalUrl,
      thumbnailUrl: payload.thumbnailUrl ?? payload.originalUrl,
      mimeType: payload.mimeType,
      fileSizeBytes: payload.fileSizeBytes,
      imageWidth: payload.imageWidth,
      imageHeight: payload.imageHeight,
      imageHash: payload.imageHash,
      duplicateStatus,
      duplicateOfPhotoId: duplicateOf?.photoId,
      moderationStatus: vault.moderationEnabled ? 'pending' : 'approved',
      isFavorite: false,
      visibleInGallery: !vault.moderationEnabled,
      createdAt: now(),
    }

    store.photos.unshift(photo)
    store.pendingUploads = store.pendingUploads.filter((entry) => entry.photoId !== payload.photoId)

    logAction({
      vaultId: vault.vaultId,
      actionType: 'finalize_upload',
      deviceFingerprint: payload.deviceFingerprint,
      guestName: payload.guestName,
      success: true,
    })

    return {
      photoId: photo.photoId,
      moderationStatus: photo.moderationStatus,
      duplicateStatus: photo.duplicateStatus,
      duplicateOfPhotoId: photo.duplicateOfPhotoId,
      message: duplicateOf ? 'Photo uploaded. It looks similar to an earlier upload and was flagged for review.' : 'Photo uploaded successfully.',
    }
  },
  async submitGuestWish(publicSlug: string, payload: SubmitGuestWishPayload) {
    const vault = findVaultBySlug(publicSlug)
    if (!vault || vault.publicToken !== payload.token || !vault.allowGuestWishes || vault.status !== 'active') {
      throw new Error('Wish submission not allowed')
    }
    if (payload.honeypot) throw new Error('Suspicious wish request blocked.')
    enforceRateLimit(vault.vaultId, 'submit_wish', payload.deviceFingerprint)

    const wish: GuestWish = {
      wishId: id('wish'),
      vaultId: vault.vaultId,
      weddingId: vault.weddingId,
      guestName: payload.guestName,
      message: payload.message,
      uploadSource: 'guest_web',
      moderationStatus: vault.moderationEnabled ? 'pending' : 'approved',
      isHighlighted: false,
      visibleToGuests: !vault.moderationEnabled,
      createdAt: now(),
    }

    store.wishes.unshift(wish)
    logAction({
      vaultId: vault.vaultId,
      actionType: 'submit_wish',
      deviceFingerprint: payload.deviceFingerprint,
      guestName: payload.guestName,
      success: true,
    })
    return wish
  },
}
