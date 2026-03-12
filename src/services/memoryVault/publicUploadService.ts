import { memoryVaultApi } from '../../features/memory-vault/services/memoryVaultApi.contract'
import { mockMemoryVaultStore } from '../../features/memory-vault/mock/mockMemoryVaultData'
import { buildPublicVaultResponse } from '../../features/memory-vault/services/memoryVaultMapper'
import { APPCUBE_CONFIG } from '../appcube/config'
import { appcubeMemoryVaultDataSource } from './appcubeMemoryVaultDataSource'
import type {
  FinalizePhotoUploadPayload,
  FinalizePhotoUploadResponse,
  GuestWish,
  PublicVaultResponse,
  RequestUploadUrlPayload,
  RequestUploadUrlResponse,
  SubmitGuestWishPayload,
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

  let payload: unknown = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    const message = typeof payload === 'object' && payload !== null && 'message' in payload ? String((payload as { message: unknown }).message) : `Upload request failed: ${response.status}`
    throw new Error(message)
  }

  return payload as T
}

export async function getPublicVault(publicSlug: string, token: string): Promise<PublicVaultResponse> {
  if (!API_BASE_URL && APPCUBE_ENABLED) {
    return appcubeMemoryVaultDataSource.getPublicVault(publicSlug, token)
  }
  if (!API_BASE_URL) {
    const vault = await mockMemoryVaultStore.getVaultBySlug(publicSlug, token)
    if (!vault) throw new Error('This memory vault link is invalid or has expired.')
    const [photos, wishes] = await Promise.all([mockMemoryVaultStore.getPhotos(vault.vaultId), mockMemoryVaultStore.getWishes(vault.vaultId)])
    return buildPublicVaultResponse(vault, photos, wishes)
  }

  return request(memoryVaultApi.publicVault(publicSlug, token))
}

export async function requestUploadUrl(publicSlug: string, payload: RequestUploadUrlPayload): Promise<RequestUploadUrlResponse> {
  if (!API_BASE_URL && APPCUBE_ENABLED) {
    return appcubeMemoryVaultDataSource.requestUploadUrl(publicSlug, payload)
  }
  if (!API_BASE_URL) {
    return mockMemoryVaultStore.requestUploadUrl(publicSlug, payload)
  }

  return request(memoryVaultApi.requestUploadUrl(publicSlug), {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function uploadFileToSignedUrl(uploadUrl: string, file: File, headers: Record<string, string> = {}, onProgress?: (percent: number) => void) {
  if (uploadUrl.startsWith('mock://')) {
    await new Promise<void>((resolve) => {
      let percent = 0
      const timer = window.setInterval(() => {
        percent = Math.min(100, percent + 20)
        onProgress?.(percent)
        if (percent >= 100) {
          window.clearInterval(timer)
          resolve()
        }
      }, 120)
    })
    return
  }

  await new Promise<void>((resolve, reject) => {
    const request = new XMLHttpRequest()
    request.open('PUT', uploadUrl)

    Object.entries(headers).forEach(([key, value]) => {
      request.setRequestHeader(key, value)
    })

    request.upload.onprogress = (event) => {
      if (!event.lengthComputable) return
      onProgress?.(Math.round((event.loaded / event.total) * 100))
    }

    request.onload = () => {
      if (request.status >= 200 && request.status < 300) {
        onProgress?.(100)
        resolve()
        return
      }
      reject(new Error('Upload failed before final confirmation. Please try again.'))
    }

    request.onerror = () => reject(new Error('Network error during upload.'))
    request.send(file)
  })
}

export async function finalizePhotoUpload(publicSlug: string, payload: FinalizePhotoUploadPayload): Promise<FinalizePhotoUploadResponse> {
  if (!API_BASE_URL && APPCUBE_ENABLED) {
    return appcubeMemoryVaultDataSource.finalizePhotoUpload(publicSlug, payload)
  }
  if (!API_BASE_URL) {
    return mockMemoryVaultStore.finalizePhotoUpload(publicSlug, payload)
  }

  return request(memoryVaultApi.finalizePhotoUpload(publicSlug), {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function submitGuestWish(publicSlug: string, payload: SubmitGuestWishPayload): Promise<GuestWish> {
  if (!API_BASE_URL && APPCUBE_ENABLED) return appcubeMemoryVaultDataSource.submitGuestWish(publicSlug, payload)
  if (!API_BASE_URL) return mockMemoryVaultStore.submitGuestWish(publicSlug, payload)

  return request<GuestWish>(memoryVaultApi.publicWishes(publicSlug), {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
