import { useState } from 'react'
import { ImagePlus, LoaderCircle } from 'lucide-react'
import { prepareGuestUpload } from '../../../services/memoryVault/imageProcessing'
import type { FinalizePhotoUploadResponse, PreparedGuestUpload } from '../../../services/memoryVault/types'

type GuestPhotoUploadFormProps = {
  token: string
  disabled: boolean
  uploadRules?: {
    maxImageWidth: number
    targetMaxFileSizeBytes: number
    allowedMimeTypes: string[]
  }
  onSubmit: (payload: {
    token: string
    guestName?: string
    caption?: string
    honeypot: string
    preparedUpload: PreparedGuestUpload
    onProgress: (percent: number) => void
  }) => Promise<FinalizePhotoUploadResponse>
}

const initialPhoto = {
  guestName: '',
  caption: '',
  honeypot: '',
}

export function GuestPhotoUploadForm({ token, disabled, uploadRules, onSubmit }: GuestPhotoUploadFormProps) {
  const [form, setForm] = useState(initialPhoto)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [submittingLabel, setSubmittingLabel] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  void uploadRules

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!selectedFile || disabled) return
    setErrorMessage(null)
    setSuccess(null)
    setSubmittingLabel('Optimizing photo...')
    setProgress(10)

    try {
      const prepared = await prepareGuestUpload(selectedFile)
      setPreviewUrl(prepared.previewUrl)
      setProgress(30)
      setSubmittingLabel('Uploading photo...')

      const response = await onSubmit({
        token,
        guestName: form.guestName,
        caption: form.caption,
        honeypot: form.honeypot,
        preparedUpload: prepared,
        onProgress: (percent) => setProgress(Math.max(30, percent)),
      })

      setProgress(100)
      setSuccess(response.moderationStatus === 'pending' ? 'Your photo was submitted and will appear after review.' : 'Your photo was uploaded successfully.')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to upload photo right now. Please try again.')
    } finally {
      setSubmittingLabel(null)
    }

    setForm(initialPhoto)
    setSelectedFile(null)
    setPreviewUrl('')
    setProgress(0)
  }

  return (
    <form onSubmit={submit} className="rounded-[28px] border border-white/70 bg-white p-5 shadow-[0_18px_30px_rgba(174,92,124,0.1)]">
      <h2 className="text-lg font-semibold text-[#44333F]">Upload a Photo</h2>
      <div className="mt-4 grid gap-3">
        <input
          value={form.guestName}
          onChange={(event) => setForm((current) => ({ ...current, guestName: event.target.value }))}
          placeholder="Your name"
          className="rounded-2xl border border-[#ECDDE5] bg-[#FFF9FB] px-4 py-3 text-sm outline-none"
        />
        <label className="flex min-h-[132px] cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-[#D8C0CC] bg-[#FFF4F8] px-4 py-6 text-center">
          <ImagePlus size={28} className="text-[#8A4963]" />
          <span className="mt-3 text-base font-semibold text-[#8A4963]">Choose a photo</span>
          <span className="mt-1 text-xs text-[#8F7A88]">Fast mobile upload with compression before sending</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (!file) return
              setSelectedFile(file)
              setPreviewUrl(URL.createObjectURL(file))
              setErrorMessage(null)
              setSuccess(null)
            }}
            className="hidden"
          />
        </label>
        {previewUrl && <img src={previewUrl} alt="Selected upload preview" className="h-40 w-full rounded-2xl object-cover" />}
        <textarea
          value={form.caption}
          onChange={(event) => setForm((current) => ({ ...current, caption: event.target.value }))}
          rows={3}
          placeholder="Optional caption"
          className="rounded-2xl border border-[#ECDDE5] bg-[#FFF9FB] px-4 py-3 text-sm outline-none"
        />
        <input
          value={form.honeypot}
          onChange={(event) => setForm((current) => ({ ...current, honeypot: event.target.value }))}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />
        <button
          type="submit"
          disabled={disabled || !selectedFile || Boolean(submittingLabel)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#8A4963] px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submittingLabel ? <LoaderCircle size={16} className="animate-spin" /> : null}
          {submittingLabel ?? 'Upload Photo'}
        </button>
        {progress > 0 ? (
          <div className="overflow-hidden rounded-full bg-[#F1E4EA]">
            <div className="h-2 rounded-full bg-[#8A4963] transition-all" style={{ width: `${progress}%` }} />
          </div>
        ) : null}
        <p className="text-xs leading-5 text-[#8F7A88]">Share a photo from the event gallery.</p>
        {errorMessage && <p className="text-sm text-[#B54258]">{errorMessage}</p>}
        {success && <p className="text-sm text-[#1D7A4A]">{success}</p>}
      </div>
    </form>
  )
}
