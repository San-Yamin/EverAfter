import { createRecords, queryByCondition } from '../appcube/objectApi'
import type {
  CreateMemoryVaultPayload,
  FinalizePhotoUploadPayload,
  FinalizePhotoUploadResponse,
  GenerateQrResponse,
  GuestWish,
  MemoryPhoto,
  MemoryVault,
  PublicVaultResponse,
  RequestUploadUrlPayload,
  RequestUploadUrlResponse,
  SubmitGuestWishPayload,
  Wedding,
} from './types'
import { buildPublicSlug, resolveCoupleName, resolveMemoryVaultTitle } from './dynamicWeddingHelpers'

const OBJECTS = {
  wedding: 'Wedding',
  memoryVault: 'MemoryVault',
  memoryPhoto: 'MemoryPhoto',
  guestWish: 'GuestWish',
} as const

const now = () => new Date().toISOString()
const id = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 10)}`

function asText(value: unknown) {
  return typeof value === 'string' ? value : undefined
}

function asBool(value: unknown) {
  return value === true
}

function mapWedding(record: Record<string, unknown>): Wedding {
  return {
    weddingId: String(record.weddingId ?? ''),
    ownerUserId: String(record.ownerUserId ?? ''),
    coupleName: asText(record.coupleName),
    brideName: asText(record.brideName),
    groomName: asText(record.groomName),
    weddingDate: asText(record.weddingDate),
    venueName: asText(record.venueName),
    location: asText(record.location),
    coverPhotoUrl: asText(record.coverPhotoUrl),
    createdAt: String(record.createdAt ?? ''),
    updatedAt: String(record.updatedAt ?? ''),
  }
}

function mapVault(record: Record<string, unknown>, wedding?: Wedding): MemoryVault {
  return {
    vaultId: String(record.vaultId ?? ''),
    weddingId: asText(record.weddingId),
    ownerUserId: String(record.ownerUserId ?? ''),
    publicSlug: String(record.publicSlug ?? ''),
    publicToken: String(record.publicToken ?? ''),
    coupleName: resolveCoupleName(wedding),
    title: asText(record.title) ?? resolveMemoryVaultTitle(wedding),
    description: asText(record.description),
    coverPhotoUrl: wedding?.coverPhotoUrl ?? asText(record.coverPhotoUrl),
    weddingDate: wedding?.weddingDate ?? asText(record.weddingDate),
    venueName: wedding?.venueName ?? asText(record.venueName),
    location: wedding?.location ?? asText(record.location),
    qrCodeUrl: asText(record.qrCodeUrl),
    allowGuestUploads: asBool(record.allowGuestUploads),
    allowGuestWishes: asBool(record.allowGuestWishes),
    moderationEnabled: asBool(record.moderationEnabled),
    status: (asText(record.status) ?? 'draft') as MemoryVault['status'],
    createdAt: String(record.createdAt ?? ''),
    updatedAt: String(record.updatedAt ?? ''),
  }
}

function mapPhoto(record: Record<string, unknown>): MemoryPhoto {
  return {
    photoId: String(record.photoId ?? ''),
    vaultId: String(record.vaultId ?? ''),
    weddingId: asText(record.weddingId),
    guestName: asText(record.guestName),
    uploadSource: (asText(record.uploadSource) ?? 'guest_web') as MemoryPhoto['uploadSource'],
    caption: asText(record.caption),
    storageKey: String(record.storageKey ?? ''),
    originalUrl: String(record.originalUrl ?? ''),
    mediumUrl: asText(record.mediumUrl),
    thumbnailUrl: asText(record.thumbnailUrl),
    mimeType: asText(record.mimeType),
    fileSizeBytes: typeof record.fileSizeBytes === 'number' ? record.fileSizeBytes : undefined,
    imageWidth: typeof record.imageWidth === 'number' ? record.imageWidth : undefined,
    imageHeight: typeof record.imageHeight === 'number' ? record.imageHeight : undefined,
    imageHash: asText(record.imageHash),
    duplicateStatus: (asText(record.duplicateStatus) ?? 'unique') as MemoryPhoto['duplicateStatus'],
    duplicateOfPhotoId: asText(record.duplicateOfPhotoId),
    moderationStatus: (asText(record.moderationStatus) ?? 'pending') as MemoryPhoto['moderationStatus'],
    isFavorite: asBool(record.isFavorite),
    visibleInGallery: asBool(record.visibleInGallery),
    createdAt: String(record.createdAt ?? ''),
  }
}

function mapWish(record: Record<string, unknown>): GuestWish {
  return {
    wishId: String(record.wishId ?? ''),
    vaultId: String(record.vaultId ?? ''),
    weddingId: asText(record.weddingId),
    guestName: String(record.guestName ?? ''),
    message: String(record.message ?? ''),
    uploadSource: (asText(record.uploadSource) ?? 'guest_web') as GuestWish['uploadSource'],
    moderationStatus: (asText(record.moderationStatus) ?? 'pending') as GuestWish['moderationStatus'],
    createdAt: String(record.createdAt ?? ''),
  }
}

async function getWeddingById(weddingId?: string) {
  if (!weddingId) return null
  const rows = await queryByCondition(OBJECTS.wedding, {
    conjunction: 'AND',
    conditions: [{ field: 'weddingId', operator: 'eq', value: weddingId }],
  })
  return rows[0] ? mapWedding(rows[0] as Record<string, unknown>) : null
}

async function getWeddingByOwner(ownerUserId: string) {
  const rows = await queryByCondition(OBJECTS.wedding, {
    conjunction: 'AND',
    conditions: [{ field: 'ownerUserId', operator: 'eq', value: ownerUserId }],
  })
  return rows[0] ? mapWedding(rows[0] as Record<string, unknown>) : null
}

async function getVaultRecordById(vaultId: string) {
  const rows = await queryByCondition(OBJECTS.memoryVault, {
    conjunction: 'AND',
    conditions: [{ field: 'vaultId', operator: 'eq', value: vaultId }],
  })
  return (rows[0] as Record<string, unknown>) ?? null
}

async function getVaultRecordBySlug(publicSlug: string, token: string) {
  const rows = await queryByCondition(OBJECTS.memoryVault, {
    conjunction: 'AND',
    conditions: [
      { field: 'publicSlug', operator: 'eq', value: publicSlug },
      { field: 'publicToken', operator: 'eq', value: token },
    ],
  })
  return (rows[0] as Record<string, unknown>) ?? null
}

export const appcubeMemoryVaultDataSource = {
  async createVault(payload: CreateMemoryVaultPayload): Promise<GenerateQrResponse> {
    const wedding = payload.weddingId ? await getWeddingById(payload.weddingId) : await getWeddingByOwner(payload.ownerUserId)
    const weddingId = wedding?.weddingId
    const title = resolveMemoryVaultTitle(wedding ?? undefined, payload.ownerDisplayName)
    const publicSlug = buildPublicSlug(wedding ?? undefined, payload.ownerDisplayName)
    const publicToken = Math.random().toString(36).slice(2, 11)
    const vaultId = id('vault')

    await createRecords(OBJECTS.memoryVault, [{
      vaultId,
      weddingId,
      ownerUserId: payload.ownerUserId,
      publicSlug,
      publicToken,
      title,
      description: payload.description,
      allowGuestUploads: payload.allowGuestUploads,
      allowGuestWishes: payload.allowGuestWishes,
      moderationEnabled: payload.moderationEnabled,
      status: 'active',
      createdAt: now(),
      updatedAt: now(),
    }])

    return {
      vaultId,
      weddingId,
      publicSlug,
      publicToken,
      publicUrl: `https://memories.everafter.app/v/${publicSlug}?token=${publicToken}`,
      qrCodeUrl: '',
      status: 'active',
    }
  },
  async getVaultById(vaultId: string): Promise<MemoryVault | null> {
    const record = await getVaultRecordById(vaultId)
    if (!record) return null
    const wedding = await getWeddingById(asText(record.weddingId))
    return mapVault(record, wedding ?? undefined)
  },
  async getVaultsByOwner(ownerUserId: string): Promise<MemoryVault[]> {
    const rows = await queryByCondition(OBJECTS.memoryVault, {
      conjunction: 'AND',
      conditions: [{ field: 'ownerUserId', operator: 'eq', value: ownerUserId }],
    })
    return Promise.all(rows.map(async (row) => {
      const wedding = await getWeddingById(asText((row as Record<string, unknown>).weddingId))
      return mapVault(row as Record<string, unknown>, wedding ?? undefined)
    }))
  },
  async getPublicVault(publicSlug: string, token: string): Promise<PublicVaultResponse> {
    const record = await getVaultRecordBySlug(publicSlug, token)
    if (!record) throw new Error('This memory vault link is invalid or has expired.')
    const wedding = await getWeddingById(asText(record.weddingId))
    const vault = mapVault(record, wedding ?? undefined)
    const photos = await this.getVaultPhotos(vault.vaultId)
    const wishes = await this.getVaultWishes(vault.vaultId)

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
        eventDate: wedding?.weddingDate,
        locationName: wedding?.venueName ?? wedding?.location,
        coverPhotoUrl: wedding?.coverPhotoUrl ?? vault.coverPhotoUrl,
      },
      eventPeople: [
        wedding?.groomName ? { personId: 'groom', displayName: wedding.groomName, role: 'groom' } : null,
        wedding?.brideName ? { personId: 'bride', displayName: wedding.brideName, role: 'bride' } : null,
      ].filter((person): person is NonNullable<typeof person> => person !== null),
      galleryPhotos: photos.filter((photo) => photo.moderationStatus === 'approved' && photo.visibleInGallery),
      highlightedWishes: wishes.filter((wish) => wish.moderationStatus === 'approved'),
      uploadRules: {
        maxImageWidth: 1600,
        targetMaxFileSizeBytes: 1_500_000,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
        maxUploadsPer10Minutes: 10,
        maxWishesPer5Minutes: 3,
      },
    }
  },
  async requestUploadUrl(publicSlug: string, payload: RequestUploadUrlPayload): Promise<RequestUploadUrlResponse> {
    const record = await getVaultRecordBySlug(publicSlug, payload.token)
    if (!record || !asBool(record.allowGuestUploads) || asText(record.status) !== 'active') {
      throw new Error('Uploads are unavailable for this wedding vault.')
    }
    const photoId = id('photo')
    const extension = payload.mimeType === 'image/png' ? 'png' : payload.mimeType === 'image/webp' ? 'webp' : 'jpg'
    const storageKey = `memory-vault/${record.vaultId}/photos/${photoId}/original.${extension}`
    return {
      photoId,
      uploadUrl: `${import.meta.env.VITE_STORAGE_SIGNER_BASE_URL ?? 'https://storage.example.com'}/signed-upload-url`,
      storageKey,
      publicFileUrl: `https://cdn.example.com/${storageKey}`,
      expiresInSeconds: 300,
      requiredHeaders: { 'Content-Type': payload.mimeType },
    }
  },
  async finalizePhotoUpload(publicSlug: string, payload: FinalizePhotoUploadPayload): Promise<FinalizePhotoUploadResponse> {
    const record = await getVaultRecordBySlug(publicSlug, payload.token)
    if (!record) throw new Error('This memory vault link is invalid or has expired.')
    const vault = mapVault(record)
    const duplicateRows = payload.imageHash
      ? await queryByCondition(OBJECTS.memoryPhoto, {
          conjunction: 'AND',
          conditions: [
            { field: 'vaultId', operator: 'eq', value: vault.vaultId },
            { field: 'imageHash', operator: 'eq', value: payload.imageHash },
          ],
        })
      : []
    const duplicateOfPhotoId = asText((duplicateRows[0] as Record<string, unknown> | undefined)?.photoId)
    const duplicateStatus = duplicateOfPhotoId ? 'suspected_duplicate' : 'unique'

    await createRecords(OBJECTS.memoryPhoto, [{
      photoId: payload.photoId,
      vaultId: vault.vaultId,
      weddingId: vault.weddingId,
      guestName: payload.guestName,
      caption: payload.caption,
      uploadSource: 'guest_web',
      storageKey: payload.storageKey,
      originalUrl: payload.originalUrl,
      mediumUrl: payload.mediumUrl,
      thumbnailUrl: payload.thumbnailUrl,
      mimeType: payload.mimeType,
      fileSizeBytes: payload.fileSizeBytes,
      imageWidth: payload.imageWidth,
      imageHeight: payload.imageHeight,
      imageHash: payload.imageHash,
      duplicateStatus,
      duplicateOfPhotoId,
      moderationStatus: vault.moderationEnabled ? 'pending' : 'approved',
      isFavorite: false,
      visibleInGallery: !vault.moderationEnabled,
      createdAt: now(),
    }])

    return {
      photoId: payload.photoId,
      moderationStatus: vault.moderationEnabled ? 'pending' : 'approved',
      duplicateStatus,
      duplicateOfPhotoId,
      message: 'Photo uploaded successfully.',
    }
  },
  async submitGuestWish(publicSlug: string, payload: SubmitGuestWishPayload) {
    const record = await getVaultRecordBySlug(publicSlug, payload.token)
    if (!record || !asBool(record.allowGuestWishes) || asText(record.status) !== 'active') {
      throw new Error('Wish submission not allowed')
    }
    const vault = mapVault(record)
    const wishId = id('wish')

    await createRecords(OBJECTS.guestWish, [{
      wishId,
      vaultId: vault.vaultId,
      weddingId: vault.weddingId,
      guestName: payload.guestName,
      message: payload.message,
      uploadSource: 'guest_web',
      moderationStatus: vault.moderationEnabled ? 'pending' : 'approved',
      createdAt: now(),
    }])

    return {
      wishId,
      vaultId: vault.vaultId,
      weddingId: vault.weddingId,
      guestName: payload.guestName,
      message: payload.message,
      uploadSource: 'guest_web',
      moderationStatus: vault.moderationEnabled ? 'pending' : 'approved',
      createdAt: now(),
    } satisfies GuestWish
  },
  async getVaultPhotos(vaultId: string): Promise<MemoryPhoto[]> {
    const rows = await queryByCondition(OBJECTS.memoryPhoto, {
      conjunction: 'AND',
      conditions: [{ field: 'vaultId', operator: 'eq', value: vaultId }],
    })
    return rows.map((row) => mapPhoto(row as Record<string, unknown>))
  },
  async getVaultWishes(vaultId: string): Promise<GuestWish[]> {
    const rows = await queryByCondition(OBJECTS.guestWish, {
      conjunction: 'AND',
      conditions: [{ field: 'vaultId', operator: 'eq', value: vaultId }],
    })
    return rows.map((row) => mapWish(row as Record<string, unknown>))
  },
}
