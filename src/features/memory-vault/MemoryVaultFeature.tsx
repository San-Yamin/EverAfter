import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Camera, MessageSquareHeart, Sparkles } from 'lucide-react'
import { MemoryVaultDashboardPage } from './pages/MemoryVaultDashboardPage'
import { MemoryVaultPhotosPage } from './pages/MemoryVaultPhotosPage'
import { MemoryVaultWishesPage } from './pages/MemoryVaultWishesPage'
import { memoryVaultService } from './services/memoryVaultService'
import { buildPublicVaultUrl } from './utils/memoryVaultHelpers'
import type {
  CreateMemoryVaultPayload,
  GuestWish,
  MemoryPhoto,
  MemoryVault,
} from './types/memoryVaultTypes'

type MemoryVaultScreen = 'dashboard' | 'photos' | 'wishes'

type MemoryVaultFeatureProps = {
  onExit: () => void
  ownerUserId?: string
  ownerDisplayName?: string
}

const defaultVaultPayload: CreateMemoryVaultPayload = {
  ownerUserId: 'user-001',
  ownerDisplayName: 'Su Su',
  description: 'A shared wedding memory vault for your wedding day.',
  allowGuestUploads: true,
  allowGuestWishes: true,
  moderationEnabled: true,
}

export function MemoryVaultFeature({ onExit, ownerUserId = 'user-001', ownerDisplayName = 'Su Su' }: MemoryVaultFeatureProps) {
  const [screen, setScreen] = useState<MemoryVaultScreen>('dashboard')
  const [vault, setVault] = useState<MemoryVault | null>(null)
  const [photos, setPhotos] = useState<MemoryPhoto[]>([])
  const [wishes, setWishes] = useState<GuestWish[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const refreshVault = async (resolvedVaultId?: string) => {
    const activeVaultId = resolvedVaultId ?? vault?.vaultId
    if (!activeVaultId) return
    const [latestVault, latestPhotos, latestWishes] = await Promise.all([
      memoryVaultService.getVaultById(activeVaultId),
      memoryVaultService.getVaultPhotos(activeVaultId),
      memoryVaultService.getVaultWishes(activeVaultId),
    ])
    setVault(latestVault)
    setPhotos(latestPhotos)
    setWishes(latestWishes)
  }

  useEffect(() => {
    const bootstrap = async () => {
      setIsLoading(true)
      setErrorMessage(null)
      try {
        const existing = await memoryVaultService.getVaultByOwner(ownerUserId)
        const activeVault = existing[0]
        if (activeVault) {
          await refreshVault(activeVault.vaultId)
        } else {
          const created = await memoryVaultService.createVault({ ...defaultVaultPayload, ownerUserId, ownerDisplayName })
          await refreshVault(created.vaultId)
        }
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Unable to load memory vault')
      } finally {
        setIsLoading(false)
      }
    }

    void bootstrap()
  }, [ownerDisplayName, ownerUserId])

  useEffect(() => {
    if (!statusMessage) return
    const timer = window.setTimeout(() => setStatusMessage(null), 2200)
    return () => window.clearTimeout(timer)
  }, [statusMessage])

  const navigation = useMemo(
    () => [
      { key: 'dashboard', label: 'Dashboard', icon: Sparkles },
      { key: 'photos', label: 'Photos', icon: Camera },
      { key: 'wishes', label: 'Wishes', icon: MessageSquareHeart },
    ] as const,
    [],
  )

  const handleCopyLink = async () => {
    if (!vault) return
    const publicUrl = buildPublicVaultUrl(vault)
    try {
      await navigator.clipboard.writeText(publicUrl)
      setStatusMessage('Public guest link copied.')
    } catch {
      setStatusMessage(publicUrl)
    }
  }

  const handleGenerateQr = async () => {
    if (!vault) return
    await memoryVaultService.generateVaultQr(vault.vaultId)
    await refreshVault(vault.vaultId)
    setStatusMessage('QR code regenerated with a fresh public token.')
  }

  const deletePhoto = async (photoId: string) => {
    if (!vault) return
    await memoryVaultService.deletePhoto(vault.vaultId, photoId)
    await refreshVault(vault.vaultId)
  }

  const deleteWish = async (wishId: string) => {
    if (!vault) return
    await memoryVaultService.deleteWish(vault.vaultId, wishId)
    await refreshVault(vault.vaultId)
  }

  const renderScreen = () => {
    if (!vault) return null

    switch (screen) {
      case 'photos':
        return (
          <MemoryVaultPhotosPage
            photos={photos}
            onDelete={(photoId) => void deletePhoto(photoId)}
          />
        )
      case 'wishes':
        return (
          <MemoryVaultWishesPage
            wishes={wishes}
            onDelete={(wishId) => void deleteWish(wishId)}
          />
        )
      case 'dashboard':
      default:
        return (
          <MemoryVaultDashboardPage
            vault={vault}
            photos={photos}
            wishes={wishes}
            onOpenPhotos={() => setScreen('photos')}
            onOpenWishes={() => setScreen('wishes')}
            onGenerateQr={() => void handleGenerateQr()}
            onCopyLink={() => void handleCopyLink()}
          />
        )
    }
  }

  if (isLoading) {
    return <main className="mx-auto max-w-[480px] px-4 pb-24 pt-5 text-sm text-[#756775]">Loading Memory Vault...</main>
  }

  if (errorMessage) {
    return <main className="mx-auto max-w-[480px] px-4 pb-24 pt-5 text-sm text-[#B54258]">{errorMessage}</main>
  }

  return (
    <main className="mx-auto max-w-[480px] px-4 pb-24 pt-5">
      <header className="mb-5 flex items-center justify-between gap-3">
        <button type="button" onClick={onExit} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#8A4963] shadow-sm" aria-label="Back">
          <ArrowLeft size={20} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B08C9D]">KBZPay Mini App</p>
          <h1 className="truncate text-lg font-semibold text-[#44333F]">Memory Vault</h1>
        </div>
      </header>

      {statusMessage && <div className="mb-4 rounded-2xl bg-[#FFF4E8] px-4 py-3 text-sm text-[#9A5B15]">{statusMessage}</div>}

      <div className="mb-5 flex gap-2 overflow-x-auto scrollbar-hide">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = screen === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setScreen(item.key)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                isActive ? 'bg-[#8A4963] text-white' : 'bg-white text-[#8F7A88]'
              }`}
            >
              <Icon size={16} />
              {item.label}
            </button>
          )
        })}
      </div>

      {renderScreen()}
    </main>
  )
}
