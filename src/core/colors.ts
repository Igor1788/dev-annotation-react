import type { AnnotationType, MethodType } from './types'

export const DEFAULT_TYPE_COLORS: Record<AnnotationType, string> = {
  REST: '#3B82F6',
  SOCKET: '#22C55E',
  'SOCKET emit': '#15803D',
  'REST+SOCKET': '#F97316',
  'BFF/Redis': '#A855F7',
  'REST (lazy)': '#06B6D4',
}

export const DEFAULT_METHOD_COLORS: Record<MethodType, string> = {
  GET: '#22C55E',
  POST: '#3B82F6',
  PATCH: '#EAB308',
  DELETE: '#EF4444',
  WS: '#A855F7',
}

export function normalizeMethods(m?: MethodType | MethodType[]): MethodType[] {
  if (!m) return []
  return Array.isArray(m) ? m : [m]
}

export function mergeColors<T extends string>(
  defaults: Record<T, string>,
  overrides?: Partial<Record<T, string>>,
): Record<T, string> {
  if (!overrides) return defaults
  return { ...defaults, ...overrides }
}
