import type { Wedding } from './types'

function firstName(value?: string) {
  return value?.trim().split(/\s+/)[0]
}

export function resolveCoupleName(wedding?: Wedding, ownerDisplayName?: string) {
  if (wedding?.coupleName?.trim()) return wedding.coupleName.trim()
  if (wedding?.groomName?.trim() && wedding?.brideName?.trim()) {
    return `${firstName(wedding.groomName)} & ${firstName(wedding.brideName)}`
  }
  if (ownerDisplayName?.trim()) return ownerDisplayName.trim()
  return 'Wedding'
}

export function resolveMemoryVaultTitle(wedding?: Wedding, ownerDisplayName?: string) {
  if (wedding?.coupleName?.trim()) return `${wedding.coupleName.trim()} Wedding Memories`
  if (wedding?.groomName?.trim() && wedding?.brideName?.trim()) {
    return `${firstName(wedding.groomName)} & ${firstName(wedding.brideName)} Wedding Memories`
  }
  if (ownerDisplayName?.trim()) return `${ownerDisplayName.trim()}'s Wedding Memories`
  return 'Wedding Memories'
}

export function buildPublicSlug(wedding?: Wedding, ownerDisplayName?: string) {
  const base = resolveCoupleName(wedding, ownerDisplayName)
  const year = wedding?.weddingDate ? new Date(wedding.weddingDate).getFullYear() : new Date().getFullYear()
  return `${base}-${year}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
