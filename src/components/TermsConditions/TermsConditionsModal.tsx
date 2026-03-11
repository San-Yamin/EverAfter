import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { TermsConditions } from './TermsConditions'

type TermsConditionsModalProps = {
  open: boolean
  onClose: () => void
  onAccept: () => void
  isSettingsView?: boolean
}

export function TermsConditionsModal({ open, onClose, onAccept, isSettingsView = false }: TermsConditionsModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col justify-end bg-slate-900/60 sm:items-center sm:justify-center"
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="flex h-[90vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white sm:h-[80vh] sm:max-w-md sm:rounded-3xl"
          >
            <div className="relative flex-1">
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md transition-colors hover:bg-black/30"
              >
                <X size={18} />
              </button>
              <div className="h-full overflow-hidden">
                <TermsConditions 
                  onAccept={() => {
                    onAccept()
                    onClose()
                  }} 
                  isSettingsView={isSettingsView} 
                  goBack={onClose} 
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
