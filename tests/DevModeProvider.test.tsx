import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { renderWithProvider } from './helpers'
import { useDevMode } from '../src/core/hooks'

function ToggleButton() {
  const { devMode, toggle } = useDevMode()
  return (
    <button onClick={toggle} data-testid="toggle">
      {devMode ? 'on' : 'off'}
    </button>
  )
}

describe('DevModeProvider', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('starts with devMode off by default', () => {
    renderWithProvider(<ToggleButton />)
    expect(screen.getByTestId('toggle')).toHaveTextContent('off')
  })

  it('starts with defaultDevMode=true', () => {
    renderWithProvider(<ToggleButton />, { defaultDevMode: true })
    expect(screen.getByTestId('toggle')).toHaveTextContent('on')
  })

  it('toggles devMode on click', () => {
    renderWithProvider(<ToggleButton />)
    fireEvent.click(screen.getByTestId('toggle'))
    expect(screen.getByTestId('toggle')).toHaveTextContent('on')
    fireEvent.click(screen.getByTestId('toggle'))
    expect(screen.getByTestId('toggle')).toHaveTextContent('off')
  })

  it('persists state to localStorage', () => {
    renderWithProvider(<ToggleButton />, { persist: true, storageKey: 'test-key' })
    fireEvent.click(screen.getByTestId('toggle'))
    expect(localStorage.getItem('test-key')).toBe('true')
  })

  it('reads persisted state from localStorage', () => {
    localStorage.setItem('test-key', 'true')
    renderWithProvider(<ToggleButton />, { persist: true, storageKey: 'test-key' })
    expect(screen.getByTestId('toggle')).toHaveTextContent('on')
  })

  it('does NOT persist when persist=false', () => {
    renderWithProvider(<ToggleButton />, { persist: false })
    fireEvent.click(screen.getByTestId('toggle'))
    expect(localStorage.getItem('devMode')).toBeNull()
  })

  it('calls onChange when toggled', () => {
    const onChange = vi.fn()
    renderWithProvider(<ToggleButton />, { onChange })
    fireEvent.click(screen.getByTestId('toggle'))
    expect(onChange).toHaveBeenCalledWith(true)
    fireEvent.click(screen.getByTestId('toggle'))
    expect(onChange).toHaveBeenCalledWith(false)
  })

  it('does nothing when enabled=false', () => {
    renderWithProvider(<ToggleButton />, { enabled: false, defaultDevMode: true })
    expect(screen.getByTestId('toggle')).toHaveTextContent('off')
  })

  it('throws when useDevMode is used outside provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<ToggleButton />)).toThrow(
      'useDevMode must be used within <DevModeProvider>',
    )
    spy.mockRestore()
  })
})

describe('controlled mode', () => {
  it('respects value prop', () => {
    renderWithProvider(<ToggleButton />, { value: true })
    expect(screen.getByTestId('toggle')).toHaveTextContent('on')
  })

  it('calls onChange instead of updating internal state', () => {
    const onChange = vi.fn()
    renderWithProvider(<ToggleButton />, { value: false, onChange })
    fireEvent.click(screen.getByTestId('toggle'))
    expect(onChange).toHaveBeenCalledWith(true)
    expect(screen.getByTestId('toggle')).toHaveTextContent('off')
  })
})
