import { useState, useEffect } from 'react'

const TERMS_VERSION_KEY = 'everafter_terms_accepted_v1'

export function useTermsAcceptance() {
  // Default to true initially to prevent a flash of the terms screen before we check storage
  const [isAccepted, setIsAccepted] = useState<boolean>(true)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(TERMS_VERSION_KEY)
      setIsAccepted(stored === 'true')
    } catch (e) {
      setIsAccepted(false)
    } finally {
      setIsReady(true)
    }
  }, [])

  const acceptTerms = () => {
    try {
      localStorage.setItem(TERMS_VERSION_KEY, 'true')
      setIsAccepted(true)
    } catch (e) {
      console.error('Failed to save terms acceptance', e)
    }
  }

  const resetTerms = () => {
    try {
      localStorage.removeItem(TERMS_VERSION_KEY)
      setIsAccepted(false)
    } catch (e) {
      console.error('Failed to reset terms', e)
    }
  }

  return { isAccepted, isReady, acceptTerms, resetTerms }
}
