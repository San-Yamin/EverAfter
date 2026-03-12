import { useEffect, useState } from 'react'
import { MemoryVaultHero } from '../components/MemoryVaultHero'
import { GuestPhotoUploadForm } from '../components/GuestPhotoUploadForm'
import { GuestWishForm } from '../components/GuestWishForm'
import { PublicPhotoGallery } from '../components/PublicPhotoGallery'
import { finalizePhotoUpload, getPublicVault, requestUploadUrl, submitGuestWish, uploadFileToSignedUrl } from '../../../services/memoryVault/publicUploadService'
import type { PublicVaultResponse } from '../../../services/memoryVault/types'

type PublicMemoryVaultPageProps = {
  publicSlug: string
  token: string
}

export function PublicMemoryVaultPage({ publicSlug, token }: PublicMemoryVaultPageProps) {
  const [data, setData] = useState<PublicVaultResponse | null>(null)
  const [newPhotoIds, setNewPhotoIds] = useState<string[]>([])
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const load = async () => {
    setIsLoading(true)
    setErrorMessage(null)
    try {
      const response = await getPublicVault(publicSlug, token)
      setData(response)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to open this memory vault.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void load()
  }, [publicSlug, token])

  useEffect(() => {
    const interval = window.setInterval(async () => {
      try {
        const response = await getPublicVault(publicSlug, token)
        setData((current) => {
          if (!current) return response
          const previousIds = new Set(current.galleryPhotos.map((photo) => photo.photoId))
          const incomingIds = response.galleryPhotos.map((photo) => photo.photoId)
          const nextNewIds = incomingIds.filter((photoId) => !previousIds.has(photoId))

          if (nextNewIds.length > 0) {
            setNewPhotoIds(nextNewIds)
            window.setTimeout(() => {
              setNewPhotoIds((currentIds) => currentIds.filter((photoId) => !nextNewIds.includes(photoId)))
            }, 700)
          }

          return {
            ...current,
            galleryPhotos: response.galleryPhotos,
          }
        })
      } catch {
        // Keep the current gallery visible if a background refresh fails.
      }
    }, 4000)

    return () => window.clearInterval(interval)
  }, [publicSlug, token])

  if (isLoading) {
    return <main className="mx-auto max-w-[480px] px-4 pb-12 pt-5 text-sm text-[#756775]">Loading memory vault...</main>
  }

  if (errorMessage || !data) {
    return <main className="mx-auto max-w-[480px] px-4 pb-12 pt-5 text-sm text-[#B54258]">{errorMessage ?? 'This memory vault is unavailable.'}</main>
  }

  const uploadsDisabled = data.vault.status !== 'active' || !data.vault.allowGuestUploads
  const wishesDisabled = data.vault.status !== 'active' || !data.vault.allowGuestWishes

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(255,242,247,0.95),transparent_40%),linear-gradient(180deg,#fff7fb_0%,#f6f9ff_100%)]">
      <MemoryVaultHero
        event={data.event}
        onUploadClick={() => document.getElementById('memory-vault-upload')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        onGalleryClick={() => document.getElementById('memory-vault-gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      />

      <div className="mx-auto max-w-[480px] px-4 pb-12 pt-5">
        <div className="-mt-8 grid gap-4 sm:-mt-10">
          <div id="memory-vault-upload" className="grid gap-4">
            <GuestPhotoUploadForm
              token={token}
              disabled={uploadsDisabled}
              uploadRules={data.uploadRules}
              onSubmit={async ({ token: publicToken, guestName, caption, honeypot, preparedUpload, onProgress }) => {
                const uploadSession = await requestUploadUrl(publicSlug, {
                  token: publicToken,
                  guestName,
                  fileName: preparedUpload.file.name,
                  mimeType: preparedUpload.mimeType,
                  fileSizeBytes: preparedUpload.fileSizeBytes,
                  honeypot,
                  deviceFingerprint: `${navigator.userAgent}-${publicSlug}`,
                })

                await uploadFileToSignedUrl(uploadSession.uploadUrl, preparedUpload.file, uploadSession.requiredHeaders, onProgress)

                const result = await finalizePhotoUpload(publicSlug, {
                  token: publicToken,
                  photoId: uploadSession.photoId,
                  guestName,
                  caption,
                  storageKey: uploadSession.storageKey,
                  originalUrl: uploadSession.publicFileUrl,
                  mediumUrl: uploadSession.publicFileUrl.replace('/original.', '/medium.'),
                  thumbnailUrl: uploadSession.publicFileUrl.replace('/original.', '/thumb.'),
                  mimeType: preparedUpload.mimeType,
                  fileSizeBytes: preparedUpload.fileSizeBytes,
                  imageWidth: preparedUpload.width,
                  imageHeight: preparedUpload.height,
                  imageHash: preparedUpload.imageHash,
                  honeypot,
                  deviceFingerprint: `${navigator.userAgent}-${publicSlug}`,
                })
                await load()
                return result
              }}
            />
            <GuestWishForm
              token={token}
              disabled={wishesDisabled}
              onSubmit={async (payload) => {
                const result = await submitGuestWish(publicSlug, {
                  ...payload,
                  deviceFingerprint: `${navigator.userAgent}-${publicSlug}`,
                })
                await load()
                return result
              }}
            />
          </div>

          <div id="memory-vault-gallery">
            <PublicPhotoGallery photos={data.galleryPhotos} wishes={data.highlightedWishes} newPhotoIds={newPhotoIds} />
          </div>
        </div>
      </div>
    </main>
  )
}
