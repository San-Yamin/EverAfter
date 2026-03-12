import { memoryVaultApi } from '../../features/memory-vault/services/memoryVaultApi.contract'
import { mockMemoryVaultStore } from '../../features/memory-vault/mock/mockMemoryVaultData'
import { APPCUBE_CONFIG } from '../appcube/config'
import { appcubeMemoryVaultDataSource } from './appcubeMemoryVaultDataSource'
import type {
  CreateMemoryVaultPayload,
  GenerateQrResponse,
  GuestWish,
  MemoryPhoto,
  MemoryVault,
  ModeratePhotoPayload,
  ModerateWishPayload,
  UpdateMemoryVaultPayload,
} from './types'

const API_BASE_URL = import.meta.env.VITE_MEMORY_VAULT_API_BASE_URL?.replace(/\/$/, '') ?? ''
const APPCUBE_ENABLED = Boolean(APPCUBE_CONFIG.baseUrl && APPCUBE_CONFIG.token)

async function request<T>(path: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`Memory vault request failed: ${response.status}`)
  }

  if (response.status === 204) return null as T

  return (await response.json()) as T
}

export const memoryVaultService = {
  async createVault(payload: CreateMemoryVaultPayload): Promise<GenerateQrResponse> {
    if (!API_BASE_URL && APPCUBE_ENABLED) return appcubeMemoryVaultDataSource.createVault(payload)
    if (!API_BASE_URL) return mockMemoryVaultStore.createVault(payload)
    return request(memoryVaultApi.vaults, { method: 'POST', body: JSON.stringify(payload) })
  },
  async getVaultByOwner(ownerUserId: string): Promise<MemoryVault[]> {
    if (!API_BASE_URL && APPCUBE_ENABLED) return appcubeMemoryVaultDataSource.getVaultsByOwner(ownerUserId)
    if (!API_BASE_URL) return mockMemoryVaultStore.listVaultsByOwner(ownerUserId)
    return request(memoryVaultApi.vaultByOwner(ownerUserId))
  },
  async getVaultById(vaultId: string): Promise<MemoryVault> {
    if (!API_BASE_URL && APPCUBE_ENABLED) {
      const vault = await appcubeMemoryVaultDataSource.getVaultById(vaultId)
      if (!vault) throw new Error('Vault not found')
      return vault
    }
    if (!API_BASE_URL) {
      const vault = await mockMemoryVaultStore.getVaultById(vaultId)
      if (!vault) throw new Error('Vault not found')
      return vault
    }
    return request(memoryVaultApi.vaultById(vaultId))
  },
  async updateVault(vaultId: string, payload: UpdateMemoryVaultPayload): Promise<MemoryVault> {
    if (!API_BASE_URL) return mockMemoryVaultStore.updateVault(vaultId, payload)
    return request(memoryVaultApi.vaultById(vaultId), { method: 'PATCH', body: JSON.stringify(payload) })
  },
  async generateVaultQr(vaultId: string): Promise<GenerateQrResponse> {
    if (!API_BASE_URL) return mockMemoryVaultStore.generateQr(vaultId)
    return request(memoryVaultApi.generateQr(vaultId), { method: 'POST' })
  },
  async getVaultPhotos(vaultId: string): Promise<MemoryPhoto[]> {
    if (!API_BASE_URL && APPCUBE_ENABLED) return appcubeMemoryVaultDataSource.getVaultPhotos(vaultId)
    if (!API_BASE_URL) return mockMemoryVaultStore.getPhotos(vaultId)
    return request(memoryVaultApi.photos(vaultId))
  },
  async moderatePhoto(vaultId: string, photoId: string, payload: ModeratePhotoPayload): Promise<MemoryPhoto> {
    if (!API_BASE_URL) return mockMemoryVaultStore.moderatePhoto(vaultId, photoId, payload.moderationStatus)
    return request(memoryVaultApi.photoModeration(vaultId, photoId), { method: 'PATCH', body: JSON.stringify(payload) })
  },
  async favoritePhoto(vaultId: string, photoId: string): Promise<MemoryPhoto> {
    if (!API_BASE_URL) return mockMemoryVaultStore.favoritePhoto(vaultId, photoId)
    return request(memoryVaultApi.photoFavorite(vaultId, photoId), { method: 'PATCH' })
  },
  async deletePhoto(vaultId: string, photoId: string): Promise<void> {
    if (!API_BASE_URL) return mockMemoryVaultStore.deletePhoto(vaultId, photoId)
    await request(memoryVaultApi.photoDelete(vaultId, photoId), { method: 'DELETE' })
  },
  async getVaultWishes(vaultId: string): Promise<GuestWish[]> {
    if (!API_BASE_URL && APPCUBE_ENABLED) return appcubeMemoryVaultDataSource.getVaultWishes(vaultId)
    if (!API_BASE_URL) return mockMemoryVaultStore.getWishes(vaultId)
    return request(memoryVaultApi.wishes(vaultId))
  },
  async moderateWish(vaultId: string, wishId: string, payload: ModerateWishPayload): Promise<GuestWish> {
    if (!API_BASE_URL) return mockMemoryVaultStore.moderateWish(vaultId, wishId, payload.moderationStatus)
    return request(memoryVaultApi.wishModeration(vaultId, wishId), { method: 'PATCH', body: JSON.stringify(payload) })
  },
  async highlightWish(vaultId: string, wishId: string): Promise<GuestWish> {
    if (!API_BASE_URL) return mockMemoryVaultStore.highlightWish(vaultId, wishId)
    return request(memoryVaultApi.wishHighlight(vaultId, wishId), { method: 'PATCH' })
  },
  async deleteWish(vaultId: string, wishId: string): Promise<void> {
    if (!API_BASE_URL) return mockMemoryVaultStore.deleteWish(vaultId, wishId)
    await request(memoryVaultApi.wishDelete(vaultId, wishId), { method: 'DELETE' })
  },
}
