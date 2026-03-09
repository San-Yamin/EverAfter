import { useState, useRef, useEffect, UIEvent } from 'react'
import { Check, ShieldCheck } from 'lucide-react'
import { termsEn, termsMm } from '../../data/termsContent'

type TermsConditionsProps = {
  onAccept: () => void
  isSettingsView?: boolean
  goBack?: () => void
}

export function TermsConditions({ onAccept, isSettingsView = false, goBack }: TermsConditionsProps) {
  const [lang, setLang] = useState<'en' | 'mm'>('en')
  const [isBottomReached, setIsBottomReached] = useState(false)
  const [isAgreed, setIsAgreed] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const content = lang === 'en' ? termsEn : termsMm

  useEffect(() => {
    if (isSettingsView) return

    const checkScrollable = () => {
      const el = scrollRef.current
      if (el) {
        if (el.scrollHeight <= el.clientHeight) {
          setIsBottomReached(true)
        }
      }
    }
    const timeoutMsg = setTimeout(checkScrollable, 200)
    window.addEventListener('resize', checkScrollable)
    return () => {
      clearTimeout(timeoutMsg)
      window.removeEventListener('resize', checkScrollable)
    }
  }, [isSettingsView])

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    if (isBottomReached || isSettingsView) return
    const el = e.currentTarget

    const isAtBottom = Math.abs(el.scrollHeight - el.clientHeight - el.scrollTop) <= 2
    if (isAtBottom) {
      setIsBottomReached(true)
    }
  }

  return (
    <div className="flex h-screen w-full flex-col bg-[#F5F7FA] font-poppins">
      {/* Header */}
      <div className="flex-none bg-gradient-to-r from-[#0D5CAB] to-[#1A73D9] px-6 pb-6 pt-12 text-white shadow-md">
        <div className="flex items-center gap-3">
          <ShieldCheck size={28} className="text-white/90" />
          <h1 className="text-2xl font-bold tracking-tight">Terms & Conditions</h1>
        </div>
        <p className="mt-2 text-sm text-white/80">Please read the terms carefully before continuing</p>
      </div>

      {/* Language Toggle */}
      <div className="flex-none bg-white p-4 shadow-sm">
        <div className="flex items-center rounded-xl bg-[#E8F1FB] p-1">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition-all ${lang === 'en' ? 'bg-white text-[#0D5CAB] shadow-sm' : 'text-[#7A93B8] hover:text-slate-600'
              }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('mm')}
            className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition-all ${lang === 'mm' ? 'bg-white text-[#0D5CAB] shadow-sm' : 'text-[#7A93B8] hover:text-slate-600'
              }`}
          >
            မြန်မာ
          </button>
        </div>
      </div>

      {/* Helper message */}
      {!isSettingsView && (
        <div className="flex-none px-6 py-3 text-center text-xs font-medium text-[#7A93B8]">
          {isBottomReached
            ? 'You have reached the end. You can now check the agreement box.'
            : 'Please scroll to the bottom to enable agreement.'}
        </div>
      )}

      {/* Scrollable Legal Text */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 pb-12 pt-2 md:px-6"
      >
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 mb-8">
          <div className="space-y-6">
            {content.map((section, idx) => (
              <div key={idx} className="space-y-2 text-slate-800">
                <h3 className="text-sm font-semibold text-slate-900">{section.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action */}
      {!isSettingsView ? (
        <div className="flex-none border-t border-slate-100 bg-white p-4 pb-8 shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
          <label
            className={`flex items-center gap-3 px-2 transition-opacity ${!isBottomReached ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-slate-50'
              } rounded-xl py-2`}
          >
            <div
              className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border-2 transition-colors ${isAgreed
                  ? 'border-[#0D5CAB] bg-[#0D5CAB]'
                  : 'border-slate-300 bg-white'
                }`}
            >
              <Check size={16} className={`text-white transition-opacity ${isAgreed ? 'opacity-100' : 'opacity-0'}`} />
            </div>
            <input
              type="checkbox"
              className="hidden"
              disabled={!isBottomReached}
              checked={isAgreed}
              onChange={(e) => setIsAgreed(e.target.checked)}
            />
            <span className="text-sm font-medium text-slate-700">
              I have read and agree to the Terms & Conditions
            </span>
          </label>
          <button
            type="button"
            disabled={!isBottomReached || !isAgreed}
            onClick={onAccept}
            className={`mt-4 w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-all ${isBottomReached && isAgreed
                ? 'bg-[#0D5CAB] shadow-[0_8px_16px_rgba(13,92,171,0.2)] hover:bg-[#1A73D9] active:scale-[0.98]'
                : 'bg-slate-300'
              }`}
          >
            Accept and Continue
          </button>
        </div>
      ) : (
        <div className="flex-none border-t border-slate-100 bg-white p-4 pb-8 shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
          <button
            type="button"
            onClick={goBack}
            className="w-full rounded-xl bg-[#E8F1FB] py-3.5 text-sm font-semibold text-[#0D5CAB] transition-all hover:bg-[#CFE3FA] active:scale-[0.98]"
          >
            Go Back
          </button>
        </div>
      )}
    </div>
  )
}
