import { queryByCondition } from '../appcube/objectApi'
import { APPCUBE_CONFIG } from '../appcube/config'
import { mockMemoryVaultStore } from '../../features/memory-vault/mock/mockMemoryVaultData'
import type { Wedding } from './types'

const API_BASE_URL = import.meta.env.VITE_MEMORY_VAULT_API_BASE_URL?.replace(/\/$/, '') ?? ''
const APPCUBE_ENABLED = Boolean(APPCUBE_CONFIG.baseUrl && APPCUBE_CONFIG.token)

const WEDDING_OBJECT = 'Wedding'

async function request<T>(path: string) {
  const response = await fetch(`${API_BASE_URL}${path}`)
  if (!response.ok) throw new Error(`Wedding request failed: ${response.status}`)
  return (await response.json()) as T
}

function mapWedding(record: Record<string, unknown>): Wedding {
  return {
    weddingId: String(record.weddingId ?? ''),
    ownerUserId: String(record.ownerUserId ?? ''),
    coupleName: typeof record.coupleName === 'string' ? record.coupleName : undefined,
    brideName: typeof record.brideName === 'string' ? record.brideName : undefined,
    groomName: typeof record.groomName === 'string' ? record.groomName : undefined,
    weddingDate: typeof record.weddingDate === 'string' ? record.weddingDate : undefined,
    venueName: typeof record.venueName === 'string' ? record.venueName : undefined,
    location: typeof record.location === 'string' ? record.location : undefined,
    coverPhotoUrl: typeof record.coverPhotoUrl === 'string' ? record.coverPhotoUrl : undefined,
    createdAt: String(record.createdAt ?? ''),
    updatedAt: String(record.updatedAt ?? ''),
  }
}

export const weddingService = {
  async getWeddingById(weddingId: string): Promise<Wedding | null> {
    if (API_BASE_URL) return request(`/api/weddings/${weddingId}`)
    if (APPCUBE_ENABLED) {
      const rows = await queryByCondition(WEDDING_OBJECT, {
        conjunction: 'AND',
        conditions: [{ field: 'weddingId', operator: 'eq', value: weddingId }],
      })
      return rows[0] ? mapWedding(rows[0] as Record<string, unknown>) : null
    }
    return mockMemoryVaultStore.getWeddingById(weddingId)
  },
  async getWeddingsByOwner(ownerUserId: string): Promise<Wedding[]> {
    if (API_BASE_URL) return request(`/api/weddings/by-owner/${ownerUserId}`)
    if (APPCUBE_ENABLED) {
      const rows = await queryByCondition(WEDDING_OBJECT, {
        conjunction: 'AND',
        conditions: [{ field: 'ownerUserId', operator: 'eq', value: ownerUserId }],
      })
      return rows.map((row) => mapWedding(row as Record<string, unknown>))
    }
    return mockMemoryVaultStore.getWeddingsByOwner(ownerUserId)
  },
}
