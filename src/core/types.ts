export type MethodType = 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'WS'

export type AnnotationType =
  | 'REST'
  | 'SOCKET'
  | 'SOCKET emit'
  | 'REST+SOCKET'
  | 'BFF/Redis'
  | 'REST (lazy)'

export interface DevAnnotationData {
  region: string
  screen: string
  type: AnnotationType
  method?: MethodType | MethodType[]
  route: string
  events?: string[]
  payload?: string
}

export interface DevModeProviderProps {
  children: React.ReactNode
  /** Habilita ou desabilita o pacote inteiro. Use `import.meta.env.DEV` em produção. */
  enabled?: boolean
  /** Persiste o estado no localStorage. Default: true */
  persist?: boolean
  /** Chave do localStorage. Default: 'devMode' */
  storageKey?: string
  /** Estado inicial quando não há valor persistido. Default: false */
  defaultDevMode?: boolean
  /** Modo controlado: valor externo */
  value?: boolean
  /** Modo controlado: callback de mudança */
  onChange?: (next: boolean) => void
  /** Callback chamado ao abrir uma anotação */
  onAnnotationOpen?: (data: DevAnnotationData) => void
}

export interface DevModeContextType {
  devMode: boolean
  toggle: () => void
  openAnnotation: DevAnnotationData | null
  setOpenAnnotation: (data: DevAnnotationData | null) => void
}

export interface DevAnnotationProps extends DevAnnotationData {
  children: React.ReactNode
  className?: string
  /** Sobrescreve o mapa de cores por tipo */
  typeColorMap?: Partial<Record<AnnotationType, string>>
  /** Sobrescreve o mapa de cores por método */
  methodColorMap?: Partial<Record<MethodType, string>>
}

export interface DevToggleProps {
  className?: string
  /** Chamado após o toggle, com o novo estado */
  onToggle?: (active: boolean) => void
}

export interface DevDrawerProps {
  className?: string
  /** Sobrescreve o mapa de cores por tipo */
  typeColorMap?: Partial<Record<AnnotationType, string>>
  /** Sobrescreve o mapa de cores por método */
  methodColorMap?: Partial<Record<MethodType, string>>
}
