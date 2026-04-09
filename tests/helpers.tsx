import { render, type RenderOptions } from '@testing-library/react'
import { type ReactNode } from 'react'
import { DevModeProvider } from '../src/core/context'
import type { DevModeProviderProps } from '../src/core/types'

type WrapperOptions = Omit<DevModeProviderProps, 'children'>

export function renderWithProvider(
  ui: ReactNode,
  providerProps: WrapperOptions = {},
  options?: RenderOptions,
) {
  return render(
    <DevModeProvider {...providerProps}>{ui}</DevModeProvider>,
    options,
  )
}
