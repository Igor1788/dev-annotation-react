import {
  createContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'
import type {
  DevModeContextType,
  DevModeProviderProps,
  DevAnnotationData,
} from './types'

export const DevModeContext = createContext<DevModeContextType | null>(null)

function readStorage(key: string): boolean | null {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return null
    return raw === 'true'
  } catch {
    return null
  }
}

function writeStorage(key: string, value: boolean): void {
  try {
    localStorage.setItem(key, String(value))
  } catch {
    // silently ignore (SSR, private browsing, etc.)
  }
}

export function DevModeProvider({
  children,
  enabled = true,
  persist = true,
  storageKey = 'devMode',
  defaultDevMode = false,
  value,
  onChange,
  onAnnotationOpen,
}: DevModeProviderProps) {
  const isControlled = value !== undefined

  const [internalDevMode, setInternalDevMode] = useState<boolean>(() => {
    if (isControlled) return value!
    if (persist) {
      const stored = readStorage(storageKey)
      if (stored !== null) return stored
    }
    return defaultDevMode
  })

  const [openAnnotation, setOpenAnnotationState] = useState<DevAnnotationData | null>(null)

  useEffect(() => {
    if (isControlled) setInternalDevMode(value!)
  }, [isControlled, value])

  const devMode = enabled ? (isControlled ? value! : internalDevMode) : false

  const toggle = useCallback(() => {
    if (!enabled) return

    if (isControlled) {
      onChange?.(!value)
      return
    }

    setInternalDevMode((prev) => {
      const next = !prev
      if (persist) writeStorage(storageKey, next)
      if (!next) setOpenAnnotationState(null)
      onChange?.(next)
      return next
    })
  }, [enabled, isControlled, value, onChange, persist, storageKey])

  const setOpenAnnotation = useCallback(
    (data: DevAnnotationData | null) => {
      setOpenAnnotationState(data)
      if (data) onAnnotationOpen?.(data)
    },
    [onAnnotationOpen],
  )

  useEffect(() => {
    if (!devMode) setOpenAnnotationState(null)
  }, [devMode])

  return (
    <DevModeContext.Provider value={{ devMode, toggle, openAnnotation, setOpenAnnotation }}>
      {children}
    </DevModeContext.Provider>
  )
}
