import { useState } from 'react'
import type { GuestWish, SubmitGuestWishPayload } from '../../memory-vault/types/memoryVaultTypes'

type GuestWishFormProps = {
  token: string
  disabled: boolean
  onSubmit: (payload: SubmitGuestWishPayload) => Promise<GuestWish>
}

const initialWish = {
  guestName: '',
  message: '',
  honeypot: '',
}

export function GuestWishForm({ token, disabled, onSubmit }: GuestWishFormProps) {
  const [form, setForm] = useState(initialWish)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.guestName || !form.message || disabled) return
    setSubmitting(true)
    setSuccess(null)
    const response = await onSubmit({ token, guestName: form.guestName, message: form.message, honeypot: form.honeypot })
    setForm(initialWish)
    setSuccess(response.moderationStatus === 'pending' ? 'Your message was submitted and will appear after review.' : 'Your message was sent successfully.')
    setSubmitting(false)
  }

  return (
    <form onSubmit={submit} className="rounded-[28px] border border-white/70 bg-white p-5 shadow-[0_18px_30px_rgba(174,92,124,0.1)]">
      <h2 className="text-lg font-semibold text-[#44333F]">Leave a Wish</h2>
      <div className="mt-4 grid gap-3">
        <input
          value={form.guestName}
          onChange={(event) => setForm((current) => ({ ...current, guestName: event.target.value }))}
          placeholder="Your name"
          className="rounded-2xl border border-[#ECDDE5] bg-[#FFF9FB] px-4 py-3 text-sm outline-none"
        />
        <textarea
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
          rows={4}
          placeholder="Write a short message for the hosts."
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
          disabled={disabled || submitting}
          className="rounded-2xl bg-[#8A4963] px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'Sending...' : 'Send Wish'}
        </button>
        <p className="text-xs leading-5 text-[#8F7A88]">Write a short message for the hosts.</p>
        {success && <p className="text-sm text-[#1D7A4A]">{success}</p>}
      </div>
    </form>
  )
}
