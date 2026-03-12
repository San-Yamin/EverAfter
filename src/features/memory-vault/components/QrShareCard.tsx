import { Copy, Download, QrCode } from 'lucide-react'
import type { MemoryVault } from '../types/memoryVaultTypes'
import { buildPublicVaultUrl } from '../utils/memoryVaultHelpers'

type QrShareCardProps = {
  vault: MemoryVault
  onGenerateQr: () => void
  onCopyLink: () => void
}

export function QrShareCard({ vault, onGenerateQr, onCopyLink }: QrShareCardProps) {
  const publicUrl = buildPublicVaultUrl(vault)

  return (
    <section className="rounded-[28px] border border-[#E9D7E7] bg-white p-5 shadow-[0_20px_40px_rgba(174,92,124,0.12)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B08C9D]">Guest Access</p>
          <h2 className="mt-1 text-lg font-semibold text-[#44333F]">QR Generator</h2>
        </div>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F9F1F5] text-[#8A4963]">
          <QrCode size={22} />
        </span>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[180px_minmax(0,1fr)]">
        <div className="overflow-hidden rounded-3xl border border-[#F0E4EA] bg-[#FFF9FB] p-4">
          {vault.qrCodeUrl ? (
            <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-white p-3">
              <img src={vault.qrCodeUrl} alt="Memory vault QR code" className="h-full w-full object-contain" />
            </div>
          ) : (
            <div className="flex h-full min-h-36 items-center justify-center text-sm text-[#8F7A88]">Generate QR preview</div>
          )}
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl bg-[#FFF9FB] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B08C9D]">Public Link</p>
            <p className="mt-2 break-all text-sm leading-6 text-[#5C5160]">{publicUrl}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={onGenerateQr} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#8A4963] px-4 py-3 text-sm font-semibold text-white">
              <Download size={16} />
              Generate QR
            </button>
            <button type="button" onClick={onCopyLink} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F4EBF0] px-4 py-3 text-sm font-semibold text-[#8A4963]">
              <Copy size={16} />
              Copy Link
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
