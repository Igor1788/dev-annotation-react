import { useContext } from 'react'
import { DevModeContext } from './context'
import type { DevModeContextType } from './types'

export function useDevMode(): DevModeContextType {
  const ctx = useContext(DevModeContext)
  if (!ctx) {
    throw new Error('useDevMode must be used within <DevModeProvider>')
  }
  return ctx
}
